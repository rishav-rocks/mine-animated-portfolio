import "./portfolio.scss";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";

const items = [
  {
    id: 1,
    title: "React Commerce",
    img: "https://images.pexels.com/photos/3987066/pexels-photo-3987066.jpeg",
    desc: "A modern e-commerce web app built in React with smooth navigation, fast loading times, and an intuitive checkout flow.",
  },
  {
    id: 2,
    title: "Next.js App",
    img: "https://images.pexels.com/photos/4709286/pexels-photo-4709286.jpeg",
    desc: "A fast and SEO-friendly web application built with Next.js, featuring server-side rendering, dynamic routing, and a responsive UI.",
  },
  {
    id: 3,
    title: "Vanilla JS App",
    img: "https://images.pexels.com/photos/853004/pexels-photo-853004.jpeg",
    desc: "A lightweight, dependency-free application built with pure JavaScript, delivering fast performance and clean, maintainable code.",
  },
  {
    id: 4,
    title: "Music App",
    img: "https://images.pexels.com/photos/1037992/pexels-photo-1037992.jpeg",
    desc: "A responsive music streaming application with playlist creation, real-time audio controls, and a modern, minimalist UI.",
  },
];

const Single = ({ item }) => {
  const ref = useRef();
  const { scrollYProgress } = useScroll({
    target: ref,
  });

  const y = useTransform(scrollYProgress, [0, 1], [-300, 300]);

  return (
    <section >
      <div className="container">
        <div className="wrapper">
          <div className="imageContainer" ref={ref}>
            <img src={item.img} alt="" />
          </div>
          <motion.div className="textContainer" style={{y}}>
            <h2>{item.title}</h2>
            <p>{item.desc}</p>
            <button>See Demo</button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
const Portfolio = () => {
  const ref = useRef();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["end end", "start start"],
  });
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
  });

  return (
    <div className="Portfolio" ref={ref}>
      <div className="progress">
        <h1> Featured work</h1>
        <motion.div style={{ scaleX }} className="progressBar"></motion.div>
      </div>
      {items.map((item) => (
        <Single item={item} key={item.id} />
      ))}
    </div>
  );
};
export default Portfolio;
