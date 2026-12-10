import { OrthographicCamera } from "@react-three/drei";
import {
  Canvas,
  useFrame,
  useThree,
  type ThreeEvent,
} from "@react-three/fiber";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type MutableRefObject,
  type ReactNode,
} from "react";
import * as THREE from "three";
import { roomObjects, type PanelId, type RoomObjectId } from "../content/room";
import type { Light } from "./light";
import { ObjectNote } from "./ObjectNote";
import type { Weather } from "./useMontrealWeather";

/*
 * Room units match scripts/room-svg.py: x runs along the right wall, y along
 * the left wall, z is height. three.js is y-up, so [x, y, z] → [x, z, y].
 */
type V3 = [number, number, number];
const at = ([x, y, z]: V3): V3 => [x, z, y];

interface Palette {
  wallA: string;
  wallB: string;
  wain: string;
  rail: string;
  floor: string;
  sky: string;
  city: string;
  lit: string;
  orb: string;
  curtain: string;
  rug: string;
  rugLine: string;
  bean: string;
  blanket: string;
  screen: string;
  ambient: number;
  lamp: number;
  window: { color: string; intensity: number };
}

const PALETTES: Record<Light, Palette> = {
  night: {
    wallA: "#3b2a2e",
    wallB: "#33242a",
    wain: "#2f2124",
    rail: "#4a3438",
    floor: "#4a3020",
    sky: "#18203d",
    city: "#232a4a",
    lit: "#ffc979",
    orb: "#f3ead8",
    curtain: "#8a4f52",
    rug: "#7a4b4b",
    rugLine: "#f0c28a",
    bean: "#a3655a",
    blanket: "#e8c27a",
    screen: "#f1d6ad",
    ambient: 1.0,
    lamp: 55,
    window: { color: "#8fa2ff", intensity: 0.35 },
  },
  golden: {
    wallA: "#6a4636",
    wallB: "#5e3d30",
    wain: "#553628",
    rail: "#7a5240",
    floor: "#7a5132",
    sky: "#f2a067",
    city: "#7a4a4a",
    lit: "#ffd99a",
    orb: "#ffe2a0",
    curtain: "#b0605a",
    rug: "#8e5a50",
    rugLine: "#ffd08f",
    bean: "#b8705f",
    blanket: "#f0cc86",
    screen: "#f6e2c0",
    ambient: 1.1,
    lamp: 20,
    window: { color: "#ffb27a", intensity: 1.8 },
  },
  day: {
    wallA: "#d9bfa6",
    wallB: "#ccb095",
    wain: "#c3a283",
    rail: "#e4cdb5",
    floor: "#b0835a",
    sky: "#bcd8ef",
    city: "#8fa3bb",
    lit: "#c9d6e3",
    orb: "#ffffff",
    curtain: "#c9877d",
    rug: "#b87e72",
    rugLine: "#fbefdc",
    bean: "#c27d6c",
    blanket: "#f0cc86",
    screen: "#f6e6cc",
    ambient: 1.5,
    lamp: 0,
    window: { color: "#fff6e8", intensity: 2.4 },
  },
};

interface MatProps {
  color: string;
  glow?: number;
}

function Mat({ color, glow = 0 }: MatProps) {
  return (
    <meshStandardMaterial
      color={color}
      roughness={0.85}
      emissive={glow ? color : "#000000"}
      emissiveIntensity={glow}
    />
  );
}

/** A box from its min corner `p` and size `s`, in room units. */
function B({ p, s, color, glow }: { p: V3; s: V3 } & MatProps) {
  const [x, y, z] = p;
  const [dx, dy, dz] = s;
  return (
    <mesh
      position={[x + dx / 2, z + dz / 2, y + dy / 2]}
      castShadow
      receiveShadow
    >
      <boxGeometry args={[dx, dz, dy]} />
      <Mat color={color} glow={glow} />
    </mesh>
  );
}

/** Upright cylinder standing on (x, y) at height z. */
function Cyl({
  c,
  r,
  h,
  z,
  color,
  glow,
  top,
}: {
  c: [number, number];
  r: number;
  h: number;
  z: number;
  top?: number;
} & MatProps) {
  return (
    <mesh position={[c[0], z + h / 2, c[1]]} castShadow receiveShadow>
      <cylinderGeometry args={[top ?? r, r, h, 32]} />
      <Mat color={color} glow={glow} />
    </mesh>
  );
}

function Ball({
  c,
  r,
  color,
  glow,
  scale,
}: { c: V3; r: number; scale?: V3 } & MatProps) {
  return (
    <mesh
      position={at(c)}
      scale={scale ? at(scale) : undefined}
      castShadow
      receiveShadow
    >
      <sphereGeometry args={[r, 24, 16]} />
      <Mat color={color} glow={glow} />
    </mesh>
  );
}

