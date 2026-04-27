/**
 * app/[locale]/layout.tsx — v7.32
 * AUDIT FIX: Added hreflang alternates via Next.js Metadata API alternates.languages.
 */
import { unstable_setRequestLocale } from 'next-intl/server';
import { Cormorant_Garamond, Syne, JetBrains_Mono } from 'next/font/google';

const cormorant = Cormorant_Garamond({ subsets: ['latin'], weight: ['300','400','600','700'], style: ['normal','italic'], variable: '--font-cormorant', display: 'swap' });
const syne      = Syne({ subsets: ['latin'], weight: ['400','500','600','700'], variable: '--font-syne', display: 'swap' });
const jetbrains = JetBrains_Mono({ subsets: ['latin'], weight: ['300','400'], variable: '--font-jetbrains', display: 'swap' });

import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations } from 'next-intl/server';
import { locales, isValidLocale, type Locale } from '@/lib/i18n';
import { CookieProvider } from '@/contexts/CookieContext';
import { ToastProvider } from '@/components/ui/Toast';
import Navigation from '@/components/Navigation';
import { getMarketApiResponse } from '@/services/marketService';
import type { MarketApiResponse } from '@/types';
import LegalBanner from '@/components/LegalBanner';
import PriceTicker from '@/components/PriceTicker';
import CookieConsent from '@/components/CookieConsent';
import Footer from '@/components/Footer';
import '../globals.css';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const { locale } = params;
  if (!isValidLocale(locale)) return {};
  const t = await getTranslations({ locale, namespace: 'meta' });
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'https://aurexon.at';
  return {
    title: { default: t('title'), template: `%s | Aurexon GmbH` },
    description: t('description'),
    metadataBase: new URL(baseUrl),
    icons: { icon: '/favicon.ico', shortcut: '/favicon.ico' },
    openGraph: {
      title: t('title'), description: t('description'),
      type: 'website', locale: locale === 'de' ? 'de_AT' : locale,
      siteName: 'Aurexon GmbH',
      images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'Aurexon GmbH' }],
    },
    // AUDIT FIX: hreflang cross-references emitted as <link rel="alternate"> in <head>.
    alternates: {
      canonical: `${baseUrl}/${locale}`,
      languages: {
        'de': `${baseUrl}/de`,
        'en': `${baseUrl}/en`,
        'es': `${baseUrl}/es`,
        'x-default': `${baseUrl}/de`,
      },
    },
  };
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: { locale: string } }) {
  const { locale } = params;
  unstable_setRequestLocale(locale);
  if (!isValidLocale(locale)) notFound();
  const messages = await getMessages();
  const marketData: MarketApiResponse | undefined = await getMarketApiResponse().catch(() => undefined);
  return (
    <html lang={locale === 'de' ? 'de-AT' : locale} className={`scroll-smooth ${cormorant.variable} ${syne.variable} ${jetbrains.variable}`} suppressHydrationWarning>
      <body className="bg-ink text-text-primary" suppressHydrationWarning>
        <NextIntlClientProvider messages={messages} locale={locale}>
          <CookieProvider><ToastProvider>
            <a href="#main-content" className="skip-link">{locale === 'de' ? 'Zum Hauptinhalt springen' : locale === 'es' ? 'Saltar al contenido' : 'Skip to main content'}</a>
            <LegalBanner />
            <Navigation locale={locale as Locale} />
            <PriceTicker fallbackData={marketData} />
            <main id="main-content" className="pt-[138px]" tabIndex={-1}>{children}</main>
            <Footer locale={locale as Locale} />
            <CookieConsent />
          </ToastProvider></CookieProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
