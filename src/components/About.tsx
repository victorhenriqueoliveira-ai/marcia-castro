import Image from 'next/image'

const values = [
  { title: 'Transparência', text: 'Informações claras em cada etapa da negociação' },
  { title: 'Expertise', text: 'Profundo conhecimento do mercado local' },
  { title: 'Dedicação', text: 'Atenção personalizada para cada cliente' },
  { title: 'Resultados', text: 'Histórico comprovado de negociações bem-sucedidas' },
]

export default function About() {
  return (
    <section id="sobre" className="px-8 md:px-24 py-24 grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">
      {/* Image */}
      <div className="relative">
        <div className="relative w-full h-[480px] md:h-[560px]">
          <Image
            src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=700&q=80"
            alt="Escritório Márcia Castro Imóveis"
            fill
            className="object-cover"
          />
        </div>
        {/* Gold accent border */}
        <div className="absolute -top-5 -right-5 w-3/5 h-3/5 border-2 border-gold -z-10" />
      </div>

      {/* Content */}
      <div>
        <div className="flex items-center gap-3 mb-5">
          <span className="w-8 h-px bg-gold" />
          <span className="text-xs tracking-[0.25em] uppercase text-gold font-jost">
            Nossa História
          </span>
        </div>

        <h2 className="font-cormorant font-light text-4xl md:text-5xl text-dark leading-tight mb-6">
          Experiência que<br />gera confiança
        </h2>

        <p className="text-sm font-light text-text-mid leading-loose mb-4">
          A Márcia Castro Imóveis nasceu da paixão por transformar sonhos em realidade. Com mais
          de 15 anos de atuação no mercado imobiliário paulistano, construímos uma trajetória
          sólida baseada em transparência, ética e resultados excepcionais para nossos clientes.
        </p>

        <p className="text-sm font-light text-text-mid leading-loose mb-10">
          Nossa equipe de especialistas está comprometida em oferecer um atendimento
          personalizado, entendendo as necessidades únicas de cada cliente para encontrar a
          solução imobiliária perfeita.
        </p>

        <div className="grid grid-cols-2 gap-5">
          {values.map((v) => (
            <div key={v.title} className="border-t border-gold/25 pt-4">
              <p className="text-xs font-medium tracking-widest uppercase text-dark mb-1 font-jost">
                {v.title}
              </p>
              <p className="text-xs text-text-light leading-relaxed font-jost">{v.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
