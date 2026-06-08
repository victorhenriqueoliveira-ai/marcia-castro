import Link from 'next/link'
import PropertyCard from '@/components/PropertyCard'
import { getAllProperties } from '@/lib/properties'

export default function FeaturedProperties() {
  const properties = getAllProperties()
  const featured = properties.find((p) => p.featured) ?? properties[0]
  const rest = properties.filter((p) => p.id !== featured.id)

  return (
    <section id="imoveis" className="px-8 md:px-24 py-24">
      <div className="flex justify-between items-end mb-14">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-px bg-gold" />
            <span className="text-xs tracking-[0.25em] uppercase text-gold font-jost">
              Destaques
            </span>
          </div>
          <h2 className="font-cormorant font-light text-4xl md:text-5xl text-dark leading-tight">
            Imóveis<br />Selecionados
          </h2>
        </div>
        <Link
          href="/imoveis"
          className="text-xs tracking-widest uppercase text-gold font-jost flex items-center gap-2 hover:gap-3 transition-all duration-200"
        >
          Ver Todos →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-cream">
        <PropertyCard property={featured} featured />
        <div className="grid grid-rows-2 gap-px">
          {rest.slice(0, 2).map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
        <div className="grid grid-rows-2 gap-px">
          {rest.slice(2).map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </div>
    </section>
  )
}
