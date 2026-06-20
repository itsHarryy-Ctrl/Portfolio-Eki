import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import ExperienceAndSkills from './components/ExperienceAndSkills'
import FeaturedWorks from './components/FeaturedWorks'
import Contact from './components/Contact'
import Footer from './components/Footer'
import SmoothScroll from './components/SmoothScroll'
import CustomCursor from './components/CustomCursor'

function App() {
  return (
    <div className="min-h-screen bg-cream selection:bg-gold selection:text-charcoal cursor-none">
      <SmoothScroll />
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <ExperienceAndSkills />
        <FeaturedWorks />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
