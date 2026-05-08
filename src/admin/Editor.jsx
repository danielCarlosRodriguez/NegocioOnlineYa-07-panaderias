import { useState } from 'react'
import { AdminProvider } from './AdminContext'
import Hero from '../components/Hero'
import Servicios from '../components/Servicios'
import Nosotros from '../components/Nosotros'
import Galeria from '../components/Galeria'
import Resenas from '../components/Resenas'
import Contacto from '../components/Contacto'
import Footer from '../components/Footer'

const SECTIONS = [
  { id: 'negocio', label: 'Datos del negocio', icon: 'store', desc: 'Marca y contacto' },
  { id: 'hero', label: 'Principal', icon: 'auto_awesome', desc: 'Banner' },
  { id: 'servicios', label: 'Productos', icon: 'bakery_dining', desc: 'Tarjetas con fotos' },
  { id: 'nosotros', label: 'Proceso', icon: 'schedule', desc: 'Pasos e imágenes' },
  { id: 'galeria', label: 'Galería', icon: 'photo_library', desc: 'Dos fotos' },
  { id: 'resenas', label: 'Reseñas', icon: 'format_quote', desc: 'Citados e imagen' },
  { id: 'contacto', label: 'Contacto', icon: 'contact_mail', desc: 'Títulos y formulario' },
  { id: 'footer', label: 'Pie', icon: 'article', desc: 'Línea final' },
]

function Editable({ value, onChange, className = '', textarea, hint }) {
  const [editing, setEditing] = useState(false)
  const editBtn = (
    <button type="button" onClick={() => setEditing(true)} className="inline-flex items-center gap-0.5 border border-outline-variant bg-surface/90 rounded-md px-1.5 py-0.5 text-xs font-semibold text-on-surface-variant hover:border-primary hover:text-primary transition-colors shrink-0 ml-2 shadow-sm">
      <span className="material-symbols-outlined" style={{ fontSize: '13px' }}>edit</span>
      Editar
    </button>
  )
  const doneBtn = (
    <button type="button" onClick={() => setEditing(false)} className="inline-flex items-center gap-0.5 border border-primary bg-primary text-on-primary rounded-md px-2 py-0.5 text-xs font-semibold shrink-0">
      <span className="material-symbols-outlined" style={{ fontSize: '13px' }}>check</span>
      Listo
    </button>
  )
  if (editing) {
    if (textarea) {
      return (
        <div className="w-full">
          <textarea autoFocus value={value} onChange={e => onChange(e.target.value)} rows={3} className="w-full border-2 border-primary rounded-lg px-3 py-2 bg-surface text-on-surface text-sm resize-y outline-none" />
          {hint && <p className="text-xs text-on-surface-variant/70 mt-1">{hint}</p>}
          <div className="flex justify-end mt-1.5">{doneBtn}</div>
        </div>
      )
    }
    return (
      <span className="inline-flex items-center gap-2 flex-wrap">
        <input autoFocus type="text" value={value} onChange={e => onChange(e.target.value)} className={`border-2 border-primary rounded-lg px-2 py-1 bg-surface text-on-surface outline-none ${className}`} style={{ minWidth: '200px' }} onKeyDown={e => { if (e.key === 'Enter') setEditing(false) }} />
        {doneBtn}
      </span>
    )
  }
  return (
    <span className={`inline-flex items-center gap-1 flex-wrap ${className}`}>
      <span>{value}</span>
      {editBtn}
    </span>
  )
}

function NegocioView({ data, set }) {
  return (
    <div className="space-y-4 max-w-2xl">
      <div className="rounded-xl border border-outline-variant overflow-hidden">
        <div className="bg-surface/80 backdrop-blur-sm px-6 py-3 flex items-center justify-between border-b border-outline-variant/20">
          <Editable value={data.nombre} onChange={v => set('nombre', v)} className="text-lg font-bold text-primary" />
          <span className="text-xs text-on-surface-variant bg-surface-container px-3 py-1 rounded-full">Navbar · pie</span>
        </div>
        <div className="p-6 bg-surface-container-low/30">
          <p className="text-xs text-on-surface-variant mb-3 font-semibold uppercase tracking-widest">Teléfonos</p>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-2 text-sm text-on-surface">
              <span className="material-symbols-outlined text-primary text-base">call</span>
              <Editable value={data.telefono} onChange={v => set('telefono', v)} hint="+598 99 000 000" />
            </div>
            <div className="flex items-center gap-2 text-sm text-on-surface">
              <span className="material-symbols-outlined text-[#25D366] text-base">chat</span>
              <Editable value={data.whatsapp} onChange={v => set('whatsapp', v)} hint="59899000000" />
            </div>
          </div>
        </div>
      </div>
      <div className="rounded-xl border border-outline-variant p-6 bg-surface-container-lowest space-y-3">
        <p className="text-xs text-on-surface-variant font-semibold uppercase tracking-widest">Ubicación</p>
        <Editable value={data.direccion} onChange={v => set('direccion', v)} />
        <Editable value={data.direccionLinea2 || ''} onChange={v => set('direccionLinea2', v)} hint="Opcional" />
        <Editable value={data.mapLink} onChange={v => set('mapLink', v)} hint="Google Maps URL" />
      </div>
      <div className="rounded-xl border border-outline-variant p-6 bg-surface-container-lowest space-y-3">
        <Editable value={data.horario1} onChange={v => set('horario1', v)} hint="Ej: Lun–sáb …" />
        <Editable value={data.horario2} onChange={v => set('horario2', v)} />
        <Editable value={data.horario3} onChange={v => set('horario3', v)} />
      </div>
      <div className="rounded-xl border border-outline-variant p-6 bg-surface-container-lowest space-y-3">
        <Editable value={data.instagram} onChange={v => set('instagram', v)} />
        <Editable value={data.instagramHandle} onChange={v => set('instagramHandle', v)} hint="@marca" />
      </div>
    </div>
  )
}

