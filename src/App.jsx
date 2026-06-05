import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import SobreMi from './components/SobreMi/SobreMi'
import Skills from './components/Skills/Skills'
import Proyectos from './components/Proyectos/Proyectos'
import Contacto from './components/Contacto/Contacto'
import Footer from './components/Footer/Footer'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <SobreMi />
        <Skills />
        <Proyectos />
        <Contacto />
      </main>
      <Footer />
    </>
  )
}

export default App
