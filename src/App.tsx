import { Helmet, HelmetProvider } from "react-helmet-async";
import { MotionConfig } from "framer-motion";
import { COMPANY, FLAGSHIP_PROJECT } from "./data/site-data";
import { useLenisGsap } from "./hooks/use-lenis-gsap";
import { ScrollProgress } from "./components/ui/ScrollProgress";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { KeyMetricsStrip } from "./components/KeyMetricsStrip";
import { FlagshipProjectSection } from "./components/FlagshipProjectSection";
import { WhyLandShareSection } from "./components/WhyLandShareSection";
import { SiteGallerySection } from "./components/SiteGallerySection";
import { OwnershipProcessSection } from "./components/OwnershipProcessSection";
import { FaqSection } from "./components/FaqSection";
import { LeadCaptureSection } from "./components/LeadCaptureSection";
import { Footer } from "./components/Footer";
import { FloatingWhatsApp } from "./components/FloatingWhatsApp";

export function App() {
  useLenisGsap();

  return (
    <HelmetProvider>
      <Helmet>
        <html lang="en" />
        <title>
          {`${COMPANY.name} | Shuchona Model Town Land Share (${FLAGSHIP_PROJECT.priceShort}/Share)`}
        </title>
        <meta
          name="description"
          content={`Bin Zaman Group active 5 Katha Residential Land Share in ${FLAGSHIP_PROJECT.location}. ${FLAGSHIP_PROJECT.totalShares} shares total (${FLAGSHIP_PROJECT.sharesSold} sold, ${FLAGSHIP_PROJECT.sharesRemaining} remaining) at ${FLAGSHIP_PROJECT.priceFormatted} per share. ${FLAGSHIP_PROJECT.earlyBirdOfferDetail}`}
        />
      </Helmet>

      <MotionConfig reducedMotion="user">
        <div className="flex min-h-screen flex-col bg-white">
          <ScrollProgress />

          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[#233C55] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
          >
            Skip to main content
          </a>

          <Navbar />

          <main id="main-content" className="flex-1">
            <HeroSection />
            <KeyMetricsStrip />
            <FlagshipProjectSection />
            <WhyLandShareSection />
            <SiteGallerySection />
            <OwnershipProcessSection />
            <FaqSection />
            <LeadCaptureSection />
          </main>

          <Footer />
          <FloatingWhatsApp />
        </div>
      </MotionConfig>
    </HelmetProvider>
  );
}

export default App;
