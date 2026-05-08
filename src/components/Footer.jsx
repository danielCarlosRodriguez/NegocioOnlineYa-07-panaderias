import { E } from '../admin/AdminContext'

const y = new Date().getFullYear()

export default function Footer({ negocio, footer }) {
  return (
    <footer className="py-10 px-6 bg-surface-container-highest border-t border-outline-variant/30 text-center text-sm text-on-surface-variant">
      <p className="font-serif text-primary font-semibold mb-2">{negocio.nombre}</p>
      <p>
        © {y} ·{' '}
        <E section="footer" field="sufijo">{footer.sufijo}</E>
      </p>
    </footer>
  )
}
