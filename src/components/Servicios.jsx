import { useContext } from 'react'
import { E, EImage, AdminContext } from '../admin/AdminContext'

const KEYS = ['imagen1', 'imagen2', 'imagen3']

export default function Servicios({ servicios, setServicioItem }) {
  const ctx = useContext(AdminContext)
  const items = servicios.items || []
  return (
    <section id="productos" className="py-16 md:py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <h2 className="font-serif text-3xl text-on-surface mb-2">
              <E section="servicios" field="titulo">{servicios.titulo}</E>
            </h2>
            <p className="text-on-surface-variant max-w-xl">
              <E section="servicios" field="intro" textarea>{servicios.intro}</E>
            </p>
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {items.map((p, i) => {
            const k = KEYS[i]
            const src = k ? servicios[k] : ''
            return (
              <div key={i} className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all group">
                <div className="aspect-[4/3] overflow-hidden relative">
                  {k ? (
                    <EImage
                      section="servicios"
                      field={k}
                      src={src}
                      alt=""
                      width="600"
                      height="450"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : null}
                  <span className={`absolute top-3 right-3 text-xs font-semibold px-3 py-1 rounded-full ${p.badgeClass || ''}`}>
                    <E onChange={setServicioItem ? (v) => setServicioItem(i, 'badge', v) : undefined}>{p.badge}</E>
                  </span>
                  {ctx && setServicioItem ? (
                    <p className="absolute bottom-2 left-2 right-2 text-[10px] bg-black/55 text-white rounded px-2 py-1">
                      Clases badge: <E onChange={(v) => setServicioItem(i, 'badgeClass', v)}>{p.badgeClass}</E>
                    </p>
                  ) : null}
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-serif text-lg text-on-surface">
                      <E onChange={setServicioItem ? (v) => setServicioItem(i, 'titulo', v) : undefined}>{p.titulo}</E>
                    </h3>
                    <span className="text-primary font-bold text-sm">
                      <E onChange={setServicioItem ? (v) => setServicioItem(i, 'precio', v) : undefined}>{p.precio}</E>
                    </span>
                  </div>
                  <p className="text-sm text-on-surface-variant mb-4">
                    <E onChange={setServicioItem ? (v) => setServicioItem(i, 'texto', v) : undefined} textarea>{p.texto}</E>
                  </p>
                  <button type="button" className="w-full py-2.5 rounded-lg border border-outline/30 text-sm font-semibold text-on-surface-variant hover:bg-secondary-fixed transition-colors min-h-[44px]">
                    Consultar disponibilidad
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
