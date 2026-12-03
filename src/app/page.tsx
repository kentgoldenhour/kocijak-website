import { HeroSection } from "@/components/home/HeroSection";
import { VisionPillarsSection } from "@/components/home/VisionPillarsSection";
import { PemilihanTimelineSection } from "@/components/PemilihanTimelineSection";
import { FeaturedActivitiesSection } from "@/components/home/FeaturedActivitiesSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <VisionPillarsSection />
      <PemilihanTimelineSection />
      <FeaturedActivitiesSection />
    </>
  );
}
