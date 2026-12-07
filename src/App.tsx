import { useEffect, useRef } from "react";
import { Preloader } from "./components/Preloader";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { SharesSection } from "./components/SharesSection";
import { StatementSection } from "./components/StatementSection";
import { DocumentsSection } from "./components/DocumentsSection";
import { ProcessSection } from "./components/ProcessSection";
import { QuestionsSection } from "./components/QuestionsSection";
import { VisitSection } from "./components/VisitSection";
import { Footer } from "./components/Footer";

const ROUTE_ANCHORS: Record<string, string> = {
  "/projects/shuchona-model-town": "#shares",
  "/land-share-bangladesh": "#shares",
  "/mohammadpur-land-share": "#shares",
  "/legal-verification": "#documents",
  "/faq": "#questions",
  "/contact": "#visit",
};

function appendKitModule(src: string): Promise<void> {
  return new Promise((resolve) => {
    if (document.querySelector(`script[data-kit="${src}"]`)) {
      resolve();
      return;
    }
    const script = document.createElement("script");
    script.type = "module";
    script.src = src;
    script.dataset.kit = src;
    script.onload = () => resolve();
    script.onerror = () => resolve();
    document.body.appendChild(script);
  });
}

export function App() {
  const bootedRef = useRef(false);

  useEffect(() => {
    if (bootedRef.current) return;
    bootedRef.current = true;

    const anchor = ROUTE_ANCHORS[window.location.pathname];
    if (anchor) {
      document.querySelector(anchor)?.scrollIntoView({ behavior: "auto" });
    }

    void (async () => {
      await appendKitModule("/assets/system.js");
      await appendKitModule("/assets/motion/motion.js");
      await appendKitModule("/assets/layout/layout.js");
    })();
  }, []);

  return (
    <>
      <Preloader />
      <Navbar />
      <main id="top">
        <HeroSection />
        <SharesSection />
        <StatementSection />
        <DocumentsSection />
        <ProcessSection />
        <QuestionsSection />
        <VisitSection />
      </main>
      <Footer />
    </>
  );
}

export default App;
