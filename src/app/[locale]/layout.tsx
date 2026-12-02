import { notFound } from 'next/navigation';
import { CookieConsentBanner } from '@/components/CookieConsentBanner';
import { WhatsAppFloating } from '@/components/WhatsAppFloating';
import { Locale, SUPPORTED_LOCALES, isRtlLocale, isValidLocale } from '@/lib/i18n';

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const rtl = isRtlLocale(locale as Locale);

  return (
    <div dir={rtl ? 'rtl' : 'ltr'}>
      {children}
      <WhatsAppFloating locale={locale as Locale} />
      <CookieConsentBanner />
    </div>
  );
}
