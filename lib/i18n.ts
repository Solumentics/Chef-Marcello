import frTranslations from "@/locales/fr.json"
import enTranslations from "@/locales/en.json"
import itTranslations from "@/locales/it.json"

export const locales = ["fr", "en", "it"] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = "fr"

export type Translations = typeof frTranslations

const translations: Record<Locale, Translations> = {
  fr: frTranslations,
  en: enTranslations,
  it: itTranslations,
}

export function getTranslations(locale: Locale): Translations {
  return translations[locale] || translations[defaultLocale]
}

export function isValidLocale(locale: string): locale is Locale {
  return locales.includes(locale as Locale)
}
