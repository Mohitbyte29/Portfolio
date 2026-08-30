import Navbar from "./layout/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Projects from "./sections/Projects";
import Skills from "./sections/Skills";
import  Testimonials from "./sections/Testimonials";
import Contact from "./sections/Contact";
import Footer from "./layout/Footer";

function App() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        {/*<Projects />
        <Testimonials />
        <Contact /> */}
      </main>
      {/* <Footer /> */}
    </div>
  );
}

export default App;