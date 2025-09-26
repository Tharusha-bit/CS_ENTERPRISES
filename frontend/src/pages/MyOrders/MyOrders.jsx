import React, { useContext, useEffect, useState } from "react";
import "./MyOrders.css";
import { AppContext } from "../../context/AppContext.jsx";
import axios from "axios";
import { assets } from "../../assets/assets";

const MyOrders = () => {
  const { url, token } = useContext(AppContext);
  const [data, setData] = useState([]);

  const fetchOrders = async () => {
    const response = await axios.post(
      `${url}/api/order/userorders`,
      {},
      { headers: { token } }
    );
    setData(response.data.data);
  };

  useEffect(() => {
    if (token) {
      fetchOrders();
    }
  }, [token]);

  return (
    <div className="">
      <p className="text-3xl font-semibold my-10">My Orders</p>
      <div className="Order-container flex flex-col gap-10">
        {data.map((order, index) => {
          return (
            <div className="single-order flex gap-5 items-center border border-black p-5 my-orders-order">
              <img src={assets.parcel_icon} alt="" />
              <p>
                {order.items.map((item, index) => {
                  if (index == order.items.length - 1) {
                    return item.name + " x " + item.quantity;
                  } else {
                    return item.name + " x " + item.name + ", ";
                  }
                })}
              </p>
              <p>{order.amount}.00 LKR</p>
              <p>Items : {order.items.length}</p>
              <p>
                Status : <b>{order.status}</b>
              </p>

              <button className="bg-zinc-800 text-white px-7 py-2 sm:px-10 text-sm rounded-full login-btn">
                Tack Order
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MyOrders;
