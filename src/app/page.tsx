import Image from 'next/image';
import Link from 'next/link';

function VaibhavLogo() {
  return (
    <svg
      viewBox="0 0 220 90"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-10 w-auto shrink-0"
      aria-label="Vaibhav"
    >
      <path
        d="M58 22C74 30 92 32 108 54C102 42 98 26 98 12C106 24 114 36 116 54C98 40 76 38 58 22Z"
        fill="#E8821E"
      />
      <path
        d="M68 68C80 54 96 54 112 52C124 50 132 34 146 28C142 22 134 22 128 24C135 16 146 18 152 27C138 35 130 55 112 59C96 62 82 60 68 68Z"
        fill="#1F6FB2"
      />
      <text
        x="110"
        y="84"
        textAnchor="middle"
        fill="#E8821E"
        fontFamily="Inter, sans-serif"
        fontWeight="700"
        fontSize="20"
        letterSpacing="7"
      >
        VAIBHAV
      </text>
    </svg>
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
      <section className="relative min-h-[640px] w-full overflow-hidden bg-[#0B2A4A] lg:min-h-[700px]">
        <Image
          src="/images/hero-fabric-rolls.jpg"
          alt="Vaibhav Silks woven fabric rolls"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0B2A4A]/85 via-[#0B2A4A]/50 to-[#0B2A4A]/35"
          aria-hidden="true"
        />

        {/* Floating White Header */}
        <div className="relative z-20 mx-auto max-w-[1200px] px-4 pt-5 sm:px-6 lg:px-8">
          <header className="flex items-center justify-between gap-4 rounded-xl bg-white/95 px-5 py-2.5 shadow-lg backdrop-blur-sm">
            <Link href="/" aria-label="Vaibhav Home" className="shrink-0">
              <VaibhavLogo />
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
