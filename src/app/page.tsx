import Link from 'next/link';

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
      <section className="relative min-h-[640px] w-full overflow-hidden bg-[#0B2A4A] lg:min-h-[700px]">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 h-full w-full object-cover object-center"
        >
          <source src="/videos/hero-video.mp4" type="video/mp4" />
        </video>

        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0B2A4A]/80 via-[#0B2A4A]/45 to-[#0B2A4A]/30"
          aria-hidden="true"
        />

        {/* Floating White Header */}
        <div className="relative z-20 mx-auto max-w-[1200px] px-4 pt-5 sm:px-6 lg:px-8">
          <header className="flex items-center justify-between gap-4 rounded-xl bg-white/95 px-5 py-2.5 shadow-lg backdrop-blur-sm">
            <Link href="/" aria-label="Vaibhav Silks" className="shrink-0">
              <img
                src="/images/vaibhav-logo.svg"
                alt="Vaibhav Silks"
                className="h-10 w-auto"
              />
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
              className="shrink-0 whitespace-nowrap rounded-lg bg-[#1F6FB2] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#175A94]"
            >
              Get a quote
            </Link>
          </header>
        </div>

        {/* Hero Copy */}
        <div className="relative z-10 mx-auto flex min-h-[540px] max-w-[1200px] flex-col justify-end px-4 pb-14 pt-16 sm:px-6 lg:min-h-[590px] lg:px-8 lg:pb-16">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-slate-200">
              Polyester, Viscose, Nylon &amp; Blended Woven Fabrics
            </p>
            <h1 className="mt-3 text-4xl font-bold leading-[1.1] tracking-[-0.02em] text-white sm:text-5xl lg:text-[56px]">
              Woven Fabric Manufacturer &amp; Exporter in India
            </h1>
          </div>
        </div>
      </section>
    </main>
  );
}
