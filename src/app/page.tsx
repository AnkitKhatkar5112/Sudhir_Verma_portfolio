import { HeroChapter } from "@/components/home/HeroChapter";
import { TrustMarquee } from "@/components/home/TrustMarquee";
import { ManifestoChapter } from "@/components/home/ManifestoChapter";
import { VenturesCinema } from "@/components/home/VenturesCinema";
import { MediaLogChapter } from "@/components/home/MediaLogChapter";
import { TimelineChapter } from "@/components/home/TimelineChapter";
import { FaqChapter } from "@/components/home/FaqChapter";
import { EcosystemDockChapter } from "@/components/home/EcosystemDockChapter";
import { getFaqSchema, safeJsonLd } from "@/lib/seo";

export default function HomePage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    ...getFaqSchema(),
  };

  return (
    <main className="relative min-h-screen overflow-x-clip bg-[#000000] text-[#F4F4F4]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(faqJsonLd) }}
      />
      <HeroChapter />
      <TrustMarquee />
      <ManifestoChapter />
      <VenturesCinema />
      <MediaLogChapter />
      <TimelineChapter />
      <FaqChapter />
      <EcosystemDockChapter />
    </main>
  );
}
