import Link from 'next/link';
import { ApplicationsSection } from '@/components/ApplicationsSection';
import { BlogSection } from '@/components/BlogSection';
import { CollectionSection } from '@/components/CollectionSection';
import { CurtainScrollShell } from '@/components/CurtainScrollShell';
import { FaqSection } from '@/components/FaqSection';
import { Footer } from '@/components/Footer';
import { HeroHeader } from '@/components/HeroHeader';
import { QualitySplitSection } from '@/components/QualitySplitSection';

export default function Home() {
  const hero = (
    <section className="relative flex h-dvh w-full flex-col justify-between overflow-hidden bg-black">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 h-full w-full object-cover object-center"
      >
        <source src="/videos/hero-video.mp4" type="video/mp4" />
      </video>

      {/* Minimal neutral scrim for text readability without colour cast */}
      <div className="absolute inset-0 bg-black/20" aria-hidden="true" />

      <HeroHeader />

      {/* Hero Copy (Left) + Explore Button (Right) */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1200px] flex-col gap-6 px-4 pb-14 pt-16 sm:px-6 lg:flex-row lg:items-end lg:justify-between lg:px-8 lg:pb-16">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-white/90">
            Polyester, Viscose, Nylon &amp; Blended Woven Fabrics
          </p>
          <h1 className="mt-3 text-4xl font-bold leading-[1.1] tracking-[-0.02em] text-white sm:text-5xl lg:text-[56px]">
            Woven Fabric Manufacturer &amp; Exporter in India
          </h1>
        </div>

        <Link
          href="#fabrics"
          className="inline-flex w-fit shrink-0 items-center justify-center border border-white/85 bg-transparent px-8 py-3.5 text-sm font-semibold uppercase tracking-[0.14em] text-white shadow-[4px_4px_0_0_rgba(255,255,255,0.35)] transition-all duration-150 hover:border-white hover:bg-white hover:text-[#0B2A4A] hover:shadow-[4px_4px_0_0_#0072BC]"
        >
          Explore
        </Link>
      </div>
    </section>
  );

  return (
    <main>
      <CurtainScrollShell
        slides={[
          hero,
          <CollectionSection key="col" />,
          <ApplicationsSection key="app" />,
          <QualitySplitSection key="qual" />,
          <FaqSection key="faq" />,
          <BlogSection key="blog" />,
          <Footer key="foot" />,
        ]}
      />
    </main>
  );
}
