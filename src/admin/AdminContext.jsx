import { createContext, useContext, useRef, useState } from 'react'

export const AdminContext = createContext(null)

export function AdminProvider({ children, set, token }) {
  return (
    <AdminContext.Provider value={{ set, token }}>
      {children}
    </AdminContext.Provider>
  )
}

/* ─── EImage: imagen reemplazable con upload a Cloudinary ────────
   Uso: <EImage section="hero" field="imagenFondo" src={hero.imagenFondo} alt="..." className="..." />

   - Sin contexto: renderiza <img> normal (sitio público)
   - Con contexto: botón "Cambiar imagen" → file picker → upload → URL guardada
──────────────────────────────────────────────────────────────── */
export function EImage({ section, field, src, alt, className, style, width, height, children }) {
  const ctx = useContext(AdminContext)
  const [status, setStatus] = useState('idle') // idle | uploading | error
  const inputRef = useRef(null)

  if (!ctx) return (
    <>
      <img src={src} alt={alt} className={className} style={style} width={width} height={height} />
      {children}
    </>
  )

  const handleFile = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    setStatus('uploading')

    const reader = new FileReader()
    reader.onload = async (ev) => {
      try {
        const res = await fetch('/api/upload', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${ctx.token}`,
          },
          body: JSON.stringify({ data: ev.target.result, section, field }),
        })

        if (!res.ok) throw new Error((await res.json()).error)

        const { url } = await res.json()
        ctx.set(section, field, url)
        setStatus('idle')
      } catch (err) {
        console.error('[EImage] upload error:', err.message)
        setStatus('error')
        setTimeout(() => setStatus('idle'), 3000)
      }
    }
    reader.readAsDataURL(file)

    // Resetear input para permitir seleccionar el mismo archivo de nuevo
    e.target.value = ''
  }

  return (
    <span className="relative block h-full">
      <img src={src} alt={alt} className={className} style={style} width={width} height={height} />
      {children}

      {/* Input de archivo oculto */}
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFile}
      />

      {/* Botón overlay */}
      <button
        onClick={() => status === 'idle' && inputRef.current?.click()}
        disabled={status === 'uploading'}
        className={`absolute top-2 left-2 flex items-center gap-1 backdrop-blur-sm border rounded-md px-2 py-1 text-xs font-semibold transition-colors shadow-sm ${
          status === 'uploading' ? 'bg-surface/80 border-outline-variant text-on-surface-variant cursor-wait'
          : status === 'error'   ? 'bg-error-container border-error text-on-error-container'
          :                        'bg-surface/90 border-outline-variant text-on-surface-variant hover:border-primary hover:text-primary'
        }`}
      >
        <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>
          {status === 'uploading' ? 'sync' : status === 'error' ? 'error' : 'image'}
        </span>
        {status === 'uploading' ? 'Subiendo…' : status === 'error' ? 'Error al subir' : 'Cambiar imagen'}
      </button>
    </span>
  )
}

/* ─── E: texto editable inline ───────────────────────────────────
   Uso en componentes del sitio:
     <E section="hero" field="titulo">{hero.titulo}</E>

   - Sin AdminContext (sitio normal): renderiza solo el texto
   - Con AdminContext (admin panel): texto + botón Editar inline
──────────────────────────────────────────────────────────────── */
/* onChange: para campos en arrays (p. ej. reseñas) — si está definido, reemplaza ctx.set(section,field) */
export function E({ section, field, children, textarea, onChange }) {
  const ctx = useContext(AdminContext)
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState('')

  if (!ctx) return <>{children}</>

  if (editing) {
    const finish = () => {
      if (onChange) onChange(draft)
      else ctx.set(section, field, draft)
      setEditing(false)
    }

    const doneBtn = (
      <button
        onClick={finish}
        className="inline-flex items-center gap-0.5 bg-primary text-on-primary rounded-md px-2 py-0.5 text-xs font-semibold shrink-0 shadow"
      >
        <span className="material-symbols-outlined" style={{ fontSize: '13px' }}>check</span>
        Listo
      </button>
    )

    if (textarea) {
      return (
        <span className="block w-full">
          <textarea
            autoFocus
            value={draft}
            onChange={e => setDraft(e.target.value)}
            rows={3}
            className="w-full border-2 border-primary rounded-lg px-3 py-2 bg-surface text-on-surface text-sm resize-y outline-none"
          />
          <span className="flex justify-end mt-1">{doneBtn}</span>
        </span>
      )
    }

    return (
      <span className="inline-flex items-center gap-2 flex-wrap">
        <input
          autoFocus
          type="text"
          value={draft}
          onChange={e => setDraft(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter') finish() }}
          className="border-2 border-primary rounded-lg px-2 py-1 bg-surface text-on-surface outline-none"
          style={{ minWidth: '200px', fontSize: 'inherit', fontWeight: 'inherit' }}
        />
        {doneBtn}
      </span>
    )
  }

  return (
    <span className="inline-flex items-center gap-1.5 flex-wrap">
      <span>{children}</span>
      <button
        onClick={() => { setDraft(String(children)); setEditing(true) }}
        className="inline-flex items-center gap-0.5 border border-outline-variant bg-surface/90 backdrop-blur-sm rounded-md px-1.5 py-0.5 text-xs font-semibold text-on-surface-variant hover:border-primary hover:text-primary transition-colors shrink-0 shadow-sm"
      >
        <span className="material-symbols-outlined" style={{ fontSize: '13px' }}>edit</span>
        Editar
      </button>
    </span>
  )
}
