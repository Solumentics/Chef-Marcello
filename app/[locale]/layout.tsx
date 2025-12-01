import type React from "react"
import type { Metadata, Viewport } from "next"
import { Playfair_Display, Lato } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { type Locale, defaultLocale, getTranslations, isValidLocale } from "@/lib/i18n"

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
})

const lato = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-lato",
  display: "swap",
})

type Props = {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: localeParam } = await params
  const locale = isValidLocale(localeParam) ? localeParam : defaultLocale
  const t = getTranslations(locale)

  const localeMap: Record<Locale, string> = {
    fr: "fr_FR",
    en: "en_US",
    it: "it_IT",
  }

  return {
    title: t.meta.title,
    description: t.meta.description,
    keywords: [
      "restaurant italien",
      "Yaoundé",
      "Cameroun",
      "pizza",
      "pâtes",
      "Chef Marcello",
      "cuisine italienne",
      "Cercle Hippique",
    ],
    authors: [{ name: "Chef Marcello" }],
    creator: "Restaurant Italien – Chef Marcello",
    publisher: "Restaurant Italien – Chef Marcello",
    robots: "index, follow",
    openGraph: {
      type: "website",
      locale: localeMap[locale],
      alternateLocale: Object.values(localeMap).filter((l) => l !== localeMap[locale]),
      url: `https://chef-marcello.com/${locale}`,
      siteName: "Restaurant Italien – Chef Marcello",
      title: t.meta.title,
      description: t.meta.description,
      images: [
        {
          url: "/og-image.jpg",
          width: 1200,
          height: 630,
          alt: "Restaurant Italien – Chef Marcello",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t.meta.title,
      description: t.meta.description,
    },
    alternates: {
      canonical: `https://chef-marcello.com/${locale}`,
      languages: {
        fr: "https://chef-marcello.com/fr",
        en: "https://chef-marcello.com/en",
        it: "https://chef-marcello.com/it",
      },
    },
  }
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#C24A3E",
}

export async function generateStaticParams() {
  return [{ locale: "fr" }, { locale: "en" }, { locale: "it" }]
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale: localeParam } = await params
  const locale = isValidLocale(localeParam) ? localeParam : defaultLocale

  return (
    <html lang={locale} className="scroll-smooth">
      <head>
        <link rel="canonical" href={`https://chef-marcello.com/${locale}`} />
        <link rel="alternate" hrefLang="fr" href="https://chef-marcello.com/fr" />
        <link rel="alternate" hrefLang="en" href="https://chef-marcello.com/en" />
        <link rel="alternate" hrefLang="it" href="https://chef-marcello.com/it" />
        <link rel="alternate" hrefLang="x-default" href="https://chef-marcello.com/fr" />
      </head>
      <body className={`${playfair.variable} ${lato.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
