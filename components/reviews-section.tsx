import type { Translations } from "@/lib/i18n"
import { reviews } from "@/lib/menu-data"
import { Star } from "./icons"

interface ReviewsSectionProps {
  translations: Translations
}

export function ReviewsSection({ translations: t }: ReviewsSectionProps) {
  return (
    <section className="py-20 md:py-28 bg-[#FDF8F3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block font-sans text-[#C24A3E] text-sm tracking-widest uppercase mb-4">
            Testimonials
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-[#2D2A26] font-bold mb-4">
            {t.reviews.title}
          </h2>
          <div className="w-24 h-1 bg-[#4A7C59] mx-auto rounded-full" />
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {reviews.map((review, index) => (
            <article
              key={index}
              className="bg-white rounded-2xl p-8 shadow-md hover:shadow-lg transition-shadow relative"
            >
              {/* Quote Mark */}
              <div className="absolute top-6 right-8 text-6xl text-[#C24A3E]/10 font-serif leading-none">"</div>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${i < review.rating ? "fill-[#D4AF37] text-[#D4AF37]" : "text-gray-300"}`}
                  />
                ))}
              </div>

              {/* Review Text */}
              <blockquote className="font-sans text-[#5A5652] leading-relaxed mb-6 italic">"{review.text}"</blockquote>

              {/* Author */}
              <footer className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[#4A7C59]/10 flex items-center justify-center">
                  <span className="font-serif text-lg text-[#4A7C59] font-bold">{review.name.charAt(0)}</span>
                </div>
                <div>
                  <cite className="font-sans text-[#2D2A26] font-semibold not-italic">{review.name}</cite>
                  <p className="font-sans text-sm text-[#5A5652]">Google Review</p>
                </div>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
