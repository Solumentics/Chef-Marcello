import type React from "react"
import type { Locale, Translations } from "@/lib/i18n"
import { menuData } from "@/lib/menu-data"
import { menuCategoryIcons } from "./icons"
import type { LucideIcon } from "lucide-react"

interface MenuSectionProps {
  locale: Locale
  translations: Translations
}

function MenuItem({ name, price }: { name: string; price: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 py-3 border-b border-[#E8DFD5] last:border-0">
      <span className="font-sans text-[#2D2A26] font-medium">{name}</span>
      <span className="font-sans text-[#C24A3E] font-semibold whitespace-nowrap">{price}</span>
    </div>
  )
}

function MenuCategory({
  title,
  Icon,
  children,
}: {
  title: string
  Icon: LucideIcon
  children: React.ReactNode
}) {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow p-6 md:p-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-full bg-[#C24A3E]/10 flex items-center justify-center">
          <Icon className="w-5 h-5 text-[#C24A3E]" />
        </div>
        <h3 className="font-serif text-xl md:text-2xl text-[#2D2A26] font-bold">{title}</h3>
      </div>
      {children}
    </div>
  )
}

function SubCategory({ title, items }: { title: string; items: { name: string; price: string }[] }) {
  return (
    <div className="mb-6 last:mb-0">
      <h4 className="font-sans text-sm uppercase tracking-wider text-[#4A7C59] font-semibold mb-3">— {title} —</h4>
      {items.map((item) => (
        <MenuItem key={item.name} name={item.name} price={item.price} />
      ))}
    </div>
  )
}

export function MenuSection({ translations: t }: MenuSectionProps) {
  return (
    <section id="menu" className="py-20 md:py-28 bg-[#FDF8F3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block font-sans text-[#C24A3E] text-sm tracking-widest uppercase mb-4">Menu</span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-[#2D2A26] font-bold mb-4">{t.menu.title}</h2>
          <div className="w-24 h-1 bg-[#4A7C59] mx-auto rounded-full" />
        </div>

        {/* Menu Grid - Updated all icons to use Lucide components */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {/* Pizzas */}
          <MenuCategory title={t.menu.pizzas} Icon={menuCategoryIcons.pizzas}>
            <SubCategory title={t.menu.pizzasClassic} items={menuData.pizzas.classiques} />
            <SubCategory title={t.menu.pizzasSpecial} items={menuData.pizzas.specialites} />
          </MenuCategory>

          {/* Pastas */}
          <MenuCategory title={t.menu.pastas} Icon={menuCategoryIcons.pastas}>
            <SubCategory title={t.menu.pastasClassic} items={menuData.pastas.classiques} />
            <SubCategory title={t.menu.pastasSpecial} items={menuData.pastas.specialites} />
          </MenuCategory>

          {/* Salads */}
          <MenuCategory title={t.menu.salads} Icon={menuCategoryIcons.salads}>
            {menuData.salads.map((item) => (
              <MenuItem key={item.name} name={item.name} price={item.price} />
            ))}
          </MenuCategory>

          {/* Antipasti */}
          <MenuCategory title={t.menu.antipasti} Icon={menuCategoryIcons.antipasti}>
            {menuData.antipasti.map((item) => (
              <MenuItem key={item.name} name={item.name} price={item.price} />
            ))}
          </MenuCategory>

          {/* Grills */}
          <MenuCategory title={t.menu.grills} Icon={menuCategoryIcons.grills}>
            {menuData.grills.map((item) => (
              <MenuItem key={item.name} name={item.name} price={item.price} />
            ))}
          </MenuCategory>

          {/* Drinks */}
          <MenuCategory title={t.menu.drinks} Icon={menuCategoryIcons.drinks}>
            <p className="font-sans text-[#5A5652] leading-relaxed mb-6">{t.menu.drinksDesc}</p>
            <button className="w-full py-3 px-6 border-2 border-[#C24A3E] text-[#C24A3E] rounded-full font-sans font-medium text-sm uppercase tracking-wider hover:bg-[#C24A3E] hover:text-white transition-colors">
              {t.menu.viewFullMenu}
            </button>
          </MenuCategory>
        </div>
      </div>
    </section>
  )
}
