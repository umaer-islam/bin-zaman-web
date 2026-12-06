import { MotionConfig } from "framer-motion";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { ProjectSection } from "./components/ProjectSection";
import { VerificationSection } from "./components/VerificationSection";
import { ProcessSection } from "./components/ProcessSection";
import { FaqSection } from "./components/FaqSection";
import { ConsultationFooter } from "./components/ConsultationFooter";

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#0F172A]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-[2px] focus:bg-[#162B44] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <Header />

        <main id="main-content">
          <Hero />
          <ProjectSection />
          <VerificationSection />
          <ProcessSection />
          <FaqSection />
        </main>

        <ConsultationFooter />
      </div>
    </MotionConfig>
  );
}

export default App;
