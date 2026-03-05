import { useState } from 'react'
import { useActiveSection } from './hooks/useActiveSection'
import Loader from './components/Loader'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import Hero from './components/Hero'
import About from './components/About'
import Education from './components/Education'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Interests from './components/Interests'
import Achievements from './components/Achievements'
import Languages from './components/Languages'
import CtaBlock from './components/CtaBlock'
import Contact from './components/Contact'

function App() {
  const [loaderDone, setLoaderDone] = useState(false)
  const activeSection = useActiveSection()

  return (
    <>
      {!loaderDone && (
        <Loader onComplete={() => setLoaderDone(true)} />
      )}
      <div className={loaderDone ? 'app-content app-content-visible' : 'app-content'}>
        <Header activeSection={activeSection} />
        <main>
          <Hero />
          <About />
          <Education />
          <Projects />
          <Skills />
          <Interests />
          <Achievements />
          <Languages />
          <CtaBlock />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  )
}

export default App
