'use client';

import { useRouter } from 'next/navigation';
import { FormEvent, useState } from 'react';
import { APPLICATIONS_LIST, COMPANY_INFO } from '@/data/catalogue';
import { Locale } from '@/lib/i18n';

const inputClass =
  'mt-1.5 w-full rounded-lg border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#0072BC] focus:outline-none focus:ring-2 focus:ring-[#0072BC]/20';

export function B2BEnquiryForm({
  locale,
  defaultProduct = '',
}: {
  locale: Locale;
  defaultProduct?: string;
}) {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [file, setFile] = useState<File | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    const formData = new FormData(e.currentTarget);
    formData.set('language', locale);
    if (file) formData.set('attachment', file);

    const apiUrl = process.env.NEXT_PUBLIC_API_URL;
    if (!apiUrl) {
      const ref = `VS-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`;
      router.push(`/${locale}/request-a-quote/thank-you?ref=${encodeURIComponent(ref)}`);
      return;
    }

    try {
      const res = await fetch(`${apiUrl}/enquiries`, {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Please check all required fields and try again.');
        setSubmitting(false);
        return;
      }
      router.push(
        `/${locale}/request-a-quote/thank-you?ref=${encodeURIComponent(data.referenceNumber)}`
      );
    } catch {
      setError(`Unable to reach server. Please email ${COMPANY_INFO.emailSales} or use WhatsApp.`);
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-8 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8"
    >
      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Honeypot */}
      <input type="text" name="honeypot" className="hidden" tabIndex={-1} autoComplete="off" />

      <div>
        <h2 className="text-lg font-semibold text-[#0F172A]">1. Company &amp; Contact Details</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-[#0F172A]">Company Name *</label>
            <input name="companyName" required className={inputClass} />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#0F172A]">Contact Person *</label>
            <input name="contactPerson" required className={inputClass} />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#0F172A]">Country *</label>
            <input
              name="country"
              required
              placeholder="e.g. Morocco, UAE, Nigeria, India"
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#0F172A]">Email Address *</label>
            <input name="email" type="email" required className={inputClass} />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#0F172A]">
              Contact Number / WhatsApp Number
            </label>
            <input
              name="phoneWhatsapp"
              placeholder="+212 ... / +971 ..."
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#0F172A]">Business Type</label>
            <select name="businessType" className={inputClass}>
              <option value="Importer">Importer</option>
              <option value="Wholesaler">Wholesaler</option>
              <option value="Distributor">Distributor</option>
              <option value="Garment Manufacturer">Garment Manufacturer</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-lg font-semibold text-[#0F172A]">2. Fabric &amp; Export Requirements</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-[#0F172A]">
              Required Fabric Quality *
            </label>
            <input
              name="requiredFabricQuality"
              required
              defaultValue={defaultProduct}
              placeholder="e.g. Japanese Satin Crepe / 60 Gram Chiffon"
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#0F172A]">Required Quantity *</label>
            <input
              name="requiredQuantity"
              required
              placeholder="e.g. 20ft container / 40ft container / meters"
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#0F172A]">Fabric GSM</label>
            <input name="gsm" placeholder="e.g. 60 GSM" className={inputClass} />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#0F172A]">Fabric Width</label>
            <input name="width" placeholder='e.g. 44" / 58"' className={inputClass} />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#0F172A]">
              Colour / Design Requirements
            </label>
            <input
              name="colourDesign"
              placeholder="Solid dyed, digital print, shade card..."
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#0F172A]">
              Intended Fabric Application
            </label>
            <select name="application" className={inputClass}>
              <option value="">Select application (optional)</option>
              {APPLICATIONS_LIST.map((app) => (
                <option key={app.slug} value={app.name}>
                  {app.name}
                </option>
              ))}
              <option value="Other">Other</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-[#0F172A]">
              Destination Port (for export enquiries)
            </label>
            <input
              name="destinationPort"
              placeholder="e.g. Casablanca, Jebel Ali, Dakar, Mombasa"
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#0F172A]">
              Reference Image / Sample / Spec Sheet
            </label>
            <input
              type="file"
              accept=".pdf,.jpg,.jpeg,.png,.webp,.doc,.docx,.xls,.xlsx"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="mt-2 block w-full text-xs text-[#475569]"
            />
          </div>
        </div>

        <div className="mt-4">
          <label className="block text-sm font-medium text-[#0F172A]">
            Additional Requirements
          </label>
          <textarea name="additionalRequirements" rows={4} className={inputClass} />
        </div>
      </div>

      <div className="flex flex-col gap-4 border-t border-[#E2E8F0] pt-6 sm:flex-row sm:items-center sm:justify-between">
        <label className="flex items-start gap-2.5 text-xs text-[#475569]">
          <input type="checkbox" required className="mt-0.5 rounded border-[#CBD5E1]" />
          <span>
            I agree that Vaibhav Silks may use these details to respond to this B2B quotation
            enquiry.
          </span>
        </label>

        <button
          type="submit"
          disabled={submitting}
          className="shrink-0 rounded-lg bg-[#0072BC] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#005B96] disabled:opacity-60"
        >
          {submitting ? 'Submitting...' : 'Submit B2B Enquiry'}
        </button>
      </div>
    </form>
  );
}
