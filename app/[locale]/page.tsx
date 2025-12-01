import { type Locale, defaultLocale, getTranslations, isValidLocale } from "@/lib/i18n"
import { restaurantInfo } from "@/lib/menu-data"
import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { MenuSection } from "@/components/menu-section"
import { AboutSection } from "@/components/about-section"
import { ServicesSection } from "@/components/services-section"
import { ReviewsSection } from "@/components/reviews-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

type Props = {
  params: Promise<{ locale: string }>
}

function JsonLdSchema({ locale }: { locale: Locale }) {
  const t = getTranslations(locale)

  const schema = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: restaurantInfo.name,
    image: "https://chef-marcello.com/og-image.jpg",
    "@id": "https://chef-marcello.com",
    url: `https://chef-marcello.com/${locale}`,
    telephone: restaurantInfo.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Cercle Hippique",
      addressLocality: "Yaoundé",
      addressCountry: "CM",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 3.866667,
      longitude: 11.516667,
    },
    servesCuisine: "Italian",
    priceRange: "$$",
    acceptsReservations: "True",
    menu: `https://chef-marcello.com/${locale}#menu`,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "11:00",
        closes: "22:00",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.5",
      reviewCount: "2",
    },
    review: [
      {
        "@type": "Review",
        reviewRating: {
          "@type": "Rating",
          ratingValue: "4",
        },
        author: {
          "@type": "Person",
          name: "Şeref Yıldırım",
        },
        reviewBody:
          "Un endroit agréable, calme et propre. Cuisine italienne authentique. Prix plus élevés que la moyenne à Yaoundé.",
      },
      {
        "@type": "Review",
        reviewRating: {
          "@type": "Rating",
          ratingValue: "5",
        },
        author: {
          "@type": "Person",
          name: "Bayiha Samuel",
        },
        reviewBody: "Je recommande vivement ! Un cadre sublime et des plats délicieux avec un personnel professionnel.",
      },
    ],
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Terrace", value: true },
      { "@type": "LocationFeatureSpecification", name: "Takeaway", value: true },
      { "@type": "LocationFeatureSpecification", name: "Delivery", value: true },
      { "@type": "LocationFeatureSpecification", name: "Free Wi-Fi", value: true },
      { "@type": "LocationFeatureSpecification", name: "Bar", value: true },
      { "@type": "LocationFeatureSpecification", name: "Free Parking", value: true },
      { "@type": "LocationFeatureSpecification", name: "Wheelchair Accessible", value: true },
    ],
  }

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
}

export default async function RestaurantPage({ params }: Props) {
  const { locale: localeParam } = await params
  const locale = isValidLocale(localeParam) ? localeParam : defaultLocale
  const t = getTranslations(locale)

  return (
    <>
      <JsonLdSchema locale={locale} />
      <Navigation locale={locale} translations={t} />
      <main>
        <HeroSection locale={locale} translations={t} />
        <MenuSection locale={locale} translations={t} />
        <AboutSection translations={t} />
        <ServicesSection translations={t} />
        <ReviewsSection translations={t} />
        <ContactSection translations={t} />
      </main>
      <Footer translations={t} />
    </>
  )
}
