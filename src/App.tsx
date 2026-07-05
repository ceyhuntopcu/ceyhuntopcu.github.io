import { Footer } from "./components/Footer";
import { GrainOverlay } from "./components/GrainOverlay";
import { Hero } from "./components/Hero";
import { OffHours } from "./components/OffHours";
import { Projects } from "./components/Projects";
import { WorkTimeline } from "./components/WorkTimeline";
import { PixelCompanion } from "./easter-eggs/PixelCompanion";
import { useKonami } from "./hooks/useKonami";

export default function App() {
  const companion = useKonami();

  return (
    <>
      <GrainOverlay />
      <div className="relative z-10 mx-auto max-w-2xl px-6 sm:px-8">
        <Hero />
        <main>
          <WorkTimeline />
          <Projects />
          <OffHours />
        </main>
        <Footer />
      </div>
      {companion && <PixelCompanion />}
    </>
  );
}
