import { properties, type Property } from '@/data/properties'

export function getAllProperties(): Property[] {
  return properties
}

export function getFeaturedProperties(): Property[] {
  return properties.filter((p) => p.featured)
}

export function getPropertyBySlug(slug: string): Property | undefined {
  return properties.find((p) => p.slug === slug)
}

export function getAllPropertySlugs(): string[] {
  return properties.map((p) => p.slug)
}

export function getPropertyUrl(slug: string): string {
  return `/imoveis/${slug}`
}

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://marciacastroimoveis.com.br'

export function getWhatsAppUrl(message?: string): string {
  const phone = '5511999999999'
  const text = message ?? 'Olá! Gostaria de saber mais sobre os imóveis disponíveis.'
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`
}

export function getPropertyWhatsAppUrl(property: Property): string {
  return getWhatsAppUrl(
    `Olá! Tenho interesse no imóvel "${property.name}" (${property.location}). Poderia me enviar mais informações?`
  )
}
