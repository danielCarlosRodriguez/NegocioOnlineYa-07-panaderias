import { useContext } from 'react'
import { E, EImage, AdminContext } from '../admin/AdminContext'

export default function Nosotros({ nosotros, setPaso }) {
  const ctx = useContext(AdminContext)
  const pasos = nosotros.pasos || []

  return (
    <section id="nosotros" className="py-16 md:py-24 bg-surface-container overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 text-center mb-12">
        <h2 className="font-serif text-3xl text-on-surface mb-2">
          <E section="nosotros" field="titulo">{nosotros.titulo}</E>
        </h2>
        <p className="text-on-surface-variant max-w-2xl mx-auto">
          <E section="nosotros" field="subtitulo" textarea>{nosotros.subtitulo}</E>
        </p>
      </div>
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
          <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-lg -rotate-1">
            <EImage
              section="nosotros"
              field="imagen1"
              src={nosotros.imagen1}
              alt=""
              width="500"
              height="625"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="space-y-4 translate-y-6">
            <div className="aspect-square rounded-2xl overflow-hidden shadow-lg rotate-2">
              <EImage
                section="nosotros"
                field="imagen2"
                src={nosotros.imagen2}
                alt=""
                width="400"
                height="400"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
        <div className="lg:col-span-5 space-y-8">
          {pasos.map((s, idx) => (
            <div key={idx}>
              <div className="flex gap-4">
                <div className={`w-12 h-12 rounded-full shrink-0 flex items-center justify-center ${s.colorClass || ''}`}>
                  <span className="material-symbols-outlined text-xl">{s.icono}</span>
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="font-serif text-lg text-on-surface mb-1">
                    <E onChange={setPaso ? (v) => setPaso(idx, 'titulo', v) : undefined}>{s.titulo}</E>
                  </h4>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    <E onChange={setPaso ? (v) => setPaso(idx, 'texto', v) : undefined} textarea>{s.texto}</E>
                  </p>
                </div>
              </div>
              {ctx && setPaso ? (
                <p className="text-[10px] text-on-surface-variant mt-2 pl-16 opacity-90">
                  Icono Material:{' '}
                  <E onChange={(v) => setPaso(idx, 'icono', v)}>{s.icono}</E>
                  {' · '}
                  Clases Tailwind fondo/icono:
                  {' '}
                  <E onChange={(v) => setPaso(idx, 'colorClass', v)}>{s.colorClass}</E>
                </p>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
