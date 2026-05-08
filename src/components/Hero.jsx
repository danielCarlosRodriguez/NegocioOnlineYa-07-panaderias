import { E, EImage } from '../admin/AdminContext'

export default function Hero({ hero }) {
  return (
    <section id="inicio" className="relative min-h-[100svh] flex items-center overflow-hidden pt-16">
      <div className="absolute inset-0">
        <EImage
          section="hero"
          field="imagenFondo"
          src={hero.imagenFondo}
          alt=""
          width="1920"
          height="1080"
          className="w-full h-full object-cover"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/40 to-transparent pointer-events-none" />
        </EImage>
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full py-16">
        <div className="max-w-2xl">
          <span className="inline-block px-4 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed text-xs font-semibold uppercase tracking-wider mb-4">
            <E section="hero" field="badge">{hero.badge}</E>
          </span>
          <h1 className="font-serif text-4xl md:text-5xl text-on-surface mb-4">
            <E section="hero" field="titulo">{hero.titulo}</E>
          </h1>
          <p className="text-lg text-on-surface-variant mb-8 max-w-lg">
            <E section="hero" field="descripcion" textarea>{hero.descripcion}</E>
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#productos" className="inline-flex min-h-[44px] items-center justify-center bg-primary text-on-primary px-8 py-3 rounded-lg font-semibold text-sm shadow-md">
              Ver hornada de hoy
            </a>
            <a href="#nosotros" className="inline-flex min-h-[44px] items-center justify-center bg-surface/50 backdrop-blur border border-outline/30 text-primary px-8 py-3 rounded-lg font-semibold text-sm">
              Nuestro proceso
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
