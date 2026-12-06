import { COMPANY, FLAGSHIP_PROJECT } from "../data/site-data";
import { SeoHead } from "../components/seo/SeoHead";
import { HeroSection } from "../components/HeroSection";
import { KeyMetricsStrip } from "../components/KeyMetricsStrip";
import { FlagshipProjectSection } from "../components/FlagshipProjectSection";
import { WhyLandShareSection } from "../components/WhyLandShareSection";
import { ComparisonSection } from "../components/ComparisonSection";
import { LegalChecklistSection } from "../components/LegalChecklistSection";
import { SiteGallerySection } from "../components/SiteGallerySection";
import { OwnershipProcessSection } from "../components/OwnershipProcessSection";
import { FaqSection } from "../components/FaqSection";
import { LeadCaptureSection } from "../components/LeadCaptureSection";

export function HomePage() {
  return (
    <>
      <SeoHead
        path="/"
        title={`${COMPANY.name} | Shuchona Model Town Land Share (${FLAGSHIP_PROJECT.priceShort}/Share)`}
        description={`Bin Zaman Group active 5 Katha Residential Land Share in ${FLAGSHIP_PROJECT.location}. ${FLAGSHIP_PROJECT.totalShares} shares total (${FLAGSHIP_PROJECT.sharesSold} sold, ${FLAGSHIP_PROJECT.sharesRemaining} remaining) at ${FLAGSHIP_PROJECT.priceFormatted} per share. ${FLAGSHIP_PROJECT.earlyBirdOfferDetail}`}
        keywords="Bin Zaman Group, Land Share Bangladesh, Shuchona Model Town Land Share, Mohammadpur Dhaka-1207, 5 Katha Land Share, 3.5 Lakh BDT Share, Saf Kabla Registration"
        breadcrumbs={[{ name: "Home", path: "/" }]}
      />

      <HeroSection />
      <KeyMetricsStrip />
      <FlagshipProjectSection />
      <WhyLandShareSection />
      <ComparisonSection />
      <LegalChecklistSection />
      <SiteGallerySection />
      <OwnershipProcessSection />
      <FaqSection showCategoryFilter showMoreLink />
      <LeadCaptureSection />
    </>
  );
}
