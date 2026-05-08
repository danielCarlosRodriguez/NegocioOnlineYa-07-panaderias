import { useContent } from './hooks/useContent'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Servicios from './components/Servicios'
import Nosotros from './components/Nosotros'
import Galeria from './components/Galeria'
import Resenas from './components/Resenas'
import Contacto from './components/Contacto'
import Footer from './components/Footer'
import WhatsAppFAB from './components/WhatsAppFAB'

export default function App() {
  const content = useContent()

  return (
    <>
      <Navbar negocio={content.negocio} />
      <main className="pt-16">
        <Hero hero={content.hero} />
        <Servicios servicios={content.servicios} />
        <Nosotros nosotros={content.nosotros} />
        <Galeria galeria={content.galeria} />
        <Resenas resenas={content.resenas} />
        <Contacto contacto={content.contacto} negocio={content.negocio} />
      </main>
      <Footer negocio={content.negocio} footer={content.footer} />
      <WhatsAppFAB whatsapp={content.negocio.whatsapp} />
    </>
  )
}
