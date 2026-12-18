import {
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type Ref,
  type RefObject,
} from "react";

import { easeIn, reducedMotion } from "./motion";

const dollars = new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD" }).format;

const paintings = [
  { title: "Night Swim", artist: "Kofi Mensah", price: 70, asset: "swim" },
  { title: "Orange Hour", artist: "Mara Okafor", price: 50, asset: "orange" },
  { title: "Borrowed Room", artist: "Mara Okafor", price: 45, asset: "dune" },
  { title: "Low Tide, Tadoussac", artist: "Julien Tremblay", price: 35, asset: "low" },
  { title: "Paper Moon", artist: "Mara Okafor", price: 50, asset: "paper-art" },
];

const fulfilment = [
  { label: "Pick it up", cost: 0 },
  { label: "Delivery & hanging", cost: 15 },
];

interface RentalProps {
  at: number;
  wall: RefObject<HTMLDivElement | null>;
}

export function RentalSample({ at, wall }: RentalProps) {
  const painting = useRef<HTMLDivElement>(null);
  const success = useRef<HTMLDivElement>(null);
  const [piece, setPiece] = useState(paintings[0]);
  const [delivery, setDelivery] = useState(at >= 9.3 ? 15 : 0);
  const [preview, setPreview] = useState(false);
  const { title, artist, price, asset } = piece;
  const total = price * 2 + delivery;

  useLayoutEffect(() => {
    wall.current?.style.setProperty("--chosen", asset === "swim" ? "none" : `var(--${asset})`);
  }, [asset, wall]);

  useEffect(() => {
    if (preview) success.current?.scrollIntoView({ block: "nearest" });
  }, [preview]);

  return (
    <section className="demo rental" aria-label="Art rental preview">
      <div>
        <div className="canvas">
          <div
            ref={painting}
            className="painting"
            role="img"
            aria-label={`${title} by ${artist}`}
            style={{ backgroundImage: `var(--${asset})` }}
          />
        </div>
        <div className="samples" role="group" aria-label="Select a painting">
          {paintings.map((work) => (
            <button
              key={work.asset}
              type="button"
              style={{ "--swatch": `var(--${work.asset})` } as CSSProperties}
              aria-label={`Select ${work.title}`}
              title={work.title}
              aria-pressed={piece === work}
              onClick={() => {
                if (piece !== work) easeIn(painting.current);
                setPiece(work);
                setPreview(false);
              }}
            />
          ))}
        </div>
      </div>
      <div className="piece">
        <h3>{title}</h3>
        <p className="artist">{artist}</p>
        <div className="fulfil">
          {fulfilment.map(({ label, cost }) => (
            <button
              key={label}
              type="button"
              aria-pressed={delivery === cost}
              onClick={() => {
                setDelivery(cost);
                setPreview(false);
              }}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="price">
          Three months of rent <span id="rent">${price}</span>
        </div>
        <div className="price">
          Refundable deposit <span id="deposit">${price}</span>
        </div>
        <div className="price">
          Delivery <span id="delivery">{delivery ? `$${delivery}` : "Free"}</span>
        </div>
        <div className="price sum">
          Due on approval{" "}
          <span id="total" aria-live="polite">
            ${total}
          </span>
        </div>
        <button type="button" className="filled" id="request" hidden={preview} onClick={() => setPreview(true)}>
          Preview request
        </button>
        <div ref={success} className="success" hidden={!preview} role="status">
          {preview && (
            <>
              {title} for three months, {delivery ? "delivered" : "studio pickup"}. ${total} due on approval,
              including a ${price} refundable deposit. This is a preview. Nothing was sent.
            </>
          )}
        </div>
      </div>
    </section>
  );
}

const initialRates = { Housing: 31, Groceries: 10, "Dining & coffee": 7, Savings: 15 };

export function BudgetSample() {
  const [pay, setPay] = useState("2920");
  const [rates, setRates] = useState(initialRates);
  const income = (Number(pay) * 26) / 12;
  const remaining = 100 - Object.values(rates).reduce((sum, rate) => sum + rate, 0);

  return (
    <section className="demo budget" aria-label="Paycheck calculator">
      <h3>The plan for the paycheck</h3>
      <p>Change the split and see what’s left each month.</p>
      <label className="pay">
        Every two weeks ($)
        <input
          type="number"
          inputMode="decimal"
          min={0}
          max={999999}
          step={10}
          value={pay}
          aria-label="Take-home pay every two weeks"
          onChange={({ currentTarget: { value, valueAsNumber } }) => {
            if (valueAsNumber > 999999) setPay("999999");
            else if (valueAsNumber < 0) setPay("0");
            else setPay(value);
          }}
        />
      </label>
      <div className="alloc">
        {Object.entries(rates).map(([name, rate]) => {
          const text = `${rate}% · ${dollars((rate * income) / 100)}`;
          return (
            <label key={name}>
              {name}
              <span>{text}</span>
              <input
                aria-label={`${name} percentage`}
                aria-valuetext={text}
                type="range"
                min={0}
                max={70}
                value={rate}
                onChange={(event) => setRates({ ...rates, [name]: event.currentTarget.valueAsNumber })}
              />
            </label>
          );
        })}
      </div>
      <div className="pay">
        <span>
          Monthly income <b id="income">{dollars(income)}</b>
        </span>
        <span className={remaining < 0 ? "leftover over" : "leftover"} aria-live="polite">
          {dollars((Math.abs(remaining) * income) / 100)}
          {remaining < 0 ? " over budget" : " unallocated"}
        </span>
      </div>
    </section>
  );
}

const charges = [
  { emoji: "☕", shop: "Café Olimpico", cost: 5.57 },
  { emoji: "🍔", shop: "Uber Eats", cost: 23.2 },
  { emoji: "🚗", shop: "STM Opus Recharge", cost: 57.58 },
  { emoji: "📦", shop: "Simons", cost: 59.03 },
  { emoji: "🛒", shop: "IGA Extra Mont-Royal", cost: 49.8 },
];
const total = charges.reduce((sum, charge) => sum + charge.cost, 0);

interface ReviewProps {
  ref: Ref<(necessary: boolean) => void>;
  onReset: () => void;
}

export function ReviewSample({ ref, onReset }: ReviewProps) {
  const [review, setReview] = useState({ position: 0, kept: 0 });
  const charge = charges[review.position];
  const card = useRef<HTMLDivElement>(null);
  const drag = useRef<{ pointerId: number; start: number; dx: number } | null>(null);
  const swipe = useRef<Animation | null>(null);

  useEffect(() => () => swipe.current?.cancel(), []);
  useImperativeHandle(ref, () => decide);

  function decide(necessary: boolean) {
    const element = card.current;
    if (!element || swipe.current) return;
    drag.current = null;

    function advance() {
      swipe.current = null;
      setReview({ position: review.position + 1, kept: review.kept + (necessary ? charge.cost : 0) });
    }

    const from = element.style.transform || "none";
    element.style.transform = "";
    if (reducedMotion()) return advance();

    const direction = necessary ? 1 : -1;
    swipe.current = element.animate(
      [
        { transform: from },
        { transform: `translateX(${direction * 125}%) rotate(${direction * 13}deg)`, opacity: 0 },
      ],
      { duration: 180, easing: "ease-out" },
    );
    swipe.current.onfinish = advance;
  }

  if (!charge) {
    return (
      <section className="demo review" aria-label="Transaction swiper">
        <h3>Spending insights</h3>
        <p>Five purchases reviewed.</p>
        <div className="price">
          Necessary <b>{dollars(review.kept)}</b>
        </div>
        <div className="price">
          Unnecessary <b>{dollars(total - review.kept)}</b>
        </div>
        <div className="price sum">
          Total <b>{dollars(total)}</b>
        </div>
        <button type="button" className="filled" onClick={onReset}>
          Review again
        </button>
      </section>
    );
  }

  return (
    <section className="demo review" aria-label="Transaction swiper">
      <h3>Transaction Swiper</h3>
      <p>Swipe right for necessary, left for unnecessary.</p>
      <div
        ref={card}
        className="charge"
        aria-live="polite"
        onPointerDown={(event) => {
          if (swipe.current || drag.current || event.button !== 0) return;
          event.currentTarget.setPointerCapture(event.pointerId);
          drag.current = { pointerId: event.pointerId, start: event.clientX, dx: 0 };
        }}
        onPointerMove={(event) => {
          if (drag.current?.pointerId !== event.pointerId) return;
          const dx = event.clientX - drag.current.start;
          drag.current.dx = dx;
          event.currentTarget.style.transform = `translateX(${dx}px) rotate(${dx * 0.08}deg)`;
        }}
        onPointerUp={(event) => {
          if (drag.current?.pointerId !== event.pointerId) return;
          const { dx } = drag.current;
          if (Math.abs(dx) > 44) decide(dx > 0);
        }}
        onLostPointerCapture={(event) => {
          if (drag.current?.pointerId !== event.pointerId) return;
          drag.current = null;
          event.currentTarget.style.transform = "";
        }}
      >
        <div className="emoji">{charge.emoji}</div>
        <b>{charge.shop}</b>
        <div className="amount">
          Amount <strong>{dollars(charge.cost)}</strong>
        </div>
      </div>
      <div className="decision">
        <button type="button" aria-label="Unnecessary" title="Unnecessary" onClick={() => decide(false)}>
          <svg>
            <use href="#close" />
          </svg>
        </button>
        <button type="button" aria-label="Necessary" title="Necessary" onClick={() => decide(true)}>
          <svg>
            <use href="#heart" />
          </svg>
        </button>
      </div>
    </section>
  );
}
