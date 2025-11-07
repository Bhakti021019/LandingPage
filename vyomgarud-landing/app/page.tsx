import Hero from './components/Hero'
import About from './components/About'
import Capabilities from './components/Capabilities'
import Highlights from './components/Highlights'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Navbar from './components/Navbar'

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Capabilities />
      <Highlights />
      <Contact />
      <Footer />
    </main>
  )
}
