import { JsonLd } from "@/components/JsonLd";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/home/HeroSection";
import { ConditionsSection } from "@/components/home/ConditionsSection";
import { ApproachSection } from "@/components/home/ApproachSection";
import { FormatsSection } from "@/components/home/FormatsSection";
import { ReviewsSection } from "@/components/home/ReviewsSection";
import { AboutSection } from "@/components/home/AboutSection";
import { FaqSection } from "@/components/home/FaqSection";
import { ContactSection } from "@/components/home/ContactSection";
import { SiteFooter } from "@/components/home/SiteFooter";
import { MobileContactBar } from "@/components/home/MobileContactBar";

export default function HomePage() {
  return (
    <>
      <a className="skip-link" href="#content">К содержанию</a>
      <JsonLd />
      <Header />
      <main id="content" tabIndex={-1}>
        <HeroSection />
        <ConditionsSection />
        <ApproachSection />
        <FormatsSection />
        <ReviewsSection />
        <AboutSection />
        <FaqSection />
        <ContactSection />
      </main>
      <SiteFooter />
      <MobileContactBar />
    </>
  );
}
