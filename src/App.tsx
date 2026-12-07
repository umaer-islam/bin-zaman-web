import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { Preloader } from "./components/Preloader";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { ROUTE_METAS } from "./data/pages-data";
import { HomePage } from "./pages/HomePage";
import { ProjectPage } from "./pages/ProjectPage";
import { MohammadpurPage } from "./pages/MohammadpurPage";
import { AboutPage } from "./pages/AboutPage";
import { ContactPage } from "./pages/ContactPage";
import { BuyingGuidePage } from "./pages/BuyingGuidePage";
import { ChecklistGuidePage } from "./pages/ChecklistGuidePage";
import { ComparisonGuidePage } from "./pages/ComparisonGuidePage";
import { FaqPage } from "./pages/FaqPage";

function RouteEffects() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const meta = ROUTE_METAS[pathname] ?? ROUTE_METAS["/"];
    if (meta) {
      document.title = meta.title;
      const desc = document.querySelector('meta[name="description"]');
      if (desc) desc.setAttribute("content", meta.description);
      const canonical = document.querySelector('link[rel="canonical"]');
      if (canonical) {
        canonical.setAttribute(
          "href",
          `https://binzamangroup.vercel.app${meta.path === "/" ? "/" : meta.path}`
        );
      }
    }

    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname, hash]);

  return null;
}

export function App() {
  return (
    <>
      <Preloader />
      <RouteEffects />
      <Navbar />
      <main id="top">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/projects/shuchona-model-town-land-share"
            element={<ProjectPage />}
          />
          <Route
            path="/land-share-mohammadpur"
            element={<MohammadpurPage />}
          />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route
            path="/guides/land-share-buying-guide-dhaka"
            element={<BuyingGuidePage />}
          />
          <Route
            path="/guides/land-document-verification-checklist-bangladesh"
            element={<ChecklistGuidePage />}
          />
          <Route
            path="/guides/land-share-vs-ready-flat-dhaka"
            element={<ComparisonGuidePage />}
          />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;
