import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Footer } from '@/components/Footer';
import { SiteHeader } from '@/components/SiteHeader';
import { COMPANY_INFO, FINISHED_PRODUCTS } from '@/data/catalogue';
import { Locale } from '@/lib/i18n';
import { buildBreadcrumbJsonLd, buildMetadata, buildProductJsonLd } from '@/lib/seo';

export function generateStaticParams() {
  return FINISHED_PRODUCTS.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const item = FINISHED_PRODUCTS.find((f) => f.slug === slug);
  if (!item) return {};
  return buildMetadata({
    title: `${item.name} Wholesale Supplier & Exporter | Vaibhav Silks`,
    description: item.intro,
    locale: locale as Locale,
    path: `/finished-textile-products/${slug}`,
  });
}

export default async function FinishedProductDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const loc = locale as Locale;
  const item = FINISHED_PRODUCTS.find((f) => f.slug === slug);
  if (!item) notFound();

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.vaibhavsilks.com';
  const pageUrl = `${siteUrl}/${locale}/finished-textile-products/${slug}`;
  const whatsappHref = `https://wa.me/${COMPANY_INFO.whatsappDigits}?text=${encodeURIComponent(
    `Hello Vaibhav Silks, I would like to enquire about bulk ${item.name} (${pageUrl}).`
  )}`;

  const productJsonLd = buildProductJsonLd({ name: item.name, description: item.intro, url: pageUrl });
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', url: `${siteUrl}/${locale}` },
    { name: 'Finished Products', url: `${siteUrl}/${locale}/finished-textile-products` },
    { name: item.name, url: pageUrl },
  ]);

  const specRows = [
    { label: 'Products Included', value: item.products },
    { label: 'Fabric Options', value: item.fabrics },
    { label: 'Dimensions', value: item.dimensions },
    { label: 'Finishing', value: item.finishing },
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
          <Link href={`/${locale}/finished-textile-products`} className="hover:text-[#0072BC]">
            Finished Textile Products
          </Link>{' '}
          / <span className="font-medium text-[#0F172A]">{item.name}</span>
        </nav>

        <div className="mt-8 grid items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC]">
              <Image
                src="/images/faq-4.jpg"
                alt={item.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0072BC]">
              Finished Textile Line
            </span>
            <h1 className="mt-2 text-4xl font-bold tracking-[-0.02em] text-[#0F172A]">
              {item.name}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#475569]">{item.intro}</p>

            <div className="mt-6 overflow-hidden rounded-xl border border-[#E2E8F0]">
              <table className="w-full text-sm">
                <tbody>
                  {specRows.map((row) => (
                    <tr key={row.label} className="border-b border-[#E2E8F0] last:border-b-0">
                      <th className="w-1/3 bg-[#F8FAFC] px-4 py-3 text-start font-semibold text-[#0F172A]">
                        {row.label}
                      </th>
                      <td className="px-4 py-3 text-[#475569]">{row.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={`/${locale}/request-a-quote?product=${encodeURIComponent(item.name)}`}
                className="rounded-lg bg-[#0072BC] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#005B96]"
              >
                Send Bulk Enquiry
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
