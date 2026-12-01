'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '#about', label: 'About Us' },
  { href: '#fabrics', label: 'Fabrics' },
  { href: '#finished', label: 'Finished Products' },
  { href: '#export', label: 'Export' },
  { href: '#contact', label: 'Contact Us' },
];

export function HeroHeader() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      <div className="relative z-20 mx-auto w-full max-w-[1200px] px-4 pt-5 sm:px-6 lg:px-8">
        <header className="flex items-center justify-between gap-4 rounded-xl bg-white px-5 py-2.5">
          <Link href="/" aria-label="Vaibhav Silks" className="shrink-0">
            <Image
              src="/images/vaibhav-logo.svg"
              alt="Vaibhav Silks"
              width={115}
              height={46}
              priority
              className="h-10 w-auto sm:h-11"
            />
          </Link>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
            {NAV_LINKS.map((item, idx) => (
              <Link
                key={item.label}
                href={item.href}
                className={`whitespace-nowrap text-base font-medium transition-colors ${
                  idx === 0
                    ? 'text-[#0072BC]'
                    : 'text-[#334155] hover:text-[#0F172A]'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              href="#quote"
              className="hidden shrink-0 whitespace-nowrap rounded-lg bg-[#0072BC] px-5 py-2.5 text-base font-semibold text-white transition hover:bg-[#005B96] sm:inline-flex"
            >
              Get a quote
            </Link>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] text-[#0F172A] transition hover:bg-[#F8FAFC] lg:hidden"
            >
              <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth={1.75}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </header>
      </div>

      {/* Mobile Slidebar Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />
          <aside className="fixed inset-y-0 right-0 flex w-72 max-w-[85vw] flex-col justify-between bg-white p-6 shadow-xl">
            <div>
              <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
                <Image
                  src="/images/vaibhav-logo.svg"
                  alt="Vaibhav Silks"
                  width={120}
                  height={48}
                  className="h-10 w-auto"
                />
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2E8F0] text-[#0F172A]"
                >
                  <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth={1.75}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <nav className="mt-6 flex flex-col gap-3" aria-label="Mobile Primary">
                {NAV_LINKS.map((item, idx) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setDrawerOpen(false)}
                    className={`rounded-lg px-3 py-2 text-sm font-medium ${
                      idx === 0
                        ? 'bg-[#F8FAFC] text-[#0072BC]'
                        : 'text-[#0F172A] hover:bg-[#F8FAFC]'
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>

            <Link
              href="#quote"
              onClick={() => setDrawerOpen(false)}
              className="w-full rounded-lg bg-[#0072BC] px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#005B96]"
            >
              Get a quote
            </Link>
          </aside>
        </div>
      )}
    </>
  );
}