const WARM = new THREE.Color("#ffb070");

/** Hover lifts and warms an object, a click selects it. */
function Hit({
  id,
  active,
  onSelect,
  onHover,
  onPoke,
  children,
}: {
  id: RoomObjectId;
  active: boolean;
  onSelect: (id: RoomObjectId | null) => void;
  onHover: (id: RoomObjectId | null) => void;
  onPoke?: () => void;
  children: ReactNode;
}) {
  const g = useRef<THREE.Group>(null);
  const k = useRef(0);
  useFrame((_, dt) => {
    const el = g.current;
    const target = active ? 1 : 0;
    if (!el || Math.abs(k.current - target) < 0.002) return;
    k.current += (target - k.current) * Math.min(1, dt * 10);
    el.position.y = k.current * 0.1;
    el.traverse((o) => {
      const m = (o as THREE.Mesh).material as
        THREE.MeshStandardMaterial | undefined;
      if (!m?.emissive) return;
      m.userData.baseGlow ??= m.emissiveIntensity;
      // only warm parts that don't already glow on their own
      if (m.userData.baseGlow === 0) {
        m.emissive.copy(WARM);
        m.emissiveIntensity = k.current * 0.2;
      }
    });
  });
  return (
    <group
      ref={g}
      onClick={(e: ThreeEvent<MouseEvent>) => {
        e.stopPropagation();
        onSelect(id);
        onPoke?.();
      }}
      onPointerOver={(e: ThreeEvent<PointerEvent>) => {
        e.stopPropagation();
        onHover(id);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        onHover(null);
        document.body.style.cursor = "";
      }}
    >
      {children}
    </group>
  );
}

/** Furniture settles into place one piece at a time on first load. */
function Drop({ i, children }: { i: number; children: ReactNode }) {
  const g = useRef<THREE.Group>(null);
  const start = useRef<number | null>(null);
  const done = useRef(false);
  useFrame(({ clock }) => {
    const el = g.current;
    if (!el || done.current) return;
    start.current ??= clock.elapsedTime;
    const t = Math.min(
      1,
      Math.max(0, (clock.elapsedTime - start.current - 0.2 - i * 0.08) / 0.6),
    );
    const e = 1 - Math.pow(1 - t, 3);
    el.position.y = (1 - e) * 2.4;
    el.visible = t > 0;
    if (t === 1) done.current = true;
  });
  return (
    <group ref={g} visible={false}>
      {children}
    </group>
  );
}

/** Spins its children around an upright axis through `center` (room x, y). */
function Spin({
  center,
  speed,
  children,
}: {
  center: [number, number];
  speed: number;
  children: ReactNode;
}) {
  const g = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (g.current) g.current.rotation.y -= dt * speed;
  });
  return (
    <group position={[center[0], 0, center[1]]}>
      <group ref={g}>
        <group position={[-center[0], 0, -center[1]]}>{children}</group>
      </group>
    </group>
  );
}

/** Rocks its children gently around a pivot point. */
function Sway({
  pivot,
  amount,
  speed,
  children,
}: {
  pivot: V3;
  amount: number;
  speed: number;
  children: ReactNode;
}) {
  const g = useRef<THREE.Group>(null);
  const [px, py, pz] = at(pivot);
  useFrame(({ clock }) => {
    if (!g.current) return;
    const t = clock.elapsedTime * speed;
    g.current.rotation.x = Math.sin(t) * amount;
    g.current.rotation.z = Math.sin(t * 0.7 + 1) * amount;
  });
  return (
    <group position={[px, py, pz]}>
      <group ref={g}>
        <group position={[-px, -py, -pz]}>{children}</group>
      </group>
    </group>
  );
}

/** A text cursor blinking on the monitor. */
function Blink({ children }: { children: ReactNode }) {
  const g = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (g.current) g.current.visible = clock.elapsedTime % 1.1 < 0.6;
  });
  return <group ref={g}>{children}</group>;
}

/** Wisps rising off the mug. */
function Steam({ c, z }: { c: [number, number]; z: number }) {
  const g = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    g.current?.children.forEach((o, i) => {
      const t = (clock.elapsedTime * 0.35 + i / 3) % 1;
      const m = o as THREE.Mesh;
      m.position.set(
        c[0] + Math.sin(t * 6 + i) * 0.06,
        z + t * 0.9,
        c[1] + Math.cos(t * 5 + i) * 0.04,
      );
      m.scale.setScalar(0.6 + t * 0.9);
      (m.material as THREE.MeshBasicMaterial).opacity =
        Math.sin(t * Math.PI) * 0.35;
    });
  });
  return (
    <group ref={g}>
      {[0, 1, 2].map((i) => (
        <mesh key={i}>
          <sphereGeometry args={[0.07, 10, 8]} />
          <meshBasicMaterial color="#fff3e0" transparent depthWrite={false} />
        </mesh>
      ))}
    </group>
  );
}

