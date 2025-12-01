import type { Translations } from "@/lib/i18n"
import { services } from "@/lib/menu-data"
import { serviceIcons } from "./icons"

interface ServicesSectionProps {
  translations: Translations
}

export function ServicesSection({ translations: t }: ServicesSectionProps) {
  return (
    <section className="py-20 md:py-28 bg-[#F5EDE6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block font-sans text-[#C24A3E] text-sm tracking-widest uppercase mb-4">Services</span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-[#2D2A26] font-bold mb-4">
            {t.services.title}
          </h2>
          <div className="w-24 h-1 bg-[#4A7C59] mx-auto rounded-full" />
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6">
          {services.map((serviceKey) => {
            const Icon = serviceIcons[serviceKey as keyof typeof serviceIcons]
            const label = t.services[serviceKey as keyof typeof t.services]

            return (
              <div
                key={serviceKey}
                className="bg-white rounded-xl p-4 md:p-6 text-center shadow-sm hover:shadow-md transition-shadow group"
              >
                <div className="w-12 h-12 md:w-14 md:h-14 mx-auto mb-3 rounded-full bg-[#4A7C59]/10 flex items-center justify-center group-hover:bg-[#4A7C59]/20 transition-colors">
                  <Icon className="w-5 h-5 md:w-6 md:h-6 text-[#4A7C59]" />
                </div>
                <p className="font-sans text-xs md:text-sm text-[#2D2A26] font-medium leading-tight">{label}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
