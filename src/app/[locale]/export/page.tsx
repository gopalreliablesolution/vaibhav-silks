import Image from 'next/image';
import Link from 'next/link';
import { Footer } from '@/components/Footer';
import { SiteHeader } from '@/components/SiteHeader';
import { Locale } from '@/lib/i18n';
import { buildMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return buildMetadata({
    title: 'Bulk Fabric Exporter from India | Vaibhav Silks',
    description:
      'Bulk woven fabric supply for textile importers, wholesalers and garment manufacturers. Full-container (20ft/40ft) export enquiries welcome.',
    locale: locale as Locale,
    path: '/export',
  });
}

export default async function ExportPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const loc = locale as Locale;

  return (
    <div className="min-h-screen bg-white">
      <SiteHeader locale={loc} />

      <main className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0072BC]">
              20ft &amp; 40ft Container Supply
            </span>
            <h1 className="mt-3 text-4xl font-bold tracking-[-0.02em] text-[#0F172A] sm:text-5xl">
              Bulk Fabric Exporter from India
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#475569]">
              Vaibhav Silks manufactures and exports woven fabrics from Surat, India. Our range
              includes Chiffon, Crepe, Satin, Georgette, Voile, Metallic Jacquard, Self Jacquard,
              Viscose, Nylon, Dobby &amp; Chanderi, Slub, Microfiber and Uniform fabrics.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#475569]">
              International orders are primarily handled in full-container quantities (20-foot or
              40-foot containers). Please share fabric specifications, colours, quantity and
              destination port so that we can discuss availability, packing, lead time and
              commercial terms.
            </p>
            <div className="mt-7">
              <Link
                href={`/${locale}/request-a-quote`}
                className="inline-flex rounded-lg bg-[#0072BC] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#005B96]"
              >
                Request Export Quotation
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC]">
              <Image
                src="/images/hero-inset.jpg"
                alt="Export-grade woven fabric rolls at Vaibhav Silks"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-4">
          {[
            { num: '01', title: 'Specification Intake', body: 'Share fabric quality, GSM, usable width, colour requirements, volume, and destination port.' },
            { num: '02', title: 'Swatch & Quality Review', body: 'Align on reference samples, construction, and finish prior to bulk order confirmation.' },
            { num: '03', title: 'Surat Inspection & Packing', body: 'In-house fabric inspection, cutting, and export-grade roll or bale packing in Surat.' },
            { num: '04', title: 'Container Dispatch', body: '20ft / 40ft container loading with commercial invoice and export packing documentation.' },
          ].map((step) => (
            <div key={step.num} className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6">
              <span className="tabular-nums text-xs font-bold tracking-wider text-[#0072BC]">
                STEP {step.num}
              </span>
              <h2 className="mt-2 text-lg font-semibold text-[#0F172A]">{step.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">{step.body}</p>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