/** Candle flame and its light, flickering. */
function Candle({ lit }: { lit: boolean }) {
  const flame = useRef<THREE.Mesh>(null);
  const light = useRef<THREE.PointLight>(null);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    const n = 0.85 + 0.1 * Math.sin(t * 13) + 0.05 * Math.sin(t * 29 + 1);
    if (flame.current) flame.current.scale.set(1, n * 1.3, 1);
    if (light.current) light.current.intensity = lit ? 8 * n : 0;
  });
  return (
    <>
      <mesh ref={flame} position={at([0.62, 5.52, 2.52])}>
        <sphereGeometry args={[0.06, 12, 10]} />
        <Mat color="#ffcf6a" glow={3} />
      </mesh>
      <pointLight
        ref={light}
        position={at([0.75, 5.52, 2.8])}
        color="#ffb04a"
        intensity={0}
        distance={5}
      />
    </>
  );
}

const BOOK_COLORS = [
  "#c9776a",
  "#e8c27a",
  "#8fb38f",
  "#d9a0a0",
  "#a7b4d6",
  "#e9dcc7",
  "#c58b5f",
  "#9cc5a1",
];

function Books() {
  const books = useMemo(() => {
    const out: { p: V3; s: V3; color: string }[] = [];
    for (const z of [0.15, 1.45, 2.75, 4.05]) {
      let y = 0.55;
      let k = Math.round(z * 3);
      while (y < 2.55) {
        const w = 0.16 + ((k * 7) % 5) * 0.03;
        const h = 0.8 + ((k * 3) % 4) * 0.09;
        out.push({
          p: [0.2, y, z],
          s: [0.75, Math.min(w, 2.65 - y), h],
          color: BOOK_COLORS[k % BOOK_COLORS.length],
        });
        y += w + 0.02;
        k += 1;
      }
    }
    return out;
  }, []);
  return (
    <>
      {books.map((b, i) => (
        <B key={i} {...b} />
      ))}
    </>
  );
}

function StringLights({ on }: { on: boolean }) {
  const bulbs = useMemo(() => {
    const out: V3[] = [];
    const sag = (a: [number, number], b: [number, number]) => {
      for (let i = 1; i < 6; i++) {
        const t = i / 6;
        out.push([
          a[0] + (b[0] - a[0]) * t,
          a[1] + (b[1] - a[1]) * t,
          6.58 - 0.35 * Math.sin(Math.PI * t),
        ]);
      }
    };
    sag([0.3, 0.05], [3.4, 0.05]);
    sag([3.4, 0.05], [6.6, 0.05]);
    sag([6.6, 0.05], [9.8, 0.05]);
    sag([0.05, 0.3], [0.05, 3.0]);
    sag([0.05, 3.0], [0.05, 5.6]);
    return out;
  }, []);
  const g = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (!on) return;
    g.current?.children.forEach((o, i) => {
      const m = (o as THREE.Mesh).material as THREE.MeshStandardMaterial;
      m.emissiveIntensity =
        3 * (0.65 + 0.35 * Math.sin(clock.elapsedTime * 1.7 + i * 2.3));
    });
  });
  return (
    <>
      <group ref={g}>
        {bulbs.map((b, i) => (
          <Ball key={i} c={b} r={0.07} color="#ffe2a6" glow={on ? 3 : 0.3} />
        ))}
      </group>
      {on && (
        <>
          <pointLight
            position={at([5, 0.8, 6.2])}
            color="#ffc27a"
            intensity={22}
            distance={10}
          />
          <pointLight
            position={at([0.8, 3, 6.2])}
            color="#ffc27a"
            intensity={16}
            distance={9}
          />
          <pointLight
            position={at([6, 6, 3.5])}
            color="#ff9e5e"
            intensity={10}
            distance={9}
          />
        </>
      )}
    </>
  );
}

function Snow() {
  const flakes = useRef<THREE.Group>(null);
  const seeds = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        y: 6.5 + ((i * 37) % 26) / 10,
        z: 3 + ((i * 53) % 30) / 10,
        speed: 0.25 + (i % 4) * 0.08,
      })),
    [],
  );
  useFrame((_, dt) => {
    flakes.current?.children.forEach((f, i) => {
      f.position.y -= seeds[i].speed * dt;
      if (f.position.y < 3) f.position.y = 6;
    });
  });
  return (
    <group ref={flakes}>
      {seeds.map((s, i) => (
        <mesh key={i} position={at([0.12, s.y, s.z])}>
          <sphereGeometry args={[0.035, 8, 8]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
      ))}
    </group>
  );
}

