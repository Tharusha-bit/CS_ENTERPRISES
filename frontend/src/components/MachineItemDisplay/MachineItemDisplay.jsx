import React, { useContext, useEffect } from "react";
import "./MachineItemDisplay.css";
import { AppContext } from "../../context/AppContext";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const MachineItemDisplay = (props) => {
  const { machine, setMachine, url, user } = useContext(AppContext);
  const navigate = useNavigate();

  if (props.mode == "Display") {
    return (
      <div className="machine-item-container">
        <p className="title font-extrabold text-4xl text-[#636363]">
          {props.title}
        </p>

        <div className="image">
          <img src={`${url}/images/${props.image}`} alt="" />
        </div>
        <div className="details">
          {props.type == "Machine" && (
            <p className="speed font-semibold text-xl text-[#636363]">
              Speed : {props.speed}
            </p>
          )}
        </div>
        <button
          className="text-white px-10 py-3 sm:px-10 text-l rounded-full mt-8"
          onClick={() => {
            if (user) {
              setMachine(props.title);
              navigate("/machine");
            } else {
              toast.error("Please Login to continue !");
            }
          }}
        >
          View
        </button>
      </div>
    );
  }
};

export default MachineItemDisplay;
