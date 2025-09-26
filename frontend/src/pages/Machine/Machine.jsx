import React, { use, useContext, useEffect, useState } from "react";
import "./Machine.css";
import { assets } from "../../assets/assets";
import { AppContext } from "../../context/AppContext";
import { ToastContainer, toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const Machine = () => {
  const { machine, cartItems, addToCart, removeFromCart, machines, url } =
    useContext(AppContext);
  const [loadVisible, setLoadVisible] = useState(false);
  const [itemAdded, setItemAdded] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    if (!machine) {
      navigate("/");
      toast.error("please select items to proceed !");
    }
  }, []);

  return (
    <div className="container W-100vh">
      <hr />
      <div className="mt-20">
        <h1 className="text-5xl">Items for your selected model: {machine}</h1>

        {/* loading */}
      </div>

      {loadVisible ? (
        <div className="loader flex justify-center">
          <div id="wifi-loader" className={!loadVisible && "invisible"}>
            <svg class="circle-outer" viewBox="0 0 86 86">
              <circle class="back" cx="43" cy="43" r="40"></circle>
              <circle class="front" cx="43" cy="43" r="40"></circle>
              <circle class="new" cx="43" cy="43" r="40"></circle>
            </svg>
            <svg class="circle-middle" viewBox="0 0 60 60">
              <circle class="back" cx="30" cy="30" r="27"></circle>
              <circle class="front" cx="30" cy="30" r="27"></circle>
            </svg>
            <svg class="circle-inner" viewBox="0 0 34 34">
              <circle class="back" cx="17" cy="17" r="14"></circle>
              <circle class="front" cx="17" cy="17" r="14"></circle>
            </svg>
            <div class="text" data-text="Searching"></div>
          </div>
        </div>
      ) : (
        <div className="machines-collection">
          {machines.map((item, index) => {
            if (item.name == machine) {
              if (item.type == "Machine") {
                if (item.mode == "Sale") {
                  return (
                    <div className="single-machine " key={index}>
                      <div className="title">{item.name}</div>
                      <hr />

                      <div className="machine-image">
                        <img src={`${url}/images/${item.image}`} alt="" />
                      </div>

                      <div className="detai mt-5 flex flex-col ">
                        <p>
                          No of Copies :{" "}
                          <span className="font-semibold">{item.copies}</span>
                        </p>
                        <p>
                          Price :{" "}
                          <span className="font-semibold">
                            {item.price} LKR
                          </span>
                        </p>
                      </div>

                      <button
                        onClick={() => {
                          addToCart(item._id);
                          toast.success("Added to cart");
                        }}
                        disabled={cartItems[item._id]}
                        className={`bg-zinc-800 text-white px-7 py-2 sm:px-10 text-sm rounded-full mt-5 ${
                          cartItems[item._id] ? "opacity-50 bg-red-500" : ""
                        }`}
                      >
                        {cartItems[item._id] ? "Added to cart" : "Add to cart"}
                      </button>

                      {cartItems[item._id] == 1 && (
                        <button
                          className={`bg-red-800 text-white px-7 py-2 sm:px-10 text-sm rounded-full mt-5`}
                          onClick={() => {
                            removeFromCart(item._id);
                            toast.error("Removed from cart");
                          }}
                        >
                          Remove from Cart
                        </button>
                      )}
                    </div>
                  );
                }
              } else {
                if (item.mode == "Sale") {
                  return (
                    <div className="single-machine " key={index}>
                      <div className="title">{item.spare}</div>
                      <hr />

                      <div className="machine-image">
                        <img src={`${url}/images/${item.image}`} alt="" />
                      </div>

                      <div className="detai mt-5 flex flex-col ">
                        <p>
                          Price :{" "}
                          <span className="font-semibold">
                            {item.price} LKR
                          </span>
                        </p>
                      </div>

                      <button
                        onClick={() => {
                          addToCart(item._id);
                          toast.success("Added to cart");
                        }}
                        className={`bg-zinc-800 text-white px-7 py-2 sm:px-10 text-sm rounded-full mt-5 `}
                      >
                        {cartItems[item._id] ? "Add Another" : "Add to cart"}
                      </button>

                      {cartItems[item._id] >= 1 && (
                        <div className="container">
                          <button
                            className={`bg-red-800 text-white px-7 py-2 sm:px-10 text-sm rounded-full mt-5`}
                            onClick={() => {
                              removeFromCart(item._id);
                              toast.error("Removed from cart");
                            }}
                          >
                            Remove from Cart
                          </button>
                          <p>Amout : {cartItems[item._id]}</p>
                        </div>
                      )}
                    </div>
                  );
                }
              }
            }
          })}
        </div>
      )}

      {/* end of loading  */}
    </div>
  );
};

export default Machine;
