import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Footer } from '@/components/Footer';
import { SiteHeader } from '@/components/SiteHeader';
import { FABRIC_CATEGORIES, findCategoryBySlug, toSlug } from '@/data/catalogue';
import { Locale } from '@/lib/i18n';
import { buildMetadata } from '@/lib/seo';

export function generateStaticParams() {
  return FABRIC_CATEGORIES.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; category: string }>;
}) {
  const { locale, category: slug } = await params;
  const cat = findCategoryBySlug(slug);
  if (!cat) return {};
  return buildMetadata({
    title: `${cat.name} Manufacturer & Exporter in India | Vaibhav Silks`,
    description: `Explore ${cat.name} from Vaibhav Silks, Surat. ${cat.qualities.join(', ')}. Wholesale and bulk export enquiries.`,
    locale: locale as Locale,
    path: `/fabrics/${cat.slug}`,
  });
}

export default async function FabricCategoryPage({
  params,
}: {
  params: Promise<{ locale: string; category: string }>;
}) {
  const { locale, category: slug } = await params;
  const loc = locale as Locale;
  const cat = findCategoryBySlug(slug);
  if (!cat) notFound();

  return (
    <div className="min-h-screen bg-white">
      <SiteHeader locale={loc} />

      <main className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <nav aria-label="Breadcrumb" className="text-xs text-[#64748B]">
          <Link href={`/${locale}`} className="hover:text-[#0072BC]">
            Home
          </Link>{' '}
          /{' '}
          <Link href={`/${locale}/fabrics`} className="hover:text-[#0072BC]">
            Fabrics
          </Link>{' '}
          / <span className="font-medium text-[#0F172A]">{cat.name}</span>
        </nav>

        <div className="mt-6 grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0072BC]">
              Category {cat.order} of 13
            </span>
            <h1 className="mt-2 text-4xl font-bold tracking-[-0.02em] text-[#0F172A]">
              {cat.slug === 'uniform-fabrics' ? 'Uniform Fabrics, Sarees & Dupattas' : cat.name}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#475569]">{cat.shortIntro}</p>
            {cat.regionalCopy && (
              <p className="mt-3 text-sm leading-relaxed text-[#64748B]">{cat.regionalCopy}</p>
            )}
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href={`/${locale}/request-a-quote?product=${encodeURIComponent(cat.name)}`}
                className="rounded-lg bg-[#0072BC] px-6 py-3 text-sm font-semibold text-white hover:bg-[#005B96]"
              >
                Send Bulk Enquiry
              </Link>
              {cat.slug === 'uniform-fabrics' && (
                <Link
                  href={`/${locale}/finished-textile-products/uniform-sarees`}
                  className="rounded-lg border border-[#E2E8F0] px-5 py-3 text-sm font-semibold text-[#0F172A] hover:bg-[#F8FAFC]"
                >
                  View Finished Uniform Sarees →
                </Link>
              )}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC]">
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-[#E2E8F0] pt-10">
          <h2 className="text-2xl font-bold text-[#0F172A]">
            Individual Qualities in {cat.name}
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {cat.qualities.map((quality) => {
              const pSlug = toSlug(quality);
              return (
                <div
                  key={quality}
                  className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-6 transition hover:border-[#0072BC] hover:shadow-sm"
                >
                  <div>
                    <h3 className="text-lg font-semibold text-[#0F172A]">{quality}</h3>
                    <p className="mt-2 text-xs text-[#64748B]">
                      Wholesale &amp; full-container (20ft/40ft) export supply from Surat, India.
                    </p>
                  </div>
                  <div className="mt-5 flex gap-3">
                    <Link
                      href={`/${locale}/fabrics/${cat.slug}/${pSlug}`}
                      className="rounded-lg border border-[#E2E8F0] px-3.5 py-2 text-xs font-semibold text-[#0F172A] hover:bg-[#F8FAFC]"
                    >
                      Specifications
                    </Link>
                    <Link
                      href={`/${locale}/request-a-quote?product=${encodeURIComponent(quality)}`}
                      className="rounded-lg bg-[#0072BC] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#005B96]"
                    >
                      Enquire
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