function Rain() {
  const drops = useRef<THREE.Group>(null);
  const seeds = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => ({
        y: 6.5 + ((i * 37) % 26) / 10,
        z: 3 + ((i * 53) % 30) / 10,
        speed: 3.2 + (i % 4) * 0.5,
      })),
    [],
  );
  useFrame((_, dt) => {
    drops.current?.children.forEach((d, i) => {
      d.position.y -= seeds[i].speed * dt;
      if (d.position.y < 2.9) d.position.y = 6.1;
    });
  });
  return (
    <group ref={drops}>
      {seeds.map((s, i) => (
        <mesh key={i} position={at([0.12, s.y, s.z])}>
          <boxGeometry args={[0.012, 0.22, 0.012]} />
          <meshBasicMaterial color="#cfe0f5" transparent opacity={0.7} />
        </mesh>
      ))}
    </group>
  );
}

function Clouds({ color }: { color: string }) {
  const g = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    g.current?.children.forEach((c, i) => {
      c.position.z += dt * (0.12 + i * 0.04);
      if (c.position.z > 9.1) c.position.z = 6.5;
    });
  });
  return (
    <group ref={g}>
      {(
        [
          [6.8, 5.6],
          [8.2, 5.1],
          [7.4, 4.7],
        ] as [number, number][]
      ).map(([y, z]) => (
        <mesh key={y} position={at([0.07, y, z])} scale={[0.04, 0.16, 0.38]}>
          <sphereGeometry args={[1, 16, 10]} />
          <meshBasicMaterial color={color} />
        </mesh>
      ))}
    </group>
  );
}

function Cat({ poke }: { poke: number }) {
  const body = useRef<THREE.Group>(null);
  const head = useRef<THREE.Group>(null);
  const tail = useRef<THREE.Group>(null);
  const wokeAt = useRef(-10);
  const seen = useRef(poke);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (seen.current !== poke) {
      seen.current = poke;
      wokeAt.current = t;
    }
    // 0 → 1 → 0 over two seconds after a poke
    const since = t - wokeAt.current;
    const w = since < 2 ? Math.sin((since / 2) * Math.PI) : 0;
    if (body.current) {
      body.current.scale.y = 1 + Math.sin(t * 1.6) * 0.04 * (1 - w);
      body.current.scale.x = 1 + w * 0.12;
    }
    if (head.current) {
      head.current.position.y = 0.1 + w * 0.2;
      head.current.rotation.z = w * 0.35;
    }
    if (tail.current)
      tail.current.rotation.y = Math.sin(t * (1.4 + w * 6)) * (0.35 + w * 0.4);
  });
  return (
    <group position={at([3.1, 6.5, 1.12])}>
      <group ref={body}>
        <mesh scale={[0.55, 0.28, 0.36]} castShadow>
          <sphereGeometry args={[1, 24, 16]} />
          <Mat color="#e9dcc7" />
        </mesh>
      </group>
      <group ref={head} position={[0.42, 0.1, -0.08]}>
        <mesh castShadow>
          <sphereGeometry args={[0.21, 20, 16]} />
          <Mat color="#e9dcc7" />
        </mesh>
        <mesh position={[0.08, 0.2, -0.08]} castShadow>
          <coneGeometry args={[0.07, 0.15, 12]} />
          <Mat color="#e9dcc7" />
        </mesh>
        <mesh position={[0, 0.2, 0.1]} castShadow>
          <coneGeometry args={[0.07, 0.15, 12]} />
          <Mat color="#e9dcc7" />
        </mesh>
      </group>
      <group ref={tail} position={[-0.48, -0.06, 0.12]}>
        <mesh
          position={[-0.22, 0, 0.08]}
          rotation={[0, 0.35, Math.PI / 2]}
          castShadow
        >
          <capsuleGeometry args={[0.055, 0.4, 6, 10]} />
          <Mat color="#ddcdb4" />
        </mesh>
      </group>
    </group>
  );
}

/** Isometric-ish camera that drifts a little with the pointer. */
function CameraRig({ still }: { still: boolean }) {
  const { size, camera, pointer } = useThree();
  const target = useMemo(() => new THREE.Vector3(5, 2.9, 5), []);
  const rest = useRef({ x: 0, y: 0 });
  useFrame(() => {
    const cam = camera as THREE.OrthographicCamera;
    cam.zoom = size.width / 15.5;
    // hold still while a note is open so things don't slide out from under the cursor
    if (!still) rest.current = { x: pointer.x, y: pointer.y };
    const { x, y } = rest.current;
    cam.position.lerp(
      new THREE.Vector3(19 + x * 0.9, 14.5 + y * 0.45, 19 - x * 0.9),
      0.04,
    );
    cam.lookAt(target);
    cam.updateProjectionMatrix();
  });
  return null;
}