export default function Editor({ content: initial, token, onLogout }) {
  const [content, setContent] = useState(initial)
  const [active, setActive] = useState('negocio')
  const [status, setStatus] = useState('idle')
  const isDirty = JSON.stringify(content) !== JSON.stringify(initial)
  const activeSection = SECTIONS.find(s => s.id === active)

  const set = (section, field, value) =>
    setContent(prev => ({ ...prev, [section]: { ...prev[section], [field]: value } }))

  const setServicioItem = (idx, field, value) =>
    setContent(prev => {
      const items = [...prev.servicios.items]
      items[idx] = { ...items[idx], [field]: value }
      return { ...prev, servicios: { ...prev.servicios, items } }
    })

  const setPaso = (idx, field, value) =>
    setContent(prev => {
      const pasos = [...prev.nosotros.pasos]
      pasos[idx] = { ...pasos[idx], [field]: value }
      return { ...prev, nosotros: { ...prev.nosotros, pasos } }
    })

  const handleSave = async () => {
    setStatus('saving')
    try {
      const res = await fetch('/api/content', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(content),
      })
      if (res.status === 401) { onLogout(); return }
      if (!res.ok) throw new Error()
      setStatus('saved')
      setTimeout(() => setStatus('idle'), 2500)
    } catch {
      setStatus('error')
      setTimeout(() => setStatus('idle'), 3000)
    }
  }

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <nav className="hidden md:flex w-64 shrink-0 flex-col border-r border-outline-variant/20 bg-surface-container-low h-screen">
        <div className="px-6 py-5 border-b border-outline-variant/10">
          <p className="font-bold text-primary text-base leading-tight">{content.negocio.nombre}</p>
          <p className="text-xs text-on-surface-variant mt-0.5">Administración</p>
        </div>
        <div className="flex flex-col gap-0.5 p-3 flex-grow overflow-y-auto">
          {SECTIONS.map(s => (
            <button key={s.id} type="button" onClick={() => setActive(s.id)} className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all text-left w-full ${active === s.id ? 'bg-secondary-container text-on-secondary-container' : 'text-on-surface-variant hover:bg-surface-variant/40'}`}>
              <span className="material-symbols-outlined text-xl">{s.icon}</span>
              {s.label}
            </button>
          ))}
        </div>
        <div className="p-4 border-t border-outline-variant/10">
          <button type="button" onClick={onLogout} className="flex items-center gap-2 text-xs text-on-surface-variant hover:text-on-surface transition-colors">
            <span className="material-symbols-outlined text-base">logout</span>
            Cerrar sesión
          </button>
        </div>
      </nav>
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="shrink-0 px-8 py-5 border-b border-outline-variant/20 bg-surface/80 backdrop-blur-md flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-primary leading-tight">{activeSection.label}</h1>
            <p className="text-xs text-on-surface-variant mt-0.5">{activeSection.desc}</p>
          </div>
          <div className="flex items-center gap-4">
            {isDirty && <span className="text-xs text-on-surface-variant hidden sm:block">Sin guardar</span>}
            <button type="button" onClick={handleSave} disabled={status === 'saving' || (!isDirty && status === 'idle')} className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all disabled:opacity-40 ${status === 'saved' ? 'bg-secondary-container text-on-secondary-container' : status === 'error' ? 'bg-error-container text-on-error-container' : isDirty ? 'bg-primary text-on-primary hover:opacity-90 shadow-sm' : 'bg-surface-container text-on-surface-variant cursor-default'}`}>
              <span className="material-symbols-outlined text-base">{status === 'saving' ? 'sync' : status === 'saved' ? 'check_circle' : status === 'error' ? 'error' : 'save'}</span>
              {status === 'saving' ? 'Guardando…' : status === 'saved' ? 'Guardado' : status === 'error' ? 'Error' : 'Guardar'}
            </button>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto p-8">
          {active === 'negocio' && <NegocioView data={content.negocio} set={(f, v) => set('negocio', f, v)} />}
          {active === 'hero' && (
            <AdminProvider set={set} token={token}>
              <div className="rounded-xl border border-outline-variant/30 overflow-hidden shadow-sm">
                <Hero hero={content.hero} />
              </div>
            </AdminProvider>
          )}
          {active === 'servicios' && (
            <AdminProvider set={set} token={token}>
              <Servicios servicios={content.servicios} setServicioItem={setServicioItem} />
            </AdminProvider>
          )}
          {active === 'nosotros' && (
            <AdminProvider set={set} token={token}>
              <Nosotros nosotros={content.nosotros} setPaso={setPaso} />
            </AdminProvider>
          )}
          {active === 'galeria' && (
            <AdminProvider set={set} token={token}>
              <Galeria galeria={content.galeria} />
            </AdminProvider>
          )}
          {active === 'resenas' && (
            <AdminProvider set={set} token={token}>
              <Resenas resenas={content.resenas} />
            </AdminProvider>
          )}
          {active === 'contacto' && (
            <AdminProvider set={set} token={token}>
              <Contacto contacto={content.contacto} negocio={content.negocio} />
            </AdminProvider>
          )}
          {active === 'footer' && (
            <AdminProvider set={set} token={token}>
              <Footer negocio={content.negocio} footer={content.footer} />
            </AdminProvider>
          )}
        </main>
      </div>
    </div>
  )
}
