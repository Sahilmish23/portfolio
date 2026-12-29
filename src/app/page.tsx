import { ChapterHud } from "@/components/layout/ChapterHud";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { IntroBanner } from "@/components/layout/IntroBanner";
import { MotionProvider } from "@/components/motion/Reveal";
import { ArsenalSection } from "@/components/sections/ArsenalSection";
import { CaseFilesSection } from "@/components/sections/CaseFilesSection";
import { ContactChannel } from "@/components/sections/ContactChannel";
import { ExperienceTimeline } from "@/components/sections/ExperienceTimeline";
import { HeroOrigin } from "@/components/sections/HeroOrigin";
import { IntelligenceSection } from "@/components/sections/IntelligenceSection";

export default function HomePage() {
  return (
    <MotionProvider>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Header />

      <main id="main-content" tabIndex={-1}>
        <HeroOrigin />
        <ArsenalSection />
        <CaseFilesSection />
        <ExperienceTimeline />
        <IntelligenceSection />
        <ContactChannel />
      </main>

      <Footer />
      <ChapterHud />
      <IntroBanner />
    </MotionProvider>
  );
}
