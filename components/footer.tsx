import type { Translations } from "@/lib/i18n"
import { restaurantInfo } from "@/lib/menu-data"
import { Facebook, Instagram, Twitter } from "./icons"

interface FooterProps {
  translations: Translations
}

export function Footer({ translations: t }: FooterProps) {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-[#1A1816] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo & Copyright */}
          <div className="text-center md:text-left">
            <h3 className="font-serif text-xl text-white font-bold mb-2">Chef Marcello</h3>
            <p className="font-sans text-sm text-white/50">
              © {currentYear} {restaurantInfo.name}. {t.footer.rights}
            </p>
          </div>

          {/* Social Links */}
          <div className="flex flex-col items-center md:items-end gap-4">
            <p className="font-sans text-sm text-white/70">{t.footer.followUs}</p>
            <div className="flex items-center gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#C24A3E] transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5 text-white" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#C24A3E] transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5 text-white" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#C24A3E] transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>
        </div>

        {/* Decorative Line */}
        <div className="mt-8 pt-8 border-t border-white/10">
          <div className="flex items-center justify-center gap-4">
            <div className="w-8 h-px bg-[#C24A3E]/50" />
            <span className="text-[#C24A3E]/50 text-xs">IT</span>
            <div className="w-8 h-px bg-[#C24A3E]/50" />
          </div>
        </div>
      </div>
    </footer>
  )
}
