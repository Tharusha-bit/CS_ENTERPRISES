import React, { useContext } from "react";
import "./MachineItems.css";
import { assets, stock_items } from "../../assets/assets";
import MachineItemDisplay from "../MachineItemDisplay/MachineItemDisplay";
import { motion } from "framer-motion";
import { AppContext } from "../../context/AppContext.jsx";

const MachineItems = (props) => {
  const { machines, setMachines } = useContext(AppContext);
  return (
    <motion.div
      initial={{ opacity: 0.2, y: 100 }}
      transition={{ duration: 1 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="machine-items-container"
      id="machine-items"
    >
      {machines.map((item, index) => {
        if (item.mode == "Display") {
          if (props.category == "All" || props.category == item.category) {
            return (
              <MachineItemDisplay
                key={index}
                title={item.name}
                speed={item.speed}
                year={item.year}
                image={item.image}
                mode={item.mode}
                type={item.type}
              />
            );
          }
        }
      })}
    </motion.div>
  );
};

export default MachineItems;
