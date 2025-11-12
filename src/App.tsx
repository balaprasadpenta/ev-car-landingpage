import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import About from "./components/About"
import Services from "./components/Services"
import Features from "./components/Features"
import Testimonials from "./components/Testimonials"

const App = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Features />
      <Testimonials />
    </div>
  )
}

export default App