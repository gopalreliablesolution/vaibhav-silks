import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Footer } from '@/components/Footer';
import { SiteHeader } from '@/components/SiteHeader';
import { COMPANY_INFO, findQualityBySlugs } from '@/data/catalogue';
import { Locale } from '@/lib/i18n';
import { buildBreadcrumbJsonLd, buildMetadata, buildProductJsonLd } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; category: string; product: string }>;
}) {
  const { locale, category, product } = await params;
  const found = findQualityBySlugs(category, product);
  if (!found) return {};
  return buildMetadata({
    title: `${found.qualityName} Fabric Manufacturer | Vaibhav Silks`,
    description: `${found.qualityName} (${found.category.name}) for wholesale textile buyers and garment manufacturers. Bulk supply from Vaibhav Silks, Surat, India.`,
    locale: locale as Locale,
    path: `/fabrics/${category}/${product}`,
  });
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ locale: string; category: string; product: string }>;
}) {
  const { locale, category: catSlug, product: prodSlug } = await params;
  const loc = locale as Locale;
  const found = findQualityBySlugs(catSlug, prodSlug);
  if (!found) notFound();

  const { category, qualityName } = found;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.vaibhavsilks.com';
  const productUrl = `${siteUrl}/${locale}/fabrics/${catSlug}/${prodSlug}`;
  const description = `Vaibhav Silks offers ${qualityName} (${category.name}) for wholesale textile buyers, importers, and garment manufacturers. Share your required specifications (GSM, usable width, colours, quantity, and destination port) for a formal quotation.`;

  const whatsappHref = `https://wa.me/${COMPANY_INFO.whatsappDigits}?text=${encodeURIComponent(
    `Hello Vaibhav Silks, I would like to enquire about ${qualityName} (${productUrl}).`
  )}`;

  const productJsonLd = buildProductJsonLd({ name: qualityName, description, url: productUrl });
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', url: `${siteUrl}/${locale}` },
    { name: 'Fabrics', url: `${siteUrl}/${locale}/fabrics` },
    { name: category.name, url: `${siteUrl}/${locale}/fabrics/${category.slug}` },
    { name: qualityName, url: productUrl },
  ]);

  const specRows = [
    { label: 'Category', value: category.name },
    { label: 'Composition / Weave', value: 'Confirmed per buyer specification & product master' },
    { label: 'GSM & Usable Width', value: 'Supplied according to target specification' },
    { label: 'Finish & Colours', value: 'Solid-dyed, digitally printed, or custom shade matching' },
    { label: 'Inspection & Packing', value: 'In-house inspection, cutting & export packing in Surat' },
    { label: 'Order Volume', value: 'Wholesale & full-container (20ft / 40ft) export supply' },
  ];

  return (
    <div className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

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
          /{' '}
          <Link href={`/${locale}/fabrics/${category.slug}`} className="hover:text-[#0072BC]">
            {category.name}
          </Link>{' '}
          / <span className="font-medium text-[#0F172A]">{qualityName}</span>
        </nav>

        <div className="mt-8 grid items-start gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC]">
              <Image
                src={category.image}
                alt={`${qualityName} fabric`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
            <div className="grid grid-cols-3 gap-3">
              {['/images/hero-fabric-rolls.jpg', '/images/quality-banner.jpg', category.image].map(
                (src, i) => (
                  <div
                    key={i}
                    className="relative aspect-square overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#F8FAFC]"
                  >
                    <Image src={src} alt={`${qualityName} view ${i + 1}`} fill sizes="140px" className="object-cover" />
                  </div>
                )
              )}
            </div>
          </div>

          <div className="lg:col-span-7">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0072BC]">
              {category.name}
            </span>
            <h1 className="mt-2 text-4xl font-bold tracking-[-0.02em] text-[#0F172A]">
              {qualityName}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#475569]">{description}</p>

            <div className="mt-6 overflow-hidden rounded-xl border border-[#E2E8F0]">
              <table className="w-full text-sm">
                <tbody>
                  {specRows.map((row) => (
                    <tr key={row.label} className="border-b border-[#E2E8F0] last:border-b-0">
                      <th className="w-1/3 bg-[#F8FAFC] px-4 py-3 text-start font-semibold text-[#0F172A]">
                        {row.label}
                      </th>
                      <td className="px-4 py-3 text-[#475569]">
                        <bdi>{row.value}</bdi>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={`/${locale}/request-a-quote?product=${encodeURIComponent(qualityName)}`}
                className="rounded-lg bg-[#0072BC] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#005B96]"
              >
                Send Enquiry
              </Link>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-[#25D366] px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90"
              >
                WhatsApp Enquiry
              </a>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
