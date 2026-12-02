import Image from 'next/image';

const SECTORS = [
  {
    title: 'Embroidery & Embellishment',
    image: '/images/sectors/s1.jpg',
    offset: 'lg:translate-y-0',
  },
  {
    title: 'Modest Fashion & Abayas',
    image: '/images/sectors/s2.jpg',
    offset: 'lg:translate-y-12',
  },
  {
    title: 'Scarves, Hijabs & Headwear',
    image: '/images/sectors/s3.jpg',
    offset: 'lg:translate-y-24',
  },
  {
    title: 'Traditional & Occasion Wear',
    image: '/images/sectors/s4.jpg',
    offset: 'lg:translate-y-12',
  },
  {
    title: 'Uniforms & Apparel',
    image: '/images/sectors/s5.jpg',
    offset: 'lg:translate-y-0',
  },
];

export function ApplicationsSection() {
  return (
    <section
      id="applications"
      className="flex min-h-dvh w-full flex-col justify-center bg-[#F8FAFC] py-14 lg:h-dvh lg:py-16"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="sector-heading text-3xl font-bold leading-[1.15] tracking-[-0.02em] text-[#0F172A] sm:text-5xl">
            Woven textiles across every garment sector
          </h2>
          <p className="sector-heading mx-auto mt-4 max-w-lg text-sm leading-relaxed text-[#64748B] sm:text-base">
            From embroidery and digital printing to modest fashion, headwear, and institutional
            uniforms worldwide.
          </p>
        </div>

        {/* 5-Card V-Arc Staggered Layout */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-6 lg:grid-cols-5 lg:pb-24">
          {SECTORS.map((item) => (
            <div key={item.title} className={item.offset}>
              <div className="sector-card group rounded-2xl border border-[#E2E8F0] bg-white p-3.5 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#0072BC]/40 hover:shadow-lg">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#F1F5F9]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
                <h3 className="mt-4 px-1 pb-1 text-sm font-semibold leading-snug text-[#0F172A] sm:text-base">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
