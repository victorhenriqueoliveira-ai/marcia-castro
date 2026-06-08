import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function PropertyNotFound() {
  return (
    <main>
      <Navbar />
      <section className="pt-40 pb-24 px-8 md:px-24 text-center">
        <p className="text-xs tracking-[0.25em] uppercase text-gold font-jost mb-4">404</p>
        <h1 className="font-cormorant font-light text-4xl md:text-5xl text-dark mb-4">
          Imóvel não encontrado
        </h1>
        <p className="text-sm text-text-mid font-jost mb-8 max-w-md mx-auto">
          O imóvel que você procura não está mais disponível ou o endereço está incorreto.
        </p>
        <Link
          href="/imoveis"
          className="inline-block text-xs tracking-widest uppercase text-gold border border-gold px-6 py-3 hover:bg-gold hover:text-white transition-all duration-200 font-jost"
        >
          Ver todos os imóveis
        </Link>
      </section>
      <Footer />
    </main>
  )
}
