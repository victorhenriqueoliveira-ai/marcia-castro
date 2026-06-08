export type PropertyType = 'casa' | 'apartamento' | 'cobertura' | 'comercial'
export type TransactionType = 'venda' | 'locacao'

export interface Property {
  id: number
  slug: string
  name: string
  badge: string
  image: string
  images: string[]
  location: string
  neighborhood: string
  city: string
  state: string
  price: string
  priceValue: number
  details: string[]
  bedrooms: number
  bathrooms: number
  area: number
  parking: number
  type: PropertyType
  transaction: TransactionType
  featured: boolean
  description: string
  features: string[]
}

export const properties: Property[] = [
  {
    id: 1,
    slug: 'residencia-alto-padrao-alphaville-barueri',
    name: 'Residência Alto Padrão',
    badge: 'Destaque · Venda',
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80',
    ],
    location: 'Alphaville, Barueri · SP',
    neighborhood: 'Alphaville',
    city: 'Barueri',
    state: 'SP',
    price: 'R$ 2.850.000',
    priceValue: 2850000,
    details: ['4 quartos', '320 m²', '4 vagas'],
    bedrooms: 4,
    bathrooms: 5,
    area: 320,
    parking: 4,
    type: 'casa',
    transaction: 'venda',
    featured: true,
    description:
      'Residência de alto padrão em condomínio fechado no Alphaville, com arquitetura contemporânea, acabamentos premium e ampla área de lazer privativa. Ambientes integrados, pé-direito duplo na sala e jardim paisagístico com piscina aquecida.',
    features: [
      'Condomínio fechado com segurança 24h',
      'Piscina aquecida e spa',
      'Home office com vista para o jardim',
      'Cozinha gourmet integrada',
      'Suite master com closet',
      'Automação residencial',
    ],
  },
  {
    id: 2,
    slug: 'apartamento-sofisticado-jardins-sao-paulo',
    name: 'Apto Sofisticado',
    badge: 'Novo · Venda',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&q=80',
    ],
    location: 'Jardins, São Paulo · SP',
    neighborhood: 'Jardins',
    city: 'São Paulo',
    state: 'SP',
    price: 'R$ 1.290.000',
    priceValue: 1290000,
    details: ['3 quartos', '148 m²', '2 vagas'],
    bedrooms: 3,
    bathrooms: 3,
    area: 148,
    parking: 2,
    type: 'apartamento',
    transaction: 'venda',
    featured: false,
    description:
      'Apartamento recém-reformado nos Jardins, a poucos passos da Av. Paulista. Projeto de interiores assinado, com materiais nobres, iluminação cênica e layout funcional ideal para quem busca sofisticação e praticidade no coração de São Paulo.',
    features: [
      'Reforma completa em 2024',
      'Varanda gourmet com churrasqueira',
      'Ar-condicionado em todos os ambientes',
      'Portaria 24h e academia',
      'Salão de festas e spa',
      'Próximo ao metrô e comércio',
    ],
  },
  {
    id: 3,
    slug: 'casa-com-piscina-morumbi-sao-paulo',
    name: 'Casa com Piscina',
    badge: 'Oportunidade · Venda',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80',
      'https://images.unsplash.com/photo-1600047509808-ba8f99d2d462?w=1200&q=80',
      'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=1200&q=80',
    ],
    location: 'Morumbi, São Paulo · SP',
    neighborhood: 'Morumbi',
    city: 'São Paulo',
    state: 'SP',
    price: 'R$ 980.000',
    priceValue: 980000,
    details: ['3 quartos', '210 m²', '3 vagas'],
    bedrooms: 3,
    bathrooms: 4,
    area: 210,
    parking: 3,
    type: 'casa',
    transaction: 'venda',
    featured: false,
    description:
      'Casa térrea em rua tranquila do Morumbi, com generoso quintal, piscina e área gourmet perfeita para receber. Imóvel bem distribuído, com excelente incidência solar e fácil acesso às principais vias da zona sul.',
    features: [
      'Piscina com deck em madeira',
      'Área gourmet coberta',
      'Quintal amplo e arborizado',
      'Suítes com armários planejados',
      'Lavabo social',
      'Próximo a escolas e shoppings',
    ],
  },
  {
    id: 4,
    slug: 'cobertura-duplex-itaim-bibi-sao-paulo',
    name: 'Cobertura Duplex',
    badge: 'Cobertura · Venda',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&q=80',
    ],
    location: 'Itaim Bibi, São Paulo · SP',
    neighborhood: 'Itaim Bibi',
    city: 'São Paulo',
    state: 'SP',
    price: 'R$ 3.400.000',
    priceValue: 3400000,
    details: ['5 suítes', '420 m²', '4 vagas'],
    bedrooms: 5,
    bathrooms: 6,
    area: 420,
    parking: 4,
    type: 'cobertura',
    transaction: 'venda',
    featured: false,
    description:
      'Cobertura duplex de luxo no Itaim Bibi com vista panorâmica da cidade. Dois pavimentos privativos, terraço com piscina e lounge, acabamentos importados e planta exclusiva em edifício de alto padrão.',
    features: [
      'Terraço com piscina privativa',
      'Vista panorâmica 360°',
      '5 suítes com closet',
      'Elevador privativo',
      'Wine cellar climatizado',
      '4 vagas demarcadas',
    ],
  },
]
