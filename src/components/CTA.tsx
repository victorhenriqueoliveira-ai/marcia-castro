import Link from 'next/link'

export default function CTA() {
  return (
    <section id="contato" className="bg-cream px-8 md:px-24 py-28 text-center relative overflow-hidden">
      {/* Decorative watermark */}
      <span
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-cormorant font-semibold text-[18rem] text-gold/5 leading-none pointer-events-none select-none tracking-tighter"
        aria-hidden="true"
      >
        MC
      </span>

      <div className="relative z-10">
        <div className="flex items-center justify-center gap-3 mb-6">
          <span className="w-8 h-px bg-gold" />
          <span className="text-xs tracking-[0.25em] uppercase text-gold font-jost">
            Fale Conosco
          </span>
          <span className="w-8 h-px bg-gold" />
        </div>

        <h2 className="font-cormorant font-light text-4xl md:text-6xl text-dark leading-tight max-w-3xl mx-auto mb-6">
          Pronto para encontrar<br />
          o imóvel <em className="italic text-gold">ideal</em>?
        </h2>

        <p className="text-sm font-light text-text-mid mb-12 max-w-md mx-auto leading-loose">
          Entre em contato e um de nossos especialistas irá atendê-lo com toda atenção que
          você merece.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="https://wa.me/5511999999999"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-dark text-white text-xs tracking-widest uppercase px-10 py-4 hover:bg-gold transition-colors duration-200"
          >
            WhatsApp
          </Link>
          <Link
            href="mailto:contato@marciacastroimoveis.com.br"
            className="text-dark text-xs tracking-widest uppercase flex items-center gap-2 hover:text-gold transition-colors duration-200 group"
          >
            Enviar E-mail
            <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
