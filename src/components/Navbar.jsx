import { useState } from 'react'

const links = [
  { label: 'Productos', href: '#productos' },
  { label: 'Proceso', href: '#nosotros' },
  { label: 'Galería', href: '#galeria' },
  { label: 'Reseñas', href: '#resenas' },
  { label: 'Contacto', href: '#contacto' },
]

export default function Navbar({ negocio }) {
  const [open, setOpen] = useState(false)
  const wa = negocio.whatsapp?.replace(/\D/g, '') || ''
  const waHref = wa ? `https://wa.me/${wa}` : 'https://wa.me/'

  return (
    <header className="fixed top-0 w-full z-50 bg-surface/90 backdrop-blur border-b border-outline-variant/30">
      <div className="max-w-7xl mx-auto px-6 h-16 flex justify-between items-center">
        <a href="#inicio" className="font-serif text-xl font-semibold text-primary">
          {negocio.nombre}
        </a>
        <nav className="hidden md:flex gap-8">
          {links.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              className={
                i === 0
                  ? 'min-h-[44px] flex items-center text-sm font-semibold text-primary border-b-2 border-primary'
                  : 'min-h-[44px] flex items-center text-sm text-on-surface-variant hover:text-primary'
              }
            >
              {l.label}
            </a>
          ))}
        </nav>
        <a href="#productos" className="hidden md:inline-flex min-h-[44px] items-center bg-primary text-on-primary px-5 py-2 rounded-lg text-sm font-semibold">
          Ver del día
        </a>
        <button type="button" className="md:hidden w-11 h-11 flex flex-col justify-center gap-1" onClick={() => setOpen(!open)} aria-expanded={open}>
          <span className="h-0.5 bg-primary w-5" style={{ transform: open ? 'rotate(45deg) translateY(6px)' : '' }} />
          <span className="h-0.5 bg-primary w-5" style={{ opacity: open ? 0 : 1 }} />
          <span className="h-0.5 bg-primary w-5" style={{ transform: open ? 'rotate(-45deg) translateY(-6px)' : '' }} />
        </button>
      </div>
      {open && (
        <div className="md:hidden px-4 pb-4 bg-surface border-t">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block py-3 text-on-surface">
              {l.label}
            </a>
          ))}
          <a href={waHref} target="_blank" rel="noopener noreferrer" className="block text-center bg-[#25D366] text-white py-3 rounded-xl font-bold mt-2">
            WhatsApp
          </a>
        </div>
      )}
    </header>
  )
}