interface Room3DProps {
  light: Light;
  snow: boolean;
  weather: Weather | null;
  selected: RoomObjectId | null;
  onSelect: (id: RoomObjectId | null) => void;
  onOpen: (panel: PanelId) => void;
}

type Spots = MutableRefObject<Map<string, HTMLElement>>;

interface SceneProps extends Room3DProps {
  hovered: RoomObjectId | null;
  onHover: (id: RoomObjectId | null) => void;
  spots: Spots;
}

/** Pins the DOM overlay (dots and note) to their 3D anchors every frame. */
function Tracker({ spots }: { spots: Spots }) {
  const { camera, size } = useThree();
  const v = useMemo(() => new THREE.Vector3(), []);
  useFrame(() => {
    for (const o of roomObjects) {
      v.set(...at(o.anchor)).project(camera);
      const x = ((v.x + 1) / 2) * size.width;
      const y = ((1 - v.y) / 2) * size.height;
      for (const key of [o.id, `note:${o.id}`]) {
        const el = spots.current.get(key);
        if (!el) continue;
        el.style.left = `${x}px`;
        el.style.top = `${y}px`;
        el.style.visibility = "visible";
      }
    }
  });
  return null;
}

function Scene({
  light,
  snow,
  weather,
  selected,
  hovered,
  onSelect,
  onHover,
  spots,
}: SceneProps) {
  const c = PALETTES[light];
  const night = light === "night";
  const [lampOn, setLampOn] = useState(c.lamp > 0);
  const [catPoke, setCatPoke] = useState(0);
  useEffect(() => setLampOn(c.lamp > 0), [c.lamp]);
  const lampPower = lampOn ? Math.max(c.lamp, 14) : 0;
  const sky = weather?.kind ?? (snow ? "snow" : "clear");
  const hit = (id: RoomObjectId) => ({
    id,
    active: id === hovered || id === selected,
    onSelect,
    onHover,
  });

  return (
    <>
      <OrthographicCamera
        makeDefault
        position={[19, 14.5, 19]}
        near={0.1}
        far={100}
      />
      <CameraRig still={selected !== null} />
      <Tracker spots={spots} />
      <ambientLight intensity={c.ambient} color="#ffd9b8" />
      <hemisphereLight args={["#ffcf9e", "#3a2418", night ? 0.6 : 0.4]} />
      <directionalLight
        position={[-6, 9, 9]}
        color={c.window.color}
        intensity={c.window.intensity}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0004}
        shadow-normalBias={0.03}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
      />
      {/* always mounted so toggling the lamp doesn't recompile shaders */}
      <pointLight
        position={at([2.65, 0.9, 3.6])}
        color="#ffb86b"
        intensity={lampPower}
        distance={11}
        castShadow
        shadow-bias={-0.002}
        shadow-normalBias={0.04}
      />
      {night && (
        <pointLight
          position={at([4.9, 1.6, 4.1])}
          color="#ffd9a8"
          intensity={10}
          distance={6}
        />
      )}

      {/* shell */}
      <B p={[0, -0.1, 0]} s={[10, 0.1, 7]} color={c.wallA} />
      <B p={[-0.1, -0.1, 0]} s={[0.1, 10.1, 7]} color={c.wallB} />
      <B p={[0, 0, -0.1]} s={[10, 10, 0.1]} color={c.floor} />
      <B p={[0, 0, 0]} s={[10, 0.03, 2.2]} color={c.wain} />
      <B p={[0, 0, 0]} s={[0.03, 10, 2.2]} color={c.wain} />
      <B p={[0, 0, 2.2]} s={[10, 0.07, 0.15]} color={c.rail} />
      <B p={[0, 0, 2.2]} s={[0.07, 10, 0.15]} color={c.rail} />

      {/* window, city and curtains */}
      <Hit {...hit("window")}>
        <B p={[0, 6.2, 2.6]} s={[0.05, 3.2, 3.6]} color="#5a3a28" />
        <B p={[0.02, 6.4, 2.8]} s={[0.04, 2.8, 3.2]} color={c.sky} glow={0.6} />
        {(
          [
            [6.4, 7.0, 4.0],
            [7.0, 7.5, 4.7],
            [7.5, 8.2, 3.7],
            [8.2, 8.7, 4.4],
            [8.7, 9.2, 3.5],
          ] as V3[]
        ).map(([y0, y1, h]) => (
          <B
            key={y0}
            p={[0.03, y0, 2.8]}
            s={[0.04, y1 - y0, h - 2.8]}
            color={c.city}
          />
        ))}
        {(
          [
            [6.6, 3.3],
            [7.15, 4.1],
            [7.25, 3.5],
            [7.95, 3.4],
            [8.35, 3.9],
            [8.9, 3.1],
          ] as [number, number][]
        ).map(([y, z]) => (
          <B
            key={`${y}-${z}`}
            p={[0.06, y, z]}
            s={[0.03, 0.1, 0.14]}
            color={c.lit}
            glow={night ? 2 : 0.2}
          />
        ))}
        <Ball c={[0.08, 8.6, 5.4]} r={0.22} color={c.orb} glow={1} />
        <B p={[0.02, 7.78, 2.8]} s={[0.08, 0.05, 3.2]} color="#5a3a28" />
        <B p={[0.02, 6.4, 4.38]} s={[0.08, 2.8, 0.05]} color="#5a3a28" />
        <B p={[0, 6.4, 2.8]} s={[0.3, 2.8, 0.1]} color="#ffffff" />
        <B p={[0.06, 5.7, 2.3]} s={[0.12, 0.8, 4.2]} color={c.curtain} />
        <B p={[0.06, 9.1, 2.3]} s={[0.12, 0.8, 4.2]} color={c.curtain} />
        <B p={[0.08, 5.5, 6.45]} s={[0.08, 4.5, 0.12]} color="#3a2418" />
        {sky === "cloudy" || sky === "rain" ? (
          <Clouds color={night ? "#3a4060" : "#e8e4de"} />
        ) : null}
        {sky === "snow" && <Snow />}
        {sky === "rain" && <Rain />}
      </Hit>

      <StringLights on={light !== "day"} />

      <Drop i={5}>
        {/* shelf above the desk */}
        <B p={[2.2, 0.02, 5.0]} s={[3.0, 0.6, 0.14]} color="#7a5236" />
        {(
          [
            [2.35, 0.18, 0.75, "#c9776a"],
            [2.55, 0.15, 0.85, "#e8c27a"],
            [2.72, 0.2, 0.7, "#8fb38f"],
            [2.94, 0.14, 0.9, "#d9a0a0"],
            [3.1, 0.18, 0.78, "#a7b4d6"],
            [3.3, 0.16, 0.66, "#e9dcc7"],
          ] as [number, number, number, string][]
        ).map(([x, w, h, col]) => (
          <B key={x} p={[x, 0.08, 5.14]} s={[w, 0.45, h]} color={col} />
        ))}
        <B p={[3.75, 0.12, 5.14]} s={[0.42, 0.42, 0.38]} color="#c58b5f" />
        <Ball c={[3.96, 0.33, 5.68]} r={0.28} color="#6f9e6a" />
        <Ball c={[4.05, 0.42, 5.2]} r={0.14} color="#5f8f5a" />
        <Ball c={[4.0, 0.42, 4.85]} r={0.12} color="#6f9e6a" />
        <B p={[4.4, 0.08, 5.14]} s={[0.6, 0.45, 0.12]} color="#e9dcc7" />
        <B p={[4.42, 0.1, 5.26]} s={[0.55, 0.4, 0.12]} color="#c9776a" />
      </Drop>

      <Drop i={6}>
        {/* corkboard */}
        <Hit {...hit("projects")}>
          <B p={[7.6, 0, 3.2]} s={[2.2, 0.06, 2.6]} color="#6b4630" />
          <B p={[7.72, 0, 3.32]} s={[1.96, 0.09, 2.36]} color="#b5875a" />
          {(
            [
              [7.85, 4.4, "#e8c27a"],
              [8.5, 4.55, "#a7b4d6"],
              [9.1, 4.2, "#8fb38f"],
              [8.05, 3.5, "#d9a0a0"],
            ] as [number, number, string][]
          ).map(([x, z, col]) => (
            <group key={x}>
              <B p={[x, 0.09, z]} s={[0.5, 0.02, 0.72]} color="#fbf6ec" />
              <B
                p={[x + 0.05, 0.1, z + 0.17]}
                s={[0.4, 0.02, 0.5]}
                color={col}
              />
              <Ball c={[x + 0.25, 0.13, z + 0.66]} r={0.04} color="#e05a4f" />
            </group>
          ))}
        </Hit>
      </Drop>

      <Drop i={1}>
        {/* bookshelf */}
        {/* parts never share a face, so nothing z-fights */}
        <B p={[0.02, 0.5, 0]} s={[0.1, 2.2, 5.39]} color="#4f3322" />
        <B p={[0.02, 0.4, 0]} s={[1.0, 0.1, 5.4]} color="#5e3e28" />
        <B p={[0.02, 2.7, 0]} s={[1.0, 0.1, 5.4]} color="#5e3e28" />
        {[0.005, 1.35, 2.65, 3.95, 5.3].map((z) => (
          <B
            key={z}
            p={[0.12, 0.5, z]}
            s={[0.89, 2.2, 0.095]}
            color="#6b4630"
          />
        ))}
        <Books />
      </Drop>

      <Drop i={2}>
        {/* cabinet, turntable, candle */}
        <Hit {...hit("music")}>
          <B p={[0.02, 3.2, 0]} s={[1.9, 2.6, 2.0]} color="#6b4630" />
          <B p={[0.3, 3.5, 2.0]} s={[1.4, 2.0, 0.28]} color="#e9dcc7" />
          <Spin
            center={[1.0, 4.4]}
            speed={selected === "music" || hovered === "music" ? 3.5 : 1.2}
          >
            <Cyl c={[1.0, 4.4]} r={0.75} h={0.04} z={2.28} color="#141010" />
            <Cyl c={[1.0, 4.4]} r={0.2} h={0.05} z={2.29} color="#e8c27a" />
            <B p={[1.25, 4.38, 2.32]} s={[0.4, 0.04, 0.005]} color="#4a3c36" />
            <Ball c={[1.1, 4.4, 2.345]} r={0.035} color="#c9776a" />
          </Spin>
          <B p={[1.2, 5.0, 2.28]} s={[0.15, 0.15, 0.25]} color="#9c8676" />
        </Hit>
        <Cyl c={[0.62, 5.52]} r={0.13} h={0.4} z={2.0} color="#f3ead8" />
        <Candle lit={light !== "day"} />
      </Drop>

      <Drop i={3}>
        {/* desk */}
        <B p={[2.0, 0.02, 0]} s={[0.25, 2.6, 2.4]} color="#5e3e28" />
        <B p={[7.2, 0.02, 0]} s={[0.25, 2.6, 2.4]} color="#5e3e28" />
        <B p={[2.0, 0.02, 2.4]} s={[5.45, 2.6, 0.2]} color="#8a5d3d" />
        <group
          onClick={(e: ThreeEvent<MouseEvent>) => {
            e.stopPropagation();
            setLampOn((on) => !on);
          }}
          onPointerOver={(e: ThreeEvent<PointerEvent>) => {
            e.stopPropagation();
            document.body.style.cursor = "pointer";
          }}
          onPointerOut={() => (document.body.style.cursor = "")}
        >
          <B p={[2.4, 0.5, 2.6]} s={[0.5, 0.5, 0.1]} color="#e9dcc7" />
          <B p={[2.6, 0.7, 2.7]} s={[0.1, 0.1, 1.2]} color="#e9dcc7" />
          <Cyl
            c={[2.65, 0.75]}
            r={0.42}
            top={0.24}
            h={0.45}
            z={3.7}
            color="#f5b461"
            glow={lampOn ? 1.2 : 0}
          />
        </group>

        <Hit {...hit("monitor")}>
          <B p={[4.5, 0.4, 2.6]} s={[0.6, 0.4, 0.1]} color="#2a1d18" />
          <B p={[4.7, 0.5, 2.7]} s={[0.2, 0.2, 0.6]} color="#2a1d18" />
          <B p={[3.4, 0.5, 3.2]} s={[3.0, 0.15, 1.8]} color="#2a1d18" />
          <B
            p={[3.52, 0.65, 3.3]}
            s={[2.76, 0.02, 1.6]}
            color={c.screen}
            glow={night ? 0.9 : 0.4}
          />
          <B p={[3.7, 0.67, 4.45]} s={[1.5, 0.01, 0.28]} color="#c9776a" />
          <B p={[4.6, 0.67, 4.0]} s={[1.5, 0.01, 0.28]} color="#8a5d3d" />
          <B p={[3.7, 0.67, 3.5]} s={[1.7, 0.01, 0.28]} color="#c9776a" />
          <B p={[3.9, 1.3, 2.6]} s={[1.9, 0.55, 0.08]} color="#e9dcc7" />
          <Blink>
            <B p={[5.5, 0.67, 3.5]} s={[0.07, 0.01, 0.28]} color="#2a1d18" />
          </Blink>
        </Hit>
        <Cyl c={[6.35, 1.2]} r={0.2} h={0.5} z={2.6} color="#d9a0a0" />
        <Steam c={[6.35, 1.2]} z={3.15} />
      </Drop>

      <Drop i={7}>
        {/* suitcase */}
        <Hit {...hit("travel")}>
          <B p={[8.1, 0.5, 0]} s={[1.3, 0.75, 2.1]} color="#c9776a" />
          <B p={[8.55, 0.75, 2.1]} s={[0.4, 0.2, 0.3]} color="#5e3e28" />
          <B p={[8.3, 1.25, 1.1]} s={[0.32, 0.02, 0.32]} color="#fbf6ec" />
          <B p={[8.4, 1.26, 1.2]} s={[0.12, 0.02, 0.12]} color="#d94a4a" />
          <B p={[8.85, 1.25, 0.45]} s={[0.32, 0.02, 0.22]} color="#e8c27a" />
        </Hit>
      </Drop>

      <Drop i={0}>
        {/* rug */}
        <Cyl c={[5.6, 5.6]} r={2.9} h={0.02} z={0} color={c.rug} />
        <mesh
          position={at([5.6, 5.6, 0.025])}
          rotation={[-Math.PI / 2, 0, 0]}
          receiveShadow
        >
          <ringGeometry args={[2.34, 2.42, 64]} />
          <Mat color={c.rugLine} />
        </mesh>
      </Drop>

      <Drop i={8}>
        {/* side table and phone */}
        <Hit {...hit("contact")}>
          <B p={[0.6, 7.4, 0]} s={[1.0, 1.0, 1.5]} color="#7a5236" />
          <B p={[0.8, 7.6, 1.5]} s={[0.6, 0.55, 0.25]} color="#c9776a" />
          <B p={[0.82, 7.55, 1.75]} s={[0.56, 0.15, 0.12]} color="#2a1d18" />
        </Hit>
      </Drop>

      <Drop i={4}>
        {/* beanbag, blanket, cat */}
        <Hit {...hit("cat")} onPoke={() => setCatPoke((n) => n + 1)}>
          <Ball
            c={[3.0, 6.6, 0.5]}
            r={1}
            scale={[1.35, 1.15, 0.62]}
            color={c.bean}
          />
          <Ball
            c={[3.05, 6.75, 0.62]}
            r={1}
            scale={[1.1, 0.95, 0.5]}
            color={c.blanket}
          />
          <Cat poke={catPoke} />
        </Hit>
      </Drop>

      <Drop i={9}>
        <Hit {...hit("sports")}>
          <Ball c={[9.0, 3.6, 0.65]} r={0.65} color="#d9783a" />
        </Hit>
      </Drop>

      <Drop i={10}>
        {/* plant by the window */}
        <B p={[0.3, 9.0, 0]} s={[0.8, 0.8, 0.9]} color="#c58b5f" />
        <Sway pivot={[0.7, 9.4, 0.9]} amount={0.035} speed={0.8}>
          <Ball c={[0.7, 9.4, 1.5]} r={0.55} color="#5f8f5a" />
          <Ball c={[0.55, 9.25, 1.95]} r={0.38} color="#7fb07a" />
          <Ball c={[0.85, 9.6, 2.05]} r={0.32} color="#4f7f4a" />
        </Sway>
      </Drop>
    </>
  );
}

