'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const links = [
    { href: '/imoveis', label: 'Imóveis' },
    { href: '/#servicos', label: 'Serviços' },
    { href: '/#sobre', label: 'Sobre' },
    { href: '/#contato', label: 'Contato' },
  ]

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between transition-all duration-300 ${
        scrolled ? 'py-4 shadow-sm' : 'py-6'
      } px-8 md:px-16 bg-warm-white/90 backdrop-blur-md border-b border-gold/20`}
    >
      {/* Logo */}
      <Link href="/" className="font-cormorant text-2xl font-medium tracking-wide text-dark">
        Márcia Castro<span className="text-gold">.</span>
      </Link>

      {/* Desktop links */}
      <ul className="hidden md:flex gap-10 list-none">
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="text-xs font-jost tracking-widest uppercase text-text-mid hover:text-gold transition-colors duration-200"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <Link
        href="/#contato"
        className="hidden md:inline-block text-xs tracking-widest uppercase text-gold border border-gold px-5 py-2 hover:bg-gold hover:text-white transition-all duration-200"
      >
        Fale Conosco
      </Link>

      {/* Mobile menu button */}
      <button
        className="md:hidden flex flex-col gap-1.5 p-2"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Menu"
      >
        <span className={`block w-6 h-px bg-dark transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
        <span className={`block w-6 h-px bg-dark transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
        <span className={`block w-6 h-px bg-dark transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
      </button>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="absolute top-full left-0 right-0 bg-warm-white border-b border-gold/20 py-6 flex flex-col items-center gap-6 md:hidden">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="text-xs tracking-widest uppercase text-text-mid hover:text-gold transition-colors"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/#contato"
            onClick={() => setMenuOpen(false)}
            className="text-xs tracking-widest uppercase text-gold border border-gold px-5 py-2"
          >
            Fale Conosco
          </Link>
        </div>
      )}
    </nav>
  )
}
