import { useState } from 'react'
import { E } from '../admin/AdminContext'

const initialForm = { nombre: '', email: '', telefono: '', mensaje: '' }

export default function Contacto({ contacto, negocio }) {
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState('idle')
  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }))
  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      if (!res.ok) throw new Error()
      setStatus('success')
      setForm(initialForm)
    } catch {
      setStatus('error')
    }
  }
  const inputClass =
    'w-full bg-surface-container-lowest border-2 border-outline-variant rounded-lg px-3 py-2.5 text-[16px] focus:border-primary focus:ring-0 outline-none'
  const tel = `tel:${negocio.telefono.replace(/\s/g, '')}`

  return (
    <section id="contacto" className="py-16 md:py-24 bg-surface-container-low px-6">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 bg-surface-container-lowest p-8 rounded-2xl border border-outline-variant/30">
          <h2 className="font-serif text-2xl text-on-surface mb-6">
            <E section="contacto" field="tituloLateral">{contacto.tituloLateral}</E>
          </h2>
          <div className="space-y-6 text-on-surface-variant text-sm">
            <div className="flex gap-3">
              <span className="material-symbols-outlined text-primary">location_on</span>
              <div>
                <p className="font-semibold text-on-surface">Dirección</p>
                <p>
                  {negocio.direccion}
                  {negocio.direccionLinea2 ? (
                    <>
                      <br />
                      {negocio.direccionLinea2}
                    </>
                  ) : null}
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="material-symbols-outlined text-primary">schedule</span>
              <div>
                <p className="font-semibold text-on-surface">Horario</p>
                <p>{negocio.horario1}</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="material-symbols-outlined text-primary">call</span>
              <a href={tel} className="font-semibold text-primary">
                {negocio.telefono}
              </a>
            </div>
          </div>
        </div>
        <div className="lg:col-span-7">
          {status === 'success' ? (
            <div className="bg-surface-container-lowest p-8 rounded-xl text-center border">
              <p className="font-semibold text-on-surface mb-2">¡Gracias!</p>
              <button type="button" onClick={() => setStatus('idle')} className="text-primary underline text-sm">
                Enviar otro
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 bg-surface-container-lowest p-8 rounded-2xl border border-outline-variant/30">
              <h3 className="font-serif text-xl text-on-surface mb-2">
                <E section="contacto" field="tituloForm">{contacto.tituloForm}</E>
              </h3>
              <input name="nombre" value={form.nombre} onChange={handleChange} required placeholder="Nombre" className={inputClass} />
              <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="Email" className={inputClass} />
              <input name="telefono" value={form.telefono} onChange={handleChange} placeholder="Teléfono" className={inputClass} />
              <textarea name="mensaje" value={form.mensaje} onChange={handleChange} required rows={4} placeholder="Mensaje" className={`${inputClass} resize-none`} />
              {status === 'error' && <p className="text-error text-sm">Error al enviar.</p>}
              <button type="submit" disabled={status === 'loading'} className="w-full min-h-[44px] bg-primary text-on-primary font-bold rounded-lg py-3 disabled:opacity-60">
                {status === 'loading' ? 'Enviando...' : 'Enviar'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
