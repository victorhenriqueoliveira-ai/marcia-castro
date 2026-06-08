const testimonials = [
  {
    initials: 'RF',
    text: 'A Márcia Castro superou todas as nossas expectativas. Encontramos a casa perfeita em menos tempo do que imaginávamos, e o suporte durante todo o processo foi impecável.',
    name: 'Roberto & Fernanda Silva',
    role: 'Compradores · Alphaville',
  },
  {
    initials: 'AM',
    text: 'Profissionalismo e dedicação exemplares. A equipe conhece o mercado como ninguém e nos orientou com total transparência. Recomendo sem hesitar.',
    name: 'Ana Mendes',
    role: 'Investidora · São Paulo',
  },
  {
    initials: 'CP',
    text: 'Vendi meu apartamento pelo preço justo em tempo recorde. A avaliação precisa e a estratégia de divulgação foram fundamentais. Uma experiência excepcional.',
    name: 'Carlos Pereira',
    role: 'Vendedor · Jardins',
  },
]

export default function Testimonials() {
  return (
    <section className="bg-dark px-8 md:px-24 py-24">
      <div className="text-center mb-16">
        <div className="flex items-center justify-center gap-3 mb-4">
          <span className="w-8 h-px bg-gold-light" />
          <span className="text-xs tracking-[0.25em] uppercase text-gold-light font-jost">
            Depoimentos
          </span>
          <span className="w-8 h-px bg-gold-light" />
        </div>
        <h2 className="font-cormorant font-light text-4xl md:text-5xl text-warm-white leading-tight">
          O que dizem<br />nossos clientes
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {testimonials.map((t) => (
          <div key={t.initials} className="border border-white/10 p-8 flex flex-col">
            <p className="font-cormorant text-6xl text-gold leading-none mb-5">"</p>
            <p className="font-cormorant text-lg italic text-white/65 leading-relaxed flex-1 mb-8">
              {t.text}
            </p>
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-full bg-gold flex items-center justify-center font-cormorant text-white font-medium text-base shrink-0">
                {t.initials}
              </div>
              <div>
                <p className="text-sm font-medium text-white tracking-wide font-jost">{t.name}</p>
                <p className="text-xs text-white/35 tracking-widest font-jost">{t.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
