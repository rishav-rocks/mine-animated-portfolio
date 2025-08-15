import "./app.scss";
import Hero from "./components/Hero/Hero";
import Navbar from "./components/navbar/navbar";
import Sidebar from "./components/sidebar/sidebar";
import Parallax from "./components/parallax/parallax";
import Services from "./components/services/Services";
import Test from "./Test";
import Contact from "./components/contact/Contact";
import Portfolio from "./components/portfolio/Portfolio";
import Cursor from "./components/cursor/Cursor";

const App = () => {
  return (
    <div>
      <Cursor />
      <Sidebar />
      <section id="Homepage">
        <Navbar />
        <Hero />
      </section>
      <section id="Services">
        <Parallax type="services" />
      </section>
      <section>
        <Services />
      </section>
      <section id="Portfolio">
        <Parallax type="portfolio" />
      </section>
      <Portfolio />
      <section id="Contact">
        <Contact />
      </section>
      {/*<Test />*/}
    </div>
  );
};

export default App;
