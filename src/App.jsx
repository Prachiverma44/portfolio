import Nav from './components/Nav/Nav'
import Hero from './components/Hero/Hero'
import Why from './components/Why/Why'
import About from './components/About/About'

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Why />
        <About />
      </main>
    </>
  )
}