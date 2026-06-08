import Link from 'next/link'

const navLinks = [
  { href: '/imoveis', label: 'Imóveis à Venda' },
  { href: '/imoveis', label: 'Todos os Imóveis' },
  { href: '/#servicos', label: 'Serviços' },
  { href: '/#sobre', label: 'Sobre Nós' },
  { href: '/#contato', label: 'Contato' },
]

const types = [
  'Apartamentos',
  'Casas',
  'Coberturas',
  'Comerciais',
  'Terrenos',
]

const contacts = [
  { label: 'Telefone', value: '(11) 9 9999-9999' },
  { label: 'E-mail', value: 'contato@marciacastro.com.br' },
  { label: 'Endereço', value: 'Av. Paulista, 1000 · São Paulo, SP' },
  { label: 'Horário', value: 'Seg–Sex 9h às 18h · Sáb 9h às 13h' },
]

export default function Footer() {
  return (
    <footer className="bg-dark-2 px-8 md:px-24 pt-16 pb-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-12 border-b border-white/6">
        {/* Brand */}
        <div>
          <Link href="/" className="font-cormorant text-2xl font-normal text-white block mb-4">
            Márcia Castro<span className="text-gold">.</span>
          </Link>
          <p className="text-xs font-light text-white/35 leading-loose max-w-[220px]">
            Especialistas em imóveis residenciais e comerciais, conectando pessoas aos seus
            sonhos há mais de 15 anos.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <p className="text-[0.65rem] tracking-[0.2em] uppercase text-gold mb-6 font-jost">
            Navegação
          </p>
          <ul className="flex flex-col gap-3">
            {navLinks.map((l) => (
              <li key={l.label}>
                <Link
                  href={l.href}
                  className="text-xs font-light text-white/40 hover:text-gold-light transition-colors duration-200 font-jost"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Types */}
        <div>
          <p className="text-[0.65rem] tracking-[0.2em] uppercase text-gold mb-6 font-jost">
            Tipos de Imóvel
          </p>
          <ul className="flex flex-col gap-3">
            {types.map((t) => (
              <li key={t}>
                <Link
                  href="#"
                  className="text-xs font-light text-white/40 hover:text-gold-light transition-colors duration-200 font-jost"
                >
                  {t}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <p className="text-[0.65rem] tracking-[0.2em] uppercase text-gold mb-6 font-jost">
            Contato
          </p>
          <div className="flex flex-col gap-4">
            {contacts.map((c) => (
              <div key={c.label}>
                <p className="text-[0.6rem] tracking-widest uppercase text-white/20 font-jost mb-0.5">
                  {c.label}
                </p>
                <p className="text-xs font-light text-white/40 font-jost">{c.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-center gap-3 pt-7">
        <p className="text-[0.7rem] text-white/20 font-light font-jost">
          © 2025 Márcia Castro Imóveis. Todos os direitos reservados.
        </p>
        <p className="text-[0.7rem] text-gold/60 font-light font-jost">CRECI 12345-F</p>
      </div>
    </footer>
  )
}
