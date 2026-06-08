import Image from 'next/image'
import Link from 'next/link'

const stats = [
  { num: '500+', label: 'Imóveis Vendidos' },
  { num: '15', label: 'Anos de Mercado' },
  { num: '98%', label: 'Satisfação' },
]

export default function Hero() {
  return (
    <section className="min-h-screen grid grid-cols-1 md:grid-cols-2">
      {/* Left */}
      <div className="flex flex-col justify-center px-8 md:px-24 pt-32 pb-16 md:pt-36 md:pb-20 relative z-10">
        <div className="flex items-center gap-3 mb-8">
          <span className="w-10 h-px bg-gold" />
          <span className="text-xs tracking-[0.25em] uppercase text-gold font-jost">
            Imóveis Premium
          </span>
        </div>

        <h1 className="font-cormorant font-light leading-[1.05] text-5xl md:text-6xl lg:text-7xl text-dark mb-8">
          Encontre o imóvel<br />
          dos seus{' '}
          <em className="italic text-gold">sonhos</em>
        </h1>

        <p className="text-sm md:text-base font-light text-text-mid leading-loose max-w-md mb-10">
          Há mais de 15 anos conectando famílias e investidores aos melhores imóveis
          residenciais e comerciais da região com excelência, confiança e cuidado.
        </p>

        <div className="flex items-center gap-6">
          <Link
            href="#imoveis"
            className="bg-dark text-white text-xs tracking-widest uppercase px-8 py-4 hover:bg-gold transition-colors duration-250"
          >
            Ver Imóveis
          </Link>
          <Link
            href="#sobre"
            className="text-dark text-xs tracking-widest uppercase flex items-center gap-2 hover:text-gold transition-colors duration-250 group"
          >
            Nossa História
            <span className="transition-transform duration-250 group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </div>

      {/* Right */}
      <div className="relative min-h-[50vh] md:min-h-0 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=900&q=80"
          alt="Imóvel de alto padrão"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-br from-dark/15 to-transparent" />

        {/* Stats card */}
        <div className="absolute bottom-8 left-6 md:left-10 bg-warm-white/95 backdrop-blur-sm border-l-4 border-gold px-6 py-5 flex gap-8">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <span className="font-cormorant text-3xl font-medium text-dark block">{s.num}</span>
              <span className="text-[0.65rem] tracking-widest uppercase text-text-light font-jost">
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
