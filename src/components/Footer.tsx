'use client';

import Image from 'next/image';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="relative w-full overflow-hidden bg-[#0B2A4A] pt-14 pb-8 sm:pt-20">
      <Image
        src="/images/footer-bg.jpg"
        alt="Vaibhav Silks woven fabric background"
        fill
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-black/35" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-white p-8 shadow-xl sm:p-12 lg:p-14">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Left Column: Logo + Statement + B2B CTA */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <Link href="/" aria-label="Vaibhav Silks" className="inline-block">
                  <Image
                    src="/images/vaibhav-logo.svg"
                    alt="Vaibhav Silks"
                    width={130}
                    height={52}
                    className="h-12 w-auto"
                  />
                </Link>
                <h2 className="mt-7 max-w-sm text-2xl font-semibold leading-[1.25] tracking-[-0.02em] text-[#0F172A] sm:text-3xl">
                  Trusted woven fabric manufacturer &amp; exporter since 1990.
                </h2>
              </div>

              <div className="mt-8">
                <Link
                  href="#quote"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0072BC] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#005B96]"
                >
                  <span>Request a Bulk Quote</span>
                  <span aria-hidden="true">→</span>
                </Link>
                <p className="mt-2.5 text-xs text-[#64748B]">
                  Full-container (20ft / 40ft) export &amp; wholesale supply from Surat, India.
                </p>
              </div>
            </div>

            {/* Right Column: Links, Visit Us, Contact, Pills */}
            <div className="flex flex-col justify-between gap-10 lg:col-span-7">
              <div className="grid gap-8 sm:grid-cols-2">
                <div>
                  <h3 className="text-sm font-semibold text-[#0F172A]">Catalogue &amp; Company</h3>
                  <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-[#475569]">
                    <Link href="/" className="hover:text-[#0072BC]">
                      Home
                    </Link>
                    <Link href="#about" className="hover:text-[#0072BC]">
                      About Us
                    </Link>
                    <Link href="#fabrics" className="hover:text-[#0072BC]">
                      Fabrics
                    </Link>
                    <Link href="#finished" className="hover:text-[#0072BC]">
                      Finished Products
                    </Link>
                    <Link href="#export" className="hover:text-[#0072BC]">
                      Export
                    </Link>
                    <Link href="#contact" className="hover:text-[#0072BC]">
                      Contact Us
                    </Link>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-[#0F172A]">Resources</h3>
                  <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-[#475569]">
                    <Link href="#quote" className="hover:text-[#0072BC]">
                      Request a Quote
                    </Link>
                    <Link href="#applications" className="hover:text-[#0072BC]">
                      Applications
                    </Link>
                    <Link href="#catalogue" className="hover:text-[#0072BC]">
                      Catalogue
                    </Link>
                    <Link href="#privacy" className="hover:text-[#0072BC]">
                      Privacy Policy
                    </Link>
                    <Link href="#terms" className="hover:text-[#0072BC]">
                      Terms
                    </Link>
                  </div>
                </div>
              </div>

              <div className="grid gap-8 border-t border-[#E2E8F0] pt-8 sm:grid-cols-2">
                <div>
                  <h3 className="text-sm font-semibold text-[#0F172A]">Visit us</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                    580–581, Upper Ground Floor, Jash Textile Market, Ring Road, Surat – 395002,
                    Gujarat, India
                  </p>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-[#0F172A]">Contact</h3>
                  <div className="mt-3 space-y-1.5 text-sm text-[#475569]">
                    <p>
                      <a href="mailto:sales@vaibhavsilks.com" className="hover:text-[#0072BC]">
                        sales@vaibhavsilks.com
                      </a>
                    </p>
                    <p className="tabular-nums">
                      <a href="tel:+918000123187" className="hover:text-[#0072BC]">
                        +91 8000123187
                      </a>
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <a
                  href="https://wa.me/918000123187"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-[#CBD5E1] px-4 py-1.5 text-xs font-medium text-[#0F172A] transition hover:border-[#0072BC] hover:text-[#0072BC]"
                >
                  WhatsApp
                </a>
                <a
                  href="mailto:sales@vaibhavsilks.com"
                  className="rounded-full border border-[#CBD5E1] px-4 py-1.5 text-xs font-medium text-[#0F172A] transition hover:border-[#0072BC] hover:text-[#0072BC]"
                >
                  Email Sales
                </a>
                <a
                  href="tel:+918000123187"
                  className="rounded-full border border-[#CBD5E1] px-4 py-1.5 text-xs font-medium text-[#0F172A] transition hover:border-[#0072BC] hover:text-[#0072BC]"
                >
                  Call Surat Office
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Scroll-to-Top */}
        <div className="mt-7 flex items-center justify-between text-xs text-white/90">
          <div className="flex-1 text-center">
            Copyright © {new Date().getFullYear()} Vaibhav Silks. All rights reserved.
          </div>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#E8821E] text-white transition hover:bg-[#d17115]"
          >
            <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
            </svg>
          </button>
        </div>
      </div>
    </footer>
  );
}
