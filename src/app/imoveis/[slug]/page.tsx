import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import WhatsAppFloat from '@/components/WhatsAppFloat'
import PropertyDetail from '@/components/PropertyDetail'
import {
  getAllPropertySlugs,
  getAllProperties,
  getPropertyBySlug,
  SITE_URL,
} from '@/lib/properties'

interface PropertyPageProps {
  params: { slug: string }
}

export function generateStaticParams() {
  return getAllPropertySlugs().map((slug) => ({ slug }))
}

export function generateMetadata({ params }: PropertyPageProps): Metadata {
  const property = getPropertyBySlug(params.slug)

  if (!property) {
    return { title: 'Imóvel não encontrado' }
  }

  const title = `${property.name} em ${property.neighborhood} | Márcia Castro Imóveis`
  const description = `${property.name} — ${property.location}. ${property.price}. ${property.details.join(', ')}. ${property.description.slice(0, 120)}...`

  return {
    title,
    description,
    keywords: [
      property.name,
      property.neighborhood,
      property.city,
      property.type,
      property.transaction,
      'imóveis',
      'Márcia Castro Imóveis',
    ],
    alternates: {
      canonical: `/imoveis/${property.slug}`,
    },
    openGraph: {
      title,
      description,
      type: 'website',
      images: [{ url: property.image, alt: property.name }],
    },
  }
}

function PropertyJsonLd({ property }: { property: NonNullable<ReturnType<typeof getPropertyBySlug>> }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateListing',
    name: property.name,
    description: property.description,
    url: `${SITE_URL}/imoveis/${property.slug}`,
    image: property.images,
    offers: {
      '@type': 'Offer',
      price: property.priceValue,
      priceCurrency: 'BRL',
      availability: 'https://schema.org/InStock',
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: property.city,
      addressRegion: property.state,
      addressCountry: 'BR',
    },
    numberOfRooms: property.bedrooms,
    floorSize: {
      '@type': 'QuantitativeValue',
      value: property.area,
      unitCode: 'MTK',
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  )
}

export default function PropertyPage({ params }: PropertyPageProps) {
  const property = getPropertyBySlug(params.slug)

  if (!property) {
    notFound()
  }

  const related = getAllProperties()
    .filter((p) => p.id !== property.id)
    .slice(0, 3)

  return (
    <main>
      <PropertyJsonLd property={property} />
      <Navbar />
      <PropertyDetail property={property} related={related} />
      <Footer />
      <WhatsAppFloat />
    </main>
  )
}
