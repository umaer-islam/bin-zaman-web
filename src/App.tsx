import { BrowserRouter, Route, Routes } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { Layout } from "./components/Layout";
import { HomePage } from "./pages/HomePage";
import { ProjectDetailPage } from "./pages/ProjectDetailPage";
import { LandShareGuidePage } from "./pages/LandShareGuidePage";
import { LegalVerificationPage } from "./pages/LegalVerificationPage";
import { MohammadpurPage } from "./pages/MohammadpurPage";
import { FaqPage } from "./pages/FaqPage";
import { ContactPage } from "./pages/ContactPage";

export function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route
              path="/project/shuchona-model-town"
              element={<ProjectDetailPage />}
            />
            <Route path="/land-share-guide" element={<LandShareGuidePage />} />
            <Route
              path="/legal-verification"
              element={<LegalVerificationPage />}
            />
            <Route path="/mohammadpur-dhaka" element={<MohammadpurPage />} />
            <Route path="/faq" element={<FaqPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </HelmetProvider>
  );
}

export default App;
