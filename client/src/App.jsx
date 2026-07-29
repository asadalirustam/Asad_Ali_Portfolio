import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import SmoothScroll from './components/animations/SmoothScroll';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Education from './sections/Education';
import Contact from './sections/Contact';

function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <SmoothScroll>
          <div className="grain-overlay">
            <Navbar />
            <main>
              <Hero />
              <About />
              <Skills />
              <Projects />
              <Education />
              <Contact />
            </main>
            <Footer />
          </div>
        </SmoothScroll>
      </ToastProvider>
    </ThemeProvider>
  );
}

export default App;
