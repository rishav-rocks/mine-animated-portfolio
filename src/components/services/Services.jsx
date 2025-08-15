import "./Services.scss";
import { animate, motion } from "framer-motion";

const variants = {
    initial: {
        x: -500,
        y: 100,
        opacity: 0,
    },
    animate: {
        x: 0,
        y: 0,
        opacity: 1,
        transition:{
            duration: 1,
            staggerChildren: 0.1,
        },
    },
};
        
    


const Services = () => {
  return (
    <motion.div className="services" variants={variants} initial="initial" whileInView="animate">
      <motion.div className="textContainer">
        <p>
          I focus on helping your brand grow <br /> and move forward
        </p>
        <hr />
      </motion.div>
      <motion.div className="titleContainer">
        <div className="title">
          <img src="/people.webp" alt="" />
          <h1>
            <motion.b whileHover={{color:"orange"}}>Unique</motion.b> Ideas
          </h1>
        </div>
        <div className="title">
          <h1>
            <motion.b whileHover={{color: "orange"}}>For Your</motion.b> Business.
          </h1>
          <button>WHAT WE DO?</button>
        </div>
      </motion.div>
      <motion.div className="listContainer">
        <motion.div className="box" whileHover={{ backgroundColor: "lightgray", color: "black" }}>
            <h2>Code-Inspired</h2>
            <p>I turn clean code into clean design. From pixel-perfect layouts to responsive experiences — I brand your business with modern, user-friendly interfaces.</p>
            <button>Explore Build</button>
        </motion.div>
                <motion.div className="box" whileHover={{ backgroundColor: "lightgray", color: "black" }}>
            <h2>UI/UX Focused</h2>
            <p>A great brand starts with a great interface. I design and develop interactive, responsive, and accessible front-end experiences that make your brand unforgettable.</p>
            <button>Explore Build</button>
        </motion.div>
         <motion.div className="box" whileHover={{ backgroundColor: "lightgray", color: "black" }}>
            <h2>Performance & Aesthetics</h2>
            <p>I believe in fast, beautiful, and functional. My branding work blends cutting-edge visuals with high-performance front-end development</p>
            <button>Explore Build</button>
        </motion.div>
         <motion.div className="box" whileHover={{ backgroundColor: "lightgray", color: "black" }}>
            <h2>Creative Developer Vibe</h2>
            <p>From HTML to WOW — I craft sleek, engaging, and performance-driven brand experiences that turn visitors into fans.</p>
            <button>Explore Build</button>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};
export default Services;
