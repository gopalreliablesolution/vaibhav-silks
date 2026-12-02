import { B2BEnquiryForm } from '@/components/B2BEnquiryForm';
import { Footer } from '@/components/Footer';
import { SiteHeader } from '@/components/SiteHeader';
import { COMPANY_INFO } from '@/data/catalogue';
import { Locale } from '@/lib/i18n';
import { buildMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return buildMetadata({
    title: 'Request a B2B Quote | Vaibhav Silks',
    description:
      'Submit your bulk woven fabric or finished textile requirements to Vaibhav Silks, Surat, India.',
    locale: locale as Locale,
    path: '/request-a-quote',
  });
}

export default async function RequestAQuotePage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ product?: string; quality?: string }>;
}) {
  const { locale } = await params;
  const { product, quality } = await searchParams;
  const loc = locale as Locale;

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <SiteHeader locale={loc} />

      <main className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0072BC]">
                B2B &amp; Export Desk
              </span>
              <h1 className="mt-2 text-3xl font-bold tracking-[-0.02em] text-[#0F172A] sm:text-4xl">
                Request a Bulk Quote
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                Share your fabric quality, GSM, usable width, and destination port. International
                orders are primarily handled in 20ft and 40ft container quantities.
              </p>
            </div>

            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-[#0F172A]">
                What Happens Next
              </h2>
              <ol className="mt-4 space-y-3 text-sm text-[#475569]">
                <li>
                  <strong className="text-[#0F172A]">1. Instant Confirmation:</strong> You receive
                  an automatic confirmation email from {COMPANY_INFO.emailInfo} with your
                  reference number.
                </li>
                <li>
                  <strong className="text-[#0F172A]">2. Export Team Review:</strong> Our Surat
                  sales team reviews your specifications and destination port.
                </li>
                <li>
                  <strong className="text-[#0F172A]">3. Tailored Quotation:</strong> We respond
                  with availability, packing, and commercial terms.
                </li>
              </ol>
            </div>

            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 text-xs text-[#475569]">
              <p className="font-semibold text-[#0F172A]">Direct Surat Contact</p>
              <p className="mt-2">{COMPANY_INFO.address}</p>
              <p className="mt-2 tabular-nums">WhatsApp / Tel: {COMPANY_INFO.mobile}</p>
              <p className="mt-1">Email: {COMPANY_INFO.emailSales}</p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <B2BEnquiryForm locale={loc} defaultProduct={product || quality || ''} />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
