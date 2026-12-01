import Image from 'next/image';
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

        {/* Floating White Header */}
        <div className="relative z-20 mx-auto w-full max-w-[1200px] px-4 pt-5 sm:px-6 lg:px-8">
          <header className="flex items-center justify-between gap-4 rounded-xl bg-white px-5 py-2.5">
            <Link href="/" aria-label="Vaibhav Silks" className="shrink-0">
              <Image
                src="/images/vaibhav-logo.svg"
                alt="Vaibhav Silks"
                width={110}
                height={44}
                priority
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
        <div className="relative z-10 mx-auto w-full max-w-[1200px] px-4 pb-14 pt-16 sm:px-6 lg:px-8 lg:pb-16">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-white/90">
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
