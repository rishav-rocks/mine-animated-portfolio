import "./Navbar.scss";
import { motion } from "framer-motion";
const Navbar = () => {
  return (
    <div className="navbar">
      <sidebar />
      <div className="wrapper">
        <motion.span
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          
        </motion.span>
        <div className="social">
          <a href="https://www.facebook.com/rishav.karmakar.739">
            <img src="facebook.png" alt="" />
          </a>
          <a href="https://www.youtube.com/@rishavkarmakar4540">
            <img src="youtube.png" alt="" />
          </a>
          <a href="https://linkedin.com/in/rishav-karmakar-34ba031b3">
            <img src="linkdin.png" alt="" />
          </a>
          <a href="https://github.com/rishav-rocks">
            <img src="github.webp" alt="" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
