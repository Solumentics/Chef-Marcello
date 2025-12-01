"use client"

import { useState, useEffect } from "react"
import { useRouter, usePathname } from "next/navigation"
import type { Locale, Translations } from "@/lib/i18n"
import { locales } from "@/lib/i18n"
import { MenuIcon, X } from "./icons"

interface NavigationProps {
  locale: Locale
  translations: Translations
}

export function Navigation({ locale, translations: t }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleLanguageChange = (newLocale: Locale) => {
    const newPath = pathname.replace(`/${locale}`, `/${newLocale}`)
    router.push(newPath)
  }

  const navLinks = [
    { href: "#home", label: t.nav.home },
    { href: "#menu", label: t.nav.menu },
    { href: "#about", label: t.nav.about },
    { href: "#contact", label: t.nav.contact },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-[#FDF8F3]/95 backdrop-blur-md shadow-lg" : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a
            href="#home"
            className={`font-serif text-lg md:text-xl font-bold transition-colors ${
              isScrolled ? "text-[#2D2A26]" : "text-white"
            }`}
          >
            Chef Marcello
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`font-sans text-sm font-medium transition-colors hover:text-[#C24A3E] ${
                  isScrolled ? "text-[#2D2A26]" : "text-white"
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Language Switcher */}
          <div className="hidden md:flex items-center gap-1">
            {locales.map((l, i) => (
              <span key={l} className="flex items-center">
                <button
                  onClick={() => handleLanguageChange(l)}
                  className={`px-2 py-1 text-sm font-medium transition-colors ${
                    locale === l
                      ? "text-[#C24A3E]"
                      : isScrolled
                        ? "text-[#2D2A26] hover:text-[#C24A3E]"
                        : "text-white/80 hover:text-white"
                  }`}
                >
                  {l.toUpperCase()}
                </button>
                {i < locales.length - 1 && (
                  <span className={isScrolled ? "text-[#2D2A26]/30" : "text-white/30"}>|</span>
                )}
              </span>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden p-2 ${isScrolled ? "text-[#2D2A26]" : "text-white"}`}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <MenuIcon size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-[#FDF8F3] shadow-lg border-t border-[#E8DFD5]">
            <div className="px-4 py-6 space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-[#2D2A26] font-medium py-2 hover:text-[#C24A3E] transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="flex items-center gap-4 pt-4 border-t border-[#E8DFD5]">
                {locales.map((l) => (
                  <button
                    key={l}
                    onClick={() => {
                      handleLanguageChange(l)
                      setIsMobileMenuOpen(false)
                    }}
                    className={`px-3 py-1 text-sm font-medium rounded ${
                      locale === l ? "bg-[#C24A3E] text-white" : "text-[#2D2A26] hover:bg-[#E8DFD5]"
                    }`}
                  >
                    {l.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
