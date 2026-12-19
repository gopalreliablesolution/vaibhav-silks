import { NextResponse } from 'next/server';
import {
  APPLICATIONS_LIST,
  FABRIC_CATEGORIES,
  FINISHED_PRODUCTS,
  REGIONAL_MARKETS,
  toSlug,
} from '@/data/catalogue';
import { SUPPORTED_LOCALES } from '@/lib/i18n';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.vaibhavsilks.com';

const STATIC_PATHS = [
  '',
  '/about-us',
  '/fabrics',
  '/finished-textile-products',
  '/applications',
  '/export',
  '/request-a-quote',
  '/contact-us',
  '/catalogue',
  '/privacy-policy',
  '/terms',
];

export function GET() {
  const urls: string[] = [];

  for (const p of STATIC_PATHS) {
    for (const loc of SUPPORTED_LOCALES) {
      urls.push(`<url><loc>${SITE_URL}/${loc}${p}</loc></url>`);
    }
  }

  for (const cat of FABRIC_CATEGORIES) {
    for (const loc of SUPPORTED_LOCALES) {
      urls.push(`<url><loc>${SITE_URL}/${loc}/fabrics/${cat.slug}</loc></url>`);
      for (const q of cat.qualities) {
        urls.push(`<url><loc>${SITE_URL}/${loc}/fabrics/${cat.slug}/${toSlug(q)}</loc></url>`);
      }
    }
  }

  for (const fin of FINISHED_PRODUCTS) {
    for (const loc of SUPPORTED_LOCALES) {
      urls.push(`<url><loc>${SITE_URL}/${loc}/finished-textile-products/${fin.slug}</loc></url>`);
    }
  }

  for (const app of [...APPLICATIONS_LIST, ...REGIONAL_MARKETS]) {
    for (const loc of SUPPORTED_LOCALES) {
      urls.push(`<url><loc>${SITE_URL}/${loc}/applications/${app.slug}</loc></url>`);
    }
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>`;

  return new NextResponse(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
