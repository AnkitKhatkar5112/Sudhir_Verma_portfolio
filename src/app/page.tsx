import { HeroChapter } from "@/components/home/HeroChapter";
import { TrustMarquee } from "@/components/home/TrustMarquee";
import { ManifestoChapter } from "@/components/home/ManifestoChapter";
import { VenturesCinema } from "@/components/home/VenturesCinema";
import { MediaLogChapter } from "@/components/home/MediaLogChapter";
import { TimelineChapter } from "@/components/home/TimelineChapter";
import { EcosystemDockChapter } from "@/components/home/EcosystemDockChapter";

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-x-clip bg-[#000000] text-[#F4F4F4]">
      <HeroChapter />
      <TrustMarquee />
      <ManifestoChapter />
      <VenturesCinema />
      <MediaLogChapter />
      <TimelineChapter />
      <EcosystemDockChapter />
    </main>
  );
}
