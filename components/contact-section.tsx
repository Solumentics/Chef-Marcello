import type { Translations } from "@/lib/i18n"
import { restaurantInfo } from "@/lib/menu-data"
import { MapPin, Phone, Clock } from "./icons"

interface ContactSectionProps {
  translations: Translations
}

export function ContactSection({ translations: t }: ContactSectionProps) {
  return (
    <section id="contact" className="py-20 md:py-28 bg-[#2D2A26] relative">
      {/* Decorative Background */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="w-full h-full bg-repeat"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23ffffff' fillOpacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block font-sans text-[#C24A3E] text-sm tracking-widest uppercase mb-4">
            {t.contact.title}
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-white font-bold mb-4">
            {t.contact.contactUs}
          </h2>
          <div className="w-24 h-1 bg-[#4A7C59] mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Info */}
          <div className="space-y-8">
            {/* Address */}
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-full bg-[#C24A3E]/10 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 text-[#C24A3E]" />
              </div>
              <div>
                <h3 className="font-sans text-white font-semibold mb-1">{t.contact.address}</h3>
                <p className="font-sans text-white/70">{restaurantInfo.address}</p>
                <p className="font-sans text-white/50 text-sm mt-1">Google Maps: {restaurantInfo.mapsCode}</p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-full bg-[#4A7C59]/10 flex items-center justify-center flex-shrink-0">
                <Phone className="w-6 h-6 text-[#4A7C59]" />
              </div>
              <div>
                <h3 className="font-sans text-white font-semibold mb-1">{t.contact.phone}</h3>
                <a
                  href={`tel:${restaurantInfo.phone}`}
                  className="font-sans text-white/70 hover:text-[#C24A3E] transition-colors"
                >
                  {restaurantInfo.phone}
                </a>
              </div>
            </div>

            {/* Hours */}
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-full bg-[#D4AF37]/10 flex items-center justify-center flex-shrink-0">
                <Clock className="w-6 h-6 text-[#D4AF37]" />
              </div>
              <div>
                <h3 className="font-sans text-white font-semibold mb-1">{t.contact.hours}</h3>
                <p className="font-sans text-white/70">{t.contact.hoursText}</p>
                <p className="font-sans text-white/50 text-sm">12:00 - 22:00</p>
              </div>
            </div>

            {/* CTA Button */}
            <a
              href={`tel:${restaurantInfo.phone}`}
              className="inline-flex items-center gap-2 bg-[#C24A3E] text-white px-8 py-4 rounded-full font-sans font-medium text-sm uppercase tracking-wider hover:bg-[#A33D32] transition-all duration-300 shadow-lg hover:shadow-xl mt-4"
            >
              <Phone className="w-5 h-5" />
              {t.contact.contactUs}
            </a>
          </div>

          {/* Map */}
          <div className="relative">
            <div className="aspect-[4/3] lg:aspect-square rounded-2xl overflow-hidden shadow-2xl bg-[#3D3A36]">
              <img
                src="/map-yaound--cameroon-cercle-hippique-location.jpg"
                alt="Restaurant Location Map"
                className="w-full h-full object-cover"
              />
              {/* Map Overlay with Pin */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-[#C24A3E] text-white px-4 py-2 rounded-lg shadow-lg font-sans text-sm font-medium">
                  Cercle Hippique
                </div>
              </div>
            </div>
            {/* Decorative Frame */}
            <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-[#4A7C59]/30 rounded-2xl -z-10" />
          </div>
        </div>
      </div>
    </section>
  )
}
