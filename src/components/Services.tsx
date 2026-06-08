const services = [
  {
    num: '01',
    title: 'Compra & Venda',
    text: 'Assessoria completa no processo de compra e venda de imóveis residenciais e comerciais, com avaliação precisa de mercado e negociação personalizada.',
  },
  {
    num: '02',
    title: 'Locação',
    text: 'Gestão completa de locações para proprietários e inquilinos, com análise criteriosa de crédito, contratos seguros e suporte contínuo.',
  },
  {
    num: '03',
    title: 'Avaliação de Imóveis',
    text: 'Laudos técnicos de avaliação com metodologia rigorosa, ideais para inventários, financiamentos, partilhas e decisões de investimento.',
  },
  {
    num: '04',
    title: 'Consultoria de Investimentos',
    text: 'Identificamos as melhores oportunidades do mercado imobiliário para maximizar o retorno do seu capital com segurança e inteligência.',
  },
  {
    num: '05',
    title: 'Imóveis Comerciais',
    text: 'Soluções completas para empresas que buscam espaços estratégicos: salas, lajes corporativas, galpões e pontos de varejo.',
  },
  {
    num: '06',
    title: 'Documentação & Jurídico',
    text: 'Apoio completo na documentação imobiliária, análise de contratos e acompanhamento junto a cartórios e instituições financeiras.',
  },
]

export default function Services() {
  return (
    <section id="servicos" className="bg-cream px-8 md:px-24 py-24">
      <div className="mb-16">
        <div className="flex items-center gap-3 mb-4">
          <span className="w-8 h-px bg-gold" />
          <span className="text-xs tracking-[0.25em] uppercase text-gold font-jost">
            O que fazemos
          </span>
        </div>
        <h2 className="font-cormorant font-light text-4xl md:text-5xl text-dark leading-tight">
          Nossos<br />Serviços
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-px">
        {services.map((s) => (
          <div
            key={s.num}
            className="bg-warm-white p-10 relative overflow-hidden group transition-colors duration-300 hover:bg-white"
          >
            <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gold transition-all duration-500 ease-out group-hover:w-full" />
            <p className="font-cormorant text-6xl font-light text-gold/20 leading-none mb-6">
              {s.num}
            </p>
            <h3 className="font-cormorant text-xl font-medium text-dark mb-4">{s.title}</h3>
            <p className="text-sm font-light text-text-mid leading-relaxed">{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
