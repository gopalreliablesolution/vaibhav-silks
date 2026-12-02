'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { FABRIC_CATEGORIES, FINISHED_PRODUCTS } from '@/data/catalogue';
import { LOCALE_LABELS, Locale, SUPPORTED_LOCALES, UI_STRINGS } from '@/lib/i18n';

export function SiteHeader({ locale }: { locale: Locale }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [megaMenu, setMegaMenu] = useState<'fabrics' | 'finished' | null>(null);
  const pathname = usePathname();
  const t = UI_STRINGS[locale].nav;

  const switchLocalePath = (target: Locale) => {
    const parts = pathname.split('/').filter(Boolean);
    if (parts.length > 0 && SUPPORTED_LOCALES.includes(parts[0] as Locale)) {
      parts[0] = target;
      return `/${parts.join('/')}`;
    }
    return `/${target}`;
  };

  return (
    <header
      className="sticky top-0 z-40 border-b border-[#E2E8F0] bg-white/95 backdrop-blur-sm"
      onMouseLeave={() => setMegaMenu(null)}
    >
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href={`/${locale}`} aria-label="Vaibhav Silks" className="shrink-0">
          <Image
            src="/images/vaibhav-logo.svg"
            alt="Vaibhav Silks"
            width={110}
            height={44}
            priority
            className="h-10 w-auto"
          />
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          <Link
            href={`/${locale}`}
            className="whitespace-nowrap text-sm font-medium text-[#475569] hover:text-[#0072BC]"
          >
            {t.home}
          </Link>
          <Link
            href={`/${locale}/about-us`}
            className="whitespace-nowrap text-sm font-medium text-[#475569] hover:text-[#0072BC]"
          >
            {t.about}
          </Link>

          <div onMouseEnter={() => setMegaMenu('fabrics')}>
            <Link
              href={`/${locale}/fabrics`}
              className="whitespace-nowrap text-sm font-medium text-[#475569] hover:text-[#0072BC]"
            >
              {t.fabrics} ▾
            </Link>
          </div>

          <div onMouseEnter={() => setMegaMenu('finished')}>
            <Link
              href={`/${locale}/finished-textile-products`}
              className="whitespace-nowrap text-sm font-medium text-[#475569] hover:text-[#0072BC]"
            >
              {t.finished} ▾
            </Link>
          </div>

          <Link
            href={`/${locale}/applications`}
            className="whitespace-nowrap text-sm font-medium text-[#475569] hover:text-[#0072BC]"
          >
            {t.applications}
          </Link>
          <Link
            href={`/${locale}/export`}
            className="whitespace-nowrap text-sm font-medium text-[#475569] hover:text-[#0072BC]"
          >
            {t.export}
          </Link>
          <Link
            href={`/${locale}/contact-us`}
            className="whitespace-nowrap text-sm font-medium text-[#475569] hover:text-[#0072BC]"
          >
            {t.contact}
          </Link>
        </nav>

        <div className="flex shrink-0 items-center gap-2.5">
          <div
            className="hidden items-center gap-1 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-1 text-xs sm:flex"
            aria-label="Language selector"
          >
            {SUPPORTED_LOCALES.map((loc) => (
              <Link
                key={loc}
                href={switchLocalePath(loc)}
                title={LOCALE_LABELS[loc]}
                className={`rounded px-1.5 py-0.5 uppercase transition ${
                  loc === locale
                    ? 'bg-[#0B2A4A] font-semibold text-white'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                {loc}
              </Link>
            ))}
          </div>

          <Link
            href={`/${locale}/request-a-quote`}
            className="hidden shrink-0 whitespace-nowrap rounded-lg bg-[#0072BC] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#005B96] sm:inline-flex"
          >
            {t.getQuote}
          </Link>

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] text-[#0F172A] lg:hidden"
          >
            <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth={1.75}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Desktop Mega-Menu */}
      {megaMenu === 'fabrics' && (
        <div className="hidden border-t border-[#E2E8F0] bg-white shadow-lg lg:block">
          <div className="mx-auto max-w-[1280px] px-8 py-6">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0072BC]">
                13 Woven Fabric Categories
              </span>
              <Link
                href={`/${locale}/fabrics`}
                onClick={() => setMegaMenu(null)}
                className="text-xs font-semibold text-[#0F172A] hover:text-[#0072BC]"
              >
                View all categories →
              </Link>
            </div>
            <div className="grid grid-cols-4 gap-3">
              {FABRIC_CATEGORIES.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/${locale}/fabrics/${cat.slug}`}
                  onClick={() => setMegaMenu(null)}
                  className="rounded-lg border border-transparent px-3 py-2 text-sm font-medium text-[#0F172A] hover:border-[#E2E8F0] hover:bg-[#F8FAFC] hover:text-[#0072BC]"
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {megaMenu === 'finished' && (
        <div className="hidden border-t border-[#E2E8F0] bg-white shadow-lg lg:block">
          <div className="mx-auto max-w-[1280px] px-8 py-6">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0072BC]">
                7 Finished Textile Product Lines
              </span>
              <Link
                href={`/${locale}/finished-textile-products`}
                onClick={() => setMegaMenu(null)}
                className="text-xs font-semibold text-[#0F172A] hover:text-[#0072BC]"
              >
                View all finished products →
              </Link>
            </div>
            <div className="grid grid-cols-4 gap-3">
              {FINISHED_PRODUCTS.map((item) => (
                <Link
                  key={item.slug}
                  href={`/${locale}/finished-textile-products/${item.slug}`}
                  onClick={() => setMegaMenu(null)}
                  className="rounded-lg border border-transparent px-3 py-2 text-sm font-medium text-[#0F172A] hover:border-[#E2E8F0] hover:bg-[#F8FAFC] hover:text-[#0072BC]"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
          <div className="fixed inset-0 bg-black/50" onClick={() => setDrawerOpen(false)} />
          <aside className="fixed inset-y-0 end-0 flex w-72 max-w-[85vw] flex-col justify-between bg-white p-6 shadow-xl">
            <div>
              <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
                <Image
                  src="/images/vaibhav-logo.svg"
                  alt="Vaibhav Silks"
                  width={105}
                  height={42}
                  className="h-9 w-auto"
                />
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close menu"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2E8F0]"
                >
                  ✕
                </button>
              </div>

              <nav className="mt-5 flex flex-col gap-2 text-sm font-medium text-[#0F172A]">
                <Link href={`/${locale}`} onClick={() => setDrawerOpen(false)} className="py-2">
                  {t.home}
                </Link>
                <Link href={`/${locale}/about-us`} onClick={() => setDrawerOpen(false)} className="py-2">
                  {t.about}
                </Link>
                <Link href={`/${locale}/fabrics`} onClick={() => setDrawerOpen(false)} className="py-2">
                  {t.fabrics}
                </Link>
                <Link href={`/${locale}/finished-textile-products`} onClick={() => setDrawerOpen(false)} className="py-2">
                  {t.finished}
                </Link>
                <Link href={`/${locale}/applications`} onClick={() => setDrawerOpen(false)} className="py-2">
                  {t.applications}
                </Link>
                <Link href={`/${locale}/export`} onClick={() => setDrawerOpen(false)} className="py-2">
                  {t.export}
                </Link>
                <Link href={`/${locale}/contact-us`} onClick={() => setDrawerOpen(false)} className="py-2">
                  {t.contact}
                </Link>
              </nav>

              <div className="mt-4 flex gap-2 border-t border-[#E2E8F0] pt-4">
                {SUPPORTED_LOCALES.map((loc) => (
                  <Link
                    key={loc}
                    href={switchLocalePath(loc)}
                    onClick={() => setDrawerOpen(false)}
                    className={`rounded border px-2.5 py-1 text-xs uppercase ${
                      loc === locale
                        ? 'border-[#0B2A4A] bg-[#0B2A4A] text-white'
                        : 'border-[#E2E8F0] text-[#475569]'
                    }`}
                  >
                    {loc}
                  </Link>
                ))}
              </div>
            </div>

            <Link
              href={`/${locale}/request-a-quote`}
              onClick={() => setDrawerOpen(false)}
              className="w-full rounded-lg bg-[#0072BC] px-4 py-3 text-center text-sm font-semibold text-white"
            >
              {t.getQuote}
            </Link>
          </aside>
        </div>
      )}
    </header>
  );
}
