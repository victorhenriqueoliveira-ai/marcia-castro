import type { Metadata } from 'next'
import { Cormorant_Garamond, Jost } from 'next/font/google'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const jost = Jost({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-jost',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Márcia Castro Imóveis | Imóveis Premium',
  description:
    'Especialistas em imóveis residenciais e comerciais há mais de 15 anos. Encontre o imóvel dos seus sonhos com a Márcia Castro Imóveis.',
  keywords: 'imóveis, apartamentos, casas, venda, locação, São Paulo, imobiliária',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className={`${cormorant.variable} ${jost.variable} font-jost antialiased`}>
        {children}
      </body>
    </html>
  )
}
