import Link from 'next/link';
import { Footer } from '@/components/Footer';
import { SiteHeader } from '@/components/SiteHeader';
import { Locale } from '@/lib/i18n';

export default async function CataloguePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return (
    <div className="min-h-screen bg-white">
      <SiteHeader locale={locale as Locale} />
      <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <h1 className="text-4xl font-bold text-[#0F172A]">Product Catalogue</h1>
        <p className="mt-4 text-base text-[#475569]">
          Request our latest woven fabric and finished textile specification sheet for bulk
          importers and garment manufacturers.
        </p>
        <div className="mt-8">
          <Link
            href={`/${locale}/request-a-quote`}
            className="inline-flex rounded-lg bg-[#0072BC] px-6 py-3 text-sm font-semibold text-white"
          >
            Request Catalogue &amp; Specifications
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
