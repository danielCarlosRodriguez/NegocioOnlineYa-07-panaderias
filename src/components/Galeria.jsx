import { E, EImage } from '../admin/AdminContext'

const KEYS = ['imagen1', 'imagen2']

export default function Galeria({ galeria }) {
  return (
    <section id="galeria" className="py-12 bg-surface-container-low">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="font-serif text-2xl text-center text-on-surface mb-8">
          <E section="galeria" field="titulo">{galeria.titulo}</E>
        </h2>
        <div className="grid md:grid-cols-2 gap-4">
          {KEYS.map((field) => (
            <div key={field} className="aspect-video rounded-xl overflow-hidden">
              <EImage
                section="galeria"
                field={field}
                src={galeria[field]}
                alt=""
                width="900"
                height="500"
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
