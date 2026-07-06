'use client'
import { useState, useEffect } from 'react'
import { Menu, X, Phone } from 'lucide-react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', h)
    return () => window.removeEventListener('scroll', h)
  }, [])
  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-brand-bg/95 backdrop-blur-md border-b border-brand-gold/10' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-brand-gold flex items-center justify-center">
            <Phone className="w-4 h-4 text-brand-bg" />
          </div>
          <span className="font-black text-xl text-gradient-gold">AXON AI</span>
          <span className="text-xs text-gray-500 ml-1 hidden sm:block">for Dental</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          {['How It Works','Results','Pricing'].map(l => (
            <a key={l} href={`#${l.toLowerCase().replace(/ /g,'-')}`} className="text-sm text-gray-400 hover:text-white transition">{l}</a>
          ))}
        </div>
        <a href="#cta" className="hidden md:block bg-brand-gold text-brand-bg font-bold text-sm px-5 py-2.5 rounded-xl hover:bg-brand-gold/90 transition animate-pulse-gold">Book Demo</a>
        <button onClick={() => setOpen(!open)} className="md:hidden text-white">{open ? <X /> : <Menu />}</button>
      </div>
      {open && (
        <div className="md:hidden bg-brand-surface border-t border-brand-gold/10 px-4 py-4 space-y-3">
          {['How It Works','Results','Pricing'].map(l => (
            <a key={l} href={`#${l.toLowerCase().replace(/ /g,'-')}`} onClick={() => setOpen(false)} className="block text-sm text-gray-400 hover:text-white transition">{l}</a>
          ))}
          <a href="#cta" className="block bg-brand-gold text-brand-bg font-bold text-sm px-5 py-2.5 rounded-xl text-center">Book Demo</a>
        </div>
      )}
    </nav>
  )
}