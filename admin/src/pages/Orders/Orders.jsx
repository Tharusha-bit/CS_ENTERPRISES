import React, { useEffect, useState } from "react";
import "./Orders.css";
import axios from "axios";
import { toast } from "react-toastify";
import { assets } from "../../../../frontend/src/assets/assets";

const Orders = ({ url }) => {
  const [orders, setOrders] = useState([]);

  const fetchAllOrders = async () => {
    try {
      const response = await axios.get(`${url}/api/order/list`);
      if (response.data.success) {
        setOrders(response.data.data);
        console.log(response.data.data);
      } else {
        toast.error("Error !");
        console.log("Error");
      }
    } catch (error) {
      console.log(error);
    }
  };

  const updateStatus = async (event, orderId) => {
    const response = await axios.post(`${url}/api/order/status`, {
      orderId,
      status: event.target.value,
    });
    if (response.data.success) {
      toast.success("Updated the status !");
      await fetchAllOrders();
    }
  };

  useEffect(() => {
    fetchAllOrders();
  }, []);

  return (
    <div className="order add p-10">
      <p className="text-3xl font-semibold my-10">Order Page</p>
      <div className="order-list Order-container flex flex-col gap-10">
        {orders.map((order, index) => (
          <div
            className="order-item single-order flex gap-5 items-center border border-black p-5 my-orders-order"
            key={index}
          >
            <div>
              <img src={assets.parcel_icon} alt="" />
              <p className="order-item-food">
                {order.items.map((item, index) => {
                  if (index == order.items.length - 1) {
                    return (
                      item.name +
                      " x " +
                      item.quantity +
                      " (Copies: " +
                      item.copies +
                      ")"
                    );
                  } else {
                    return item.name + " x " + item.quantity + " , ";
                  }
                })}
              </p>
              <p className="order-item-name">
                Name:{" "}
                <b>
                  {order.address.firstName} {order.address.lastName}
                </b>
              </p>
              <p>
                Code : <b>{order.code}</b>
              </p>
              <p>
                Address : <b>{order.address.address}</b>
              </p>
              <p>
                Phone number :<b>{order.address.phoneNumber}</b>
              </p>
              <p>
                NIC : <b>{order.address.NIC}</b>
              </p>
              <p>
                Email :<b>{order.address.email}</b>
              </p>
            </div>

            <p>
              Items : <b>{order.items.length}</b>
            </p>
            <p>
              $ <b>{order.amount}</b>
            </p>
            <select
              onChange={(event) => updateStatus(event, order._id)}
              value={order.status}
            >
              <option value="Order taken">Order taken</option>
              <option value="Out for delivery">Out for delivery</option>
              <option value="Delivered">Delivered</option>
            </select>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
