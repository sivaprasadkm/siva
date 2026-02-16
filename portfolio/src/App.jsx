import Navbar from "./views/Navbar";
import Hero from "./views/Hero";
import About from "./views/About";
import Skills from "./views/Skills";
import Projects from "./views/Projects";
import Contact from "./views/Contact";
import Footer from "./views/Footer";

/**
 * App - Main application component
 * 
 * Renders the primary layout structure with animated background elements
 * and navigation, followed by the main content sections including hero,
 * about, skills, projects, and contact information.
 * 
 * @component
 * @returns {JSX.Element} The main application container with all sections
 */
function App() {
  return (
    <div className="premium-shell">
      <div className="animated-gradient-bg" />
      <div className="ambient-grid" />
      <Navbar />
      <main className="premium-main animate-pageFade">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
