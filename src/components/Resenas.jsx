import { E, EImage } from '../admin/AdminContext'

export default function Resenas({ resenas }) {
  return (
    <section id="resenas" className="py-16 md:py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-8 order-2 md:order-1">
          <div className="relative">
            <span className="material-symbols-outlined text-6xl text-primary-fixed-dim absolute -top-8 -left-4 opacity-40">format_quote</span>
            <blockquote className="font-serif text-2xl text-on-surface italic leading-relaxed pl-4">
              &ldquo;
              <E section="resenas" field="cita1Texto" textarea>{resenas.cita1Texto}</E>
              &rdquo;
            </blockquote>
            <p className="mt-4 font-semibold text-on-surface">
              <E section="resenas" field="cita1Nombre">{resenas.cita1Nombre}</E>
            </p>
            <p className="text-sm text-on-surface-variant">
              <E section="resenas" field="cita1Subtitulo">{resenas.cita1Subtitulo}</E>
            </p>
          </div>
          <div className="pl-6 border-l-4 border-secondary-fixed">
            <blockquote className="text-on-surface-variant italic leading-relaxed">
              &ldquo;
              <E section="resenas" field="cita2Texto" textarea>{resenas.cita2Texto}</E>
              &rdquo;
            </blockquote>
            <p className="mt-3 font-semibold text-on-surface">
              <E section="resenas" field="cita2Nombre">{resenas.cita2Nombre}</E>
            </p>
          </div>
        </div>
        <div className="order-1 md:order-2 aspect-square rounded-2xl overflow-hidden">
          <EImage
            section="resenas"
            field="imagenLateral"
            src={resenas.imagenLateral}
            alt=""
            width="600"
            height="600"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  )
}