/** The desktop room: real 3D, lit by Montréal time, drifting with the pointer. */
export default function Room3D(props: Room3DProps) {
  const { selected, onSelect, onOpen } = props;
  const [hovered, setHovered] = useState<RoomObjectId | null>(null);
  const spots = useRef(new Map<string, HTMLElement>());
  const track = (key: string) => (el: HTMLElement | null) => {
    if (el) spots.current.set(key, el);
    else spots.current.delete(key);
  };
  const current = roomObjects.find((o) => o.id === selected);
  const flip = (current?.pin.left ?? 0) > 55;

  return (
    <div className="room-fade-in relative h-full w-full">
      <Canvas
        shadows
        dpr={[1, 2]}
        gl={{ antialias: true }}
        onPointerMissed={() => {
          document.body.style.cursor = "";
          onSelect(null);
        }}
      >
        <Scene
          {...props}
          hovered={hovered}
          onHover={setHovered}
          spots={spots}
        />
      </Canvas>

      {roomObjects.map((o) => {
        const active = o.id === selected || o.id === hovered;
        return (
          <button
            key={o.id}
            ref={track(o.id)}
            type="button"
            aria-label={`${o.name}: ${o.kicker}`}
            aria-pressed={o.id === selected}
            onClick={() => onSelect(o.id === selected ? null : o.id)}
            onMouseEnter={() => setHovered(o.id)}
            onMouseLeave={() => setHovered(null)}
            className="invisible absolute z-10 grid size-11 -translate-x-1/2 -translate-y-1/2 cursor-pointer place-items-center rounded-full"
          >
            <span
              className={`room-pin-dot block rounded-full border-2 border-[#2a1d18] transition-all duration-150 ${active ? "size-[18px] bg-honey" : "size-3 bg-paper"}`}
            />
          </button>
        );
      })}

      {current && (
        <div
          key={current.id}
          ref={track(`note:${current.id}`)}
          className="invisible absolute z-20"
          style={{
            transform: flip
              ? "translate(calc(-100% - 26px), -24px)"
              : "translate(26px, -24px)",
          }}
        >
          <ObjectNote
            object={current}
            extra={current.id === "window" ? props.weather?.line : undefined}
            onOpen={onOpen}
            className="room-note-in w-[252px]"
          />
        </div>
      )}
    </div>
  );
}
