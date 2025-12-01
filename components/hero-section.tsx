import type { Locale, Translations } from "@/lib/i18n"
import { ChevronRight } from "./icons"

interface HeroSectionProps {
  locale: Locale
  translations: Translations
}

export function HeroSection({ translations: t }: HeroSectionProps) {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url(/pizza-landing.png?height=1080&width=1920&query=elegant+italian+restaurant+interior+warm+lighting+romantic)",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-32 h-32 border border-[#C24A3E]/20 rounded-full opacity-50" />
      <div className="absolute bottom-20 right-10 w-48 h-48 border border-[#4A7C59]/20 rounded-full opacity-50" />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Decorative Line */}
        <div className="flex items-center justify-center gap-4 mb-6">
          <div className="w-12 h-px bg-[#C24A3E]" />
          <span className="text-[#C24A3E] text-sm tracking-widest uppercase font-sans">Est. 2015</span>
          <div className="w-12 h-px bg-[#C24A3E]" />
        </div>

        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white font-bold leading-tight text-balance mb-6">
          {t.hero.title}
        </h1>

        <p className="font-sans text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-10 leading-relaxed text-pretty">
          {t.hero.subtitle}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#menu"
            className="group inline-flex items-center gap-2 bg-[#C24A3E] text-white px-8 py-4 rounded-full font-sans font-medium text-sm uppercase tracking-wider hover:bg-[#A33D32] transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            {t.hero.viewMenu}
            <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-sans font-medium text-sm uppercase tracking-wider hover:bg-white hover:text-[#2D2A26] transition-all duration-300"
          >
            {t.hero.reserve}
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-white/50 rounded-full" />
        </div>
      </div>
    </section>
  )
}
