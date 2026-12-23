import Navbar from "../navbar";
import Hero from "../hero";
import About from "../about";
import Experience from "../experience";
import Projects from "../project";
import Skills from "../skill";
import Education from "../education";
import Footer from "../footer";

function App() {
  return (
    <>
      <div className="top">
        <Navbar />
        <Hero />
      </div>
      <main>
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Education />
      </main>
      <Footer />
    </>
  );
}

export default App;
