import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import WhatsAppFloat from '@/components/WhatsAppFloat'
import PropertyCard from '@/components/PropertyCard'
import { getAllProperties } from '@/lib/properties'

export const metadata: Metadata = {
  title: 'Imóveis à Venda | Márcia Castro Imóveis',
  description:
    'Confira nossa seleção de casas, apartamentos e coberturas premium em São Paulo e região. Encontre o imóvel ideal com a Márcia Castro Imóveis.',
  alternates: {
    canonical: '/imoveis',
  },
  openGraph: {
    title: 'Imóveis à Venda | Márcia Castro Imóveis',
    description:
      'Confira nossa seleção de casas, apartamentos e coberturas premium em São Paulo e região.',
    type: 'website',
  },
}

export default function ImoveisPage() {
  const properties = getAllProperties()

  return (
    <main>
      <Navbar />

      <section className="pt-36 pb-16 px-8 md:px-24">
        <div className="max-w-3xl mb-14">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-px bg-gold" />
            <span className="text-xs tracking-[0.25em] uppercase text-gold font-jost">
              Portfólio
            </span>
          </div>
          <h1 className="font-cormorant font-light text-4xl md:text-5xl text-dark leading-tight mb-4">
            Imóveis Disponíveis
          </h1>
          <p className="text-sm text-text-mid leading-loose font-jost">
            Explore nossa curadoria de imóveis residenciais de alto padrão. Cada propriedade foi
            selecionada pela localização, qualidade e potencial de valorização.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((property) => (
            <PropertyCard key={property.id} property={property} variant="stacked" />
          ))}
        </div>

        <nav
          aria-label="Breadcrumb"
          className="mt-16 pt-8 border-t border-gold/10 text-xs text-text-light font-jost"
        >
          <ol className="flex items-center gap-2">
            <li>
              <Link href="/" className="hover:text-gold transition-colors">
                Início
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-dark">Imóveis</li>
          </ol>
        </nav>
      </section>

      <Footer />
      <WhatsAppFloat />
    </main>
  )
}
