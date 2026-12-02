'use client';

import Link from 'next/link';
import { COMPANY_INFO } from '@/data/catalogue';
import { Locale, UI_STRINGS, isRtlLocale } from '@/lib/i18n';

export function WhatsAppFloating({ locale }: { locale: Locale }) {
  const rtl = isRtlLocale(locale);
  const t = UI_STRINGS[locale];
  const whatsappHref = `https://wa.me/${COMPANY_INFO.whatsappDigits}?text=${encodeURIComponent(
    'Hello Vaibhav Silks, I would like to enquire about bulk woven fabrics.'
  )}`;

  return (
    <>
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className={`fixed bottom-6 z-40 hidden items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-lg transition hover:scale-105 md:flex ${
          rtl ? 'left-6' : 'right-6'
        }`}
      >
        <span>{t.cta.whatsapp}</span>
      </a>

      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-[#E2E8F0] bg-white md:hidden">
        <Link
          href={`/${locale}/request-a-quote`}
          className="flex items-center justify-center bg-[#0072BC] py-3 text-sm font-semibold text-white"
        >
          {t.nav.getQuote}
        </Link>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center bg-[#25D366] py-3 text-sm font-semibold text-white"
        >
          {t.cta.whatsapp}
        </a>
      </div>
    </>
  );
}
