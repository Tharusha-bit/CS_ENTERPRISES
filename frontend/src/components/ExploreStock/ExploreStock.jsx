import React from "react";
import "./ExploreStock.css";
import { stock_list } from "../../assets/assets.js";
import { motion } from "framer-motion";

const ExploreStock = (props) => {
  return (
    <div className="Content flex flex-col content-center px-20">
      <div className="title mb-10">
        <p className="text-4xl font-bold text-[#636363]">Explore our stock</p>
      </div>
      <div className="paragraph w-200">
        <p className="text-xl text-[#636363] w-100 mb-20">
          Explore our stock to discover a wide range of high-quality printing
          and photocopying supplies. From premium papers to toner cartridges and
          accessories, we offer everything you need to keep your printing
          projects running smoothly. Shop with confidence knowing you’re getting
          reliable products at competitive prices for all your printing needs.
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0.5, x: -100 }}
        transition={{ duration: 2.1 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="explore-menu-list"
      >
        {stock_list.map((item, index) => {
          return (
            <div
              className="explore-menu-list-item "
              key={index}
              onClick={() => props.setCategory(item.stock_name)}
            >
              <img
                src={item.image}
                alt=""
                className={props.category === item.stock_name ? "active" : ""}
              />
              <p>{item.stock_name}</p>
            </div>
          );
        })}
      </motion.div>
      <hr />
    </div>
  );
};

export default ExploreStock;
