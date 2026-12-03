import { Suspense } from "react";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { CollectionSection } from "@/components/sections/CollectionSection";
import { BusinessSection } from "@/components/sections/BusinessSection";
import { ToursSection } from "@/components/sections/ToursSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { JournalSection } from "@/components/sections/JournalSection";
import { JournalSectionView } from "@/components/sections/JournalSectionView";
import { CtaSection } from "@/components/sections/CtaSection";
import { HomeIntro } from "@/components/sections/HomeIntro";
import { ImageGallery } from "@/components/ui/ImageGallery";
import { HomeContactSection } from "@/components/sections/HomeContactSection";

export default function Home() {
  return (
    <>
      <HomeIntro />
      <main>
        <HeroSection />
        <Suspense fallback={null}>
          <CollectionSection preview />
        </Suspense>
        <BusinessSection preview />
        <ToursSection preview />
        <ImageGallery />
        <Suspense fallback={<JournalSectionView articles={[]} loading preview />}>
          <JournalSection preview />
        </Suspense>
        <AboutSection preview />
        <CtaSection />
        <HomeContactSection />
      </main>
      <Footer />
    </>
  );
}
