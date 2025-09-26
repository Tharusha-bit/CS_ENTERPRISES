import React from "react";
import "./Header.css";
import { assets } from "../../assets/assets";
import { motion } from "framer-motion";

const Header = () => {
  return (
    <div className="flex justify-center">
      <motion.div
        initial={{ opacity: 0.2, y: 100 }}
        transition={{ duration: 1 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="header-background flex flex-col  gap-7 content-center"
      >
        <motion.h1
          initial={{ opacity: 0.5, y: 100 }}
          transition={{ duration: 1.5 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl text-white font-semibold"
        >
          Your Reliable Partner for <br />
          All Printing & Photocopying Needs
        </motion.h1>
        <motion.p
          initial={{ opacity: 0.5, y: 100 }}
          transition={{ duration: 1.7 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-2xl text-white mt-5 para"
        >
          Your Reliable Partner for All Printing & Photocopying Needs is
          committed <br />
          to delivering fast, high-quality services tailored to your
          requirements. <br />
          Whether you need sharp document copies, vibrant color prints, or
          large-format posters,
          <br /> we ensure precision and affordability. Count on us for
          dependable solutions that keep <br /> your business running smoothly
          and efficiently.
        </motion.p>

        <a href="#machine-items">
          <motion.button
            initial={{ opacity: 0.5, y: 100 }}
            transition={{ duration: 1.7 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="view-stock-btn text-white px-10 py-5 sm:px-10 text-l rounded-full mt-8 bg-[#454343]"
          >
            View Stock
          </motion.button>
        </a>
      </motion.div>
    </div>
  );
};

export default Header;
