import Nav from './components/Nav/Nav'
import Hero from './components/Hero/Hero'
import Why from './components/Why/Why'
import About from './components/About/About'
import Stack from './components/Stack/Stack'
import Projects from './components/Projects/Projects'
import Contact from './components/Contact/Contact'

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Why />
        <About />
        <Stack />
        <Projects />
        <Contact />
      </main>
    </>
  )
}