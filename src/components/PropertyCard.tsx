import Image from 'next/image'
import Link from 'next/link'
import type { Property } from '@/data/properties'
import { getPropertyUrl } from '@/lib/properties'

interface PropertyCardProps {
  property: Property
  featured?: boolean
  variant?: 'overlay' | 'stacked'
}

export default function PropertyCard({
  property,
  featured = false,
  variant = 'overlay',
}: PropertyCardProps) {
  const href = getPropertyUrl(property.slug)

  if (variant === 'stacked') {
    return (
      <Link
        href={href}
        className="group block bg-cream overflow-hidden hover:shadow-lg transition-shadow duration-300"
      >
        <div className="relative w-full h-[260px] overflow-hidden">
          <Image
            src={property.image}
            alt={property.name}
            fill
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </div>
        <div className="p-6">
          <p className="text-[0.65rem] tracking-[0.2em] uppercase text-gold mb-2 font-jost">
            {property.badge}
          </p>
          <h3 className="font-cormorant text-2xl text-dark mb-1 group-hover:text-gold transition-colors">
            {property.name}
          </h3>
          <p className="text-xs text-text-mid mb-3 font-jost">{property.location}</p>
          <p className="font-cormorant text-2xl text-gold font-medium">{property.price}</p>
          <div className="flex flex-wrap gap-x-3 mt-3">
            {property.details.map((detail) => (
              <span key={detail} className="text-[0.7rem] text-text-light font-jost">
                {detail}
              </span>
            ))}
          </div>
        </div>
      </Link>
    )
  }

  return (
    <Link
      href={href}
      className={`relative overflow-hidden group block bg-cream ${
        featured ? 'row-span-2' : ''
      }`}
    >
      <div className={`relative w-full overflow-hidden ${featured ? 'h-[580px]' : 'h-[280px]'}`}>
        <Image
          src={property.image}
          alt={property.name}
          fill
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          sizes={featured ? '(max-width: 768px) 100vw, 50vw' : '(max-width: 768px) 100vw, 25vw'}
        />
      </div>

      <div
        className={`absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-dark/90 to-transparent transition-transform duration-400 ease-out ${
          featured ? 'translate-y-0' : 'translate-y-14 group-hover:translate-y-0'
        }`}
      >
        <p className="text-[0.65rem] tracking-[0.2em] uppercase text-gold-light mb-1 font-jost">
          {property.badge}
        </p>
        <h3
          className={`font-cormorant font-normal text-white mb-1 ${
            featured ? 'text-3xl' : 'text-xl'
          }`}
        >
          {property.name}
        </h3>
        <p className="text-xs text-white/60 mb-3 font-jost">{property.location}</p>
        <p
          className={`font-cormorant text-gold-light font-medium ${
            featured ? 'text-3xl' : 'text-xl'
          }`}
        >
          {property.price}
        </p>
        <div className="flex gap-3 mt-2">
          {property.details.map((detail, index) => (
            <span key={detail} className="text-[0.7rem] text-white/50 font-jost">
              {index > 0 && '· '}
              {detail}
            </span>
          ))}
        </div>
      </div>
    </Link>
  )
}
