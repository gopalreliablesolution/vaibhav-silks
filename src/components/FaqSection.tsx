'use client';

import Image from 'next/image';
import { useState } from 'react';

const FAQS = [
  {
    q: 'What types of fabrics do you manufacture?',
    a: 'We specialize in polyester, viscose (rayon), nylon, and blended woven fabrics across 13 core categories including chiffon, crepe, satin, georgette, voile, jacquard, and uniform fabrics, alongside finished scarves, hijabs, stoles, and dupattas.',
  },
  {
    q: 'How are international export orders handled?',
    a: 'International orders are primarily handled in full-container quantities (20-foot or 40-foot containers). Share your required fabric quality, GSM, width, colours, and destination port to discuss availability and commercial terms.',
  },
  {
    q: 'Where are inspection and packing carried out?',
    a: 'Fabric inspection, cutting, and export-grade packing are carried out at our own facility in Surat, Gujarat, India, according to agreed buyer specifications.',
  },
  {
    q: 'How do I request a bulk quotation?',
    a: 'Submit your fabric specifications via our Request a Quote form, or connect directly with our export desk on WhatsApp (+91 8000123187) or email (sales@vaibhavsilks.com).',
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="flex min-h-dvh w-full flex-col justify-center bg-[#FAF8F5] py-14 lg:h-dvh lg:py-16"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Column: Heading + Subcopy */}
          <div className="lg:col-span-4">
            <span className="faq-left block text-xs font-semibold uppercase tracking-[0.18em] text-[#0072BC]">
              Frequently Asked
            </span>
            <h2 className="faq-left mt-3 text-3xl font-bold leading-[1.15] tracking-[-0.02em] text-[#0F172A] sm:text-5xl">
              Detailed FAQ to clarify everything you want
            </h2>
            <p className="faq-left mt-5 text-sm leading-relaxed text-[#475569] sm:text-base">
              Key details on our woven fabric qualities, in-house Surat inspection, and
              full-container export supply.
            </p>
          </div>

          {/* Center Column: 4 Overlapping Tilted Photo Cards */}
          <div className="relative mx-auto grid w-full max-w-[340px] grid-cols-2 items-center justify-center gap-2 py-4 lg:col-span-3">
            <div className="faq-photo relative z-10 h-44 w-full -rotate-6 overflow-hidden rounded-2xl border-4 border-white shadow-lg sm:h-48">
              <Image
                src="/images/faq-1.jpg"
                alt="Vaibhav Silks woven fabric swatches"
                fill
                sizes="180px"
                className="object-cover"
              />
            </div>
            <div className="faq-photo relative z-20 mt-6 h-44 w-full rotate-3 overflow-hidden rounded-2xl border-4 border-white shadow-xl sm:h-48">
              <Image
                src="/images/faq-2.jpg"
                alt="Vaibhav Silks textile export rolls"
                fill
                sizes="180px"
                className="object-cover"
              />
            </div>
            <div className="faq-photo relative z-20 -mt-4 h-44 w-full rotate-3 overflow-hidden rounded-2xl border-4 border-white shadow-lg sm:h-48">
              <Image
                src="/images/faq-3.jpg"
                alt="Vaibhav Silks dyed fabric qualities"
                fill
                sizes="180px"
                className="object-cover"
              />
            </div>
            <div className="faq-photo relative z-30 -ml-3 mt-2 h-44 w-full -rotate-3 overflow-hidden rounded-2xl border-4 border-white shadow-xl sm:h-48">
              <Image
                src="/images/faq-4.jpg"
                alt="Vaibhav Silks finished textiles"
                fill
                sizes="180px"
                className="object-cover"
              />
            </div>
          </div>

          {/* Right Column: Interactive Accordion Cards */}
          <div className="space-y-3.5 lg:col-span-5">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.q}
                  className="faq-item overflow-hidden rounded-xl border border-[#E2E8F0] bg-white shadow-sm transition-colors hover:border-[#0072BC]/40"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="text-sm font-semibold text-[#0F172A] sm:text-base">
                      {item.q}
                    </span>
                    <span
                      className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-bold transition-colors ${
                        isOpen
                          ? 'bg-[#0072BC] text-white'
                          : 'bg-[#F8FAFC] text-[#0F172A]'
                      }`}
                    >
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#F1F5F9] px-5 py-3.5 text-sm leading-relaxed text-[#475569]">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
