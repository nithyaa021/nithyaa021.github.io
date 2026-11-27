import { MotionConfig } from "framer-motion";
import { About } from "./components/About";
import { BackToTop } from "./components/BackToTop";
import { BackgroundFx } from "./components/BackgroundFx";
import { Beyond } from "./components/Beyond";
import { Certifications } from "./components/Certifications";
import { Contact } from "./components/Contact";
import { Education } from "./components/Education";
import { Experience } from "./components/Experience";
import { Hero } from "./components/Hero";
import { Marquee } from "./components/Marquee";
import { Nav } from "./components/Nav";
import { ScrollProgress } from "./components/ScrollProgress";
import { Skills } from "./components/Skills";
import { SmoothScroll } from "./components/SmoothScroll";
import { Spotlight } from "./components/Spotlight";
import { TypeBand } from "./components/TypeBand";
import { Work } from "./components/Work";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <div className="grain relative min-h-screen bg-bg text-ink">
        <BackgroundFx />
        <Spotlight />
        <ScrollProgress />
        <Nav />

        <SmoothScroll>
          <main id="main" tabIndex={-1} className="relative z-10 outline-none">
            <Hero />
            <Marquee />
            <About />
            <TypeBand
              words={[
                "React",
                "Python",
                "YOLOv8",
                "FastAPI",
                "PostGIS",
                "OpenCV",
                "Flutter",
              ]}
            />
            <Work />
            <Experience />
            <Skills />
            <Certifications />
            <Beyond />
            <Education />
            <Contact />
          </main>
        </SmoothScroll>
        <BackToTop />
      </div>
    </MotionConfig>
  );
}
