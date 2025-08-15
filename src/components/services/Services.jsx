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
            <h2>Branding</h2>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed eligendi esse blanditiis at sit reprehenderit voluptatibus sequi in? Voluptate repellat enim accusamus nemo. Excepturi maxime temporibus eius, quasi dicta adipisci?</p>
            <button>Go</button>
        </motion.div>
                <motion.div className="box" whileHover={{ backgroundColor: "lightgray", color: "black" }}>
            <h2>Branding</h2>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed eligendi esse blanditiis at sit reprehenderit voluptatibus sequi in? Voluptate repellat enim accusamus nemo. Excepturi maxime temporibus eius, quasi dicta adipisci?</p>
            <button>Go</button>
        </motion.div>
         <motion.div className="box" whileHover={{ backgroundColor: "lightgray", color: "black" }}>
            <h2>Branding</h2>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed eligendi esse blanditiis at sit reprehenderit voluptatibus sequi in? Voluptate repellat enim accusamus nemo. Excepturi maxime temporibus eius, quasi dicta adipisci?</p>
            <button>Go</button>
        </motion.div>
         <motion.div className="box" whileHover={{ backgroundColor: "lightgray", color: "black" }}>
            <h2>Branding</h2>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed eligendi esse blanditiis at sit reprehenderit voluptatibus sequi in? Voluptate repellat enim accusamus nemo. Excepturi maxime temporibus eius, quasi dicta adipisci?</p>
            <button>Go</button>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};
export default Services;
