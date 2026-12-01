import Image from 'next/image';
import Link from 'next/link';

function VaibhavMark() {
  return (
    <span className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap">
      <svg viewBox="0 0 120 76" fill="none" className="h-8 w-auto" aria-hidden="true">
        <path
          d="M12 18C32 28 52 30 70 54C64 40 60 22 60 6C69 20 78 34 80 54C60 38 34 36 12 18Z"
          fill="#E8821E"
        />
        <path
          d="M22 68C36 53 54 53 72 51C86 49 95 31 112 24C107 18 98 18 91 20C99 11 112 13 118 23C102 32 93 54 72 58C54 62 38 60 22 68Z"
          fill="#1F6FB2"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="text-base font-bold tracking-[0.2em] text-[#0F172A]">VAIBHAV</span>
        <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#64748B]">
          Silks • Est. 1990
        </span>
      </span>
    </span>
  );
}

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '#about', label: 'About Us' },
  { href: '#fabrics', label: 'Fabrics' },
  { href: '#finished', label: 'Finished Products' },
  { href: '#export', label: 'Export' },
  { href: '#contact', label: 'Contact Us' },
];

export default function Home() {
  return (
    <main>
      {/* Full-bleed Hero with Floating Rounded Header */}
      <section className="relative min-h-[640px] w-full overflow-hidden bg-[#0B2A4A] lg:min-h-[700px]">
        <Image
          src="/images/hero-fabric-rolls.jpg"
          alt="Rolled woven fabric bundles by Vaibhav Silks"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Scrim for WCAG AA contrast */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0B2A4A]/90 via-[#0B2A4A]/65 to-[#0B2A4A]/45"
          aria-hidden="true"
        />

        {/* Floating White Header Bar */}
        <div className="relative z-20 mx-auto max-w-[1200px] px-4 pt-5 sm:px-6 lg:px-8">
          <header className="flex items-center justify-between gap-4 rounded-xl border border-white/20 bg-white/95 px-5 py-3 shadow-lg backdrop-blur-sm">
            <Link href="/" aria-label="Vaibhav Silks Home">
              <VaibhavMark />
            </Link>

            <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
              {NAV_LINKS.map((item, idx) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`whitespace-nowrap text-sm font-medium transition-colors ${
                    idx === 0
                      ? 'text-[#1F6FB2]'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <Link
              href="#quote"
              className="shrink-0 whitespace-nowrap rounded-lg bg-[#1F6FB2] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#175A94]"
            >
              Request a Quote
            </Link>
          </header>
        </div>

        {/* Hero Content + Bottom-Right Inset */}
        <div className="relative z-10 mx-auto flex min-h-[540px] max-w-[1200px] flex-col justify-end px-4 pb-12 pt-16 sm:px-6 lg:min-h-[590px] lg:flex-row lg:items-end lg:justify-between lg:px-8 lg:pb-16">
          <div className="max-w-2xl">
            <p className="text-sm font-medium tracking-wide text-slate-200">
              Surat, India • Established 1990
            </p>
            <h1 className="mt-3 text-4xl font-bold leading-[1.1] tracking-[-0.02em] text-white sm:text-5xl lg:text-[56px]">
              Woven Fabric Manufacturer &amp; Exporter in India
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
              Polyester, Viscose, Nylon &amp; Blended Woven Fabrics for global importers,
              wholesalers, and garment manufacturers.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="#fabrics"
                className="rounded-lg bg-[#1F6FB2] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#175A94]"
              >
                Explore Fabrics
              </Link>
              <Link
                href="#quote"
                className="rounded-lg border border-white/40 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                Send Bulk Enquiry
              </Link>
            </div>
          </div>

          <div className="mt-8 hidden w-72 overflow-hidden rounded-xl border border-white/25 bg-white shadow-xl lg:block">
            <div className="relative aspect-[16/10] w-full">
              <Image
                src="/images/hero-inset.jpg"
                alt="Woven fabric inspection and export supply"
                fill
                sizes="288px"
                className="object-cover"
              />
            </div>
            <div className="px-4 py-3">
              <p className="text-xs font-semibold text-[#0F172A]">Full-Container Export Supply</p>
              <p className="mt-0.5 text-[11px] text-[#64748B]">
                In-house inspection, cutting &amp; packing in Surat
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
