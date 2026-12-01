import Link from 'next/link';
import { HeroHeader } from '@/components/HeroHeader';

export default function Home() {
  return (
    <main>
      <section className="relative flex min-h-dvh w-full flex-col justify-between overflow-hidden bg-black">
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
            className="inline-flex w-fit shrink-0 items-center justify-center border-2 border-[#F58220] bg-transparent px-8 py-3.5 text-base font-bold uppercase tracking-wider text-[#F58220] shadow-[5px_5px_0_0_#F58220] transition-all duration-150 hover:border-[#0072BC] hover:bg-[#F58220] hover:text-[#0072BC] hover:shadow-[5px_5px_0_0_#0072BC]"
          >
            Explore
          </Link>
        </div>
      </section>
    </main>
  );
}
