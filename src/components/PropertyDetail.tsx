import Image from 'next/image'
import Link from 'next/link'
import type { Property } from '@/data/properties'
import { getPropertyWhatsAppUrl } from '@/lib/properties'
import PropertyCard from '@/components/PropertyCard'

interface PropertyDetailProps {
  property: Property
  related: Property[]
}

export default function PropertyDetail({ property, related }: PropertyDetailProps) {
  const whatsappUrl = getPropertyWhatsAppUrl(property)

  return (
    <article>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[400px] max-h-[600px] mt-20">
        <Image
          src={property.image}
          alt={property.name}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark/70 via-dark/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 px-8 md:px-24 pb-12">
          <p className="text-[0.65rem] tracking-[0.2em] uppercase text-gold-light mb-3 font-jost">
            {property.badge}
          </p>
          <h1 className="font-cormorant font-light text-4xl md:text-6xl text-white mb-2">
            {property.name}
          </h1>
          <p className="text-sm text-white/70 font-jost">{property.location}</p>
        </div>
      </section>

      {/* Content */}
      <section className="px-8 md:px-24 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2">
            <div className="flex flex-wrap gap-6 mb-10 pb-10 border-b border-gold/20">
              {[
                { label: 'Quartos', value: property.bedrooms },
                { label: 'Banheiros', value: property.bathrooms },
                { label: 'Área', value: `${property.area} m²` },
                { label: 'Vagas', value: property.parking },
              ].map((item) => (
                <div key={item.label}>
                  <p className="text-[0.6rem] tracking-widest uppercase text-text-light font-jost mb-1">
                    {item.label}
                  </p>
                  <p className="font-cormorant text-2xl text-dark">{item.value}</p>
                </div>
              ))}
            </div>

            <div className="mb-12">
              <h2 className="font-cormorant text-3xl text-dark mb-4">Sobre o imóvel</h2>
              <p className="text-sm text-text-mid leading-loose font-jost">
                {property.description}
              </p>
            </div>

            <div className="mb-12">
              <h2 className="font-cormorant text-3xl text-dark mb-6">Diferenciais</h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {property.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-sm text-text-mid font-jost"
                  >
                    <span className="text-gold mt-0.5 shrink-0">✦</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            {property.images.length > 1 && (
              <div>
                <h2 className="font-cormorant text-3xl text-dark mb-6">Galeria</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {property.images.slice(1).map((image, index) => (
                    <div key={image} className="relative h-[240px] overflow-hidden">
                      <Image
                        src={image}
                        alt={`${property.name} — foto ${index + 2}`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <div className="sticky top-28 bg-cream p-8 border border-gold/20">
              <p className="text-[0.65rem] tracking-[0.2em] uppercase text-gold mb-2 font-jost">
                Valor
              </p>
              <p className="font-cormorant text-4xl text-dark font-medium mb-6">
                {property.price}
              </p>

              <Link
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center text-xs tracking-widest uppercase bg-gold text-white py-4 hover:bg-dark transition-colors duration-200 font-jost mb-3"
              >
                Agendar visita
              </Link>

              <Link
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center text-xs tracking-widest uppercase border border-gold text-gold py-4 hover:bg-gold hover:text-white transition-all duration-200 font-jost"
              >
                Falar no WhatsApp
              </Link>

              <div className="mt-8 pt-8 border-t border-gold/20 space-y-4">
                <div>
                  <p className="text-[0.6rem] tracking-widest uppercase text-text-light font-jost mb-1">
                    Tipo
                  </p>
                  <p className="text-sm text-dark font-jost capitalize">{property.type}</p>
                </div>
                <div>
                  <p className="text-[0.6rem] tracking-widest uppercase text-text-light font-jost mb-1">
                    Finalidade
                  </p>
                  <p className="text-sm text-dark font-jost capitalize">{property.transaction}</p>
                </div>
                <div>
                  <p className="text-[0.6rem] tracking-widest uppercase text-text-light font-jost mb-1">
                    Bairro
                  </p>
                  <p className="text-sm text-dark font-jost">
                    {property.neighborhood}, {property.city} · {property.state}
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="px-8 md:px-24 py-16 bg-cream/50 border-t border-gold/10">
          <div className="flex items-center gap-3 mb-10">
            <span className="w-8 h-px bg-gold" />
            <h2 className="font-cormorant text-3xl text-dark">Imóveis relacionados</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-cream">
            {related.map((item) => (
              <PropertyCard key={item.id} property={item} variant="stacked" />
            ))}
          </div>
        </section>
      )}

      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="px-8 md:px-24 py-6 border-t border-gold/10 text-xs text-text-light font-jost"
      >
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="hover:text-gold transition-colors">
              Início
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/imoveis" className="hover:text-gold transition-colors">
              Imóveis
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-dark">{property.name}</li>
        </ol>
      </nav>
    </article>
  )
}
