import { HeroSection } from "../components/HeroSection";
import { SharesSection } from "../components/SharesSection";
import { StatementSection } from "../components/StatementSection";
import { DocumentsSection } from "../components/DocumentsSection";
import { ProcessSection } from "../components/ProcessSection";
import { QuestionsSection } from "../components/QuestionsSection";
import { VisitSection } from "../components/VisitSection";

export function HomePage() {
  return (
    <>
      <HeroSection />
      <SharesSection />
      <StatementSection />
      <DocumentsSection />
      <ProcessSection />
      <QuestionsSection />
      <VisitSection />
    </>
  );
}
