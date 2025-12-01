import type { Translations } from "@/lib/i18n"

interface AboutSectionProps {
  translations: Translations
}

export function AboutSection({ translations: t }: AboutSectionProps) {
  return (
    <section id="about" className="py-20 md:py-28 bg-[#2D2A26] relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-[#C24A3E]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#4A7C59]/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
              <img src="/italian-chef-cooking-pasta-kitchen-warm-lighting.jpg" alt="Chef Marcello" className="w-full h-full object-cover" />
            </div>
            {/* Decorative Frame */}
            <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-[#C24A3E]/30 rounded-2xl -z-10" />
          </div>

          {/* Content */}
          <div>
            <span className="inline-block font-sans text-[#C24A3E] text-sm tracking-widest uppercase mb-4">
              Chef Marcello
            </span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-white font-bold mb-6">{t.about.title}</h2>
            <div className="w-16 h-1 bg-[#4A7C59] rounded-full mb-8" />
            <p className="font-sans text-lg text-white/80 leading-relaxed mb-8">{t.about.text}</p>

            {/* Signature */}
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#C24A3E]">
                <img src="/italian-chef-portrait-headshot.jpg" alt="Chef Marcello" className="w-full h-full object-cover" />
              </div>
              <div>
                <p className="font-serif text-xl text-white font-semibold italic">Marcello</p>
                <p className="font-sans text-sm text-white/60">Executive Chef</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
