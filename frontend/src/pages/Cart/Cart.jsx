import React, { useContext, useEffect } from "react";
import "./Cart.css";
import { AppContext } from "../../context/AppContext";
import { ToastContainer, toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

const Cart = () => {
  const { cartItems, removeFromCart, getTotalAmount, machines, url, token } =
    useContext(AppContext);

  const [data, setData] = useState({
    firstName: "",
    lastName: "",
    phoneNumber: "",
    NIC: "",
    address: "",
    email: "",
  });
  const navigate = useNavigate();

  const onChangeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;

    setData((data) => ({ ...data, [name]: value }));
  };

  const placeOrder = async (event) => {
    event.preventDefault();
    console.log(data);

    let orderItems = [];
    machines.map((item) => {
      if (cartItems[item._id] > 0) {
        let itemInfo = item;
        itemInfo["quantity"] = cartItems[item._id];
        orderItems.push(itemInfo);
      }
    });

    let orderData = {
      address: data,
      items: orderItems,
      amount: getTotalAmount(),
    };
    let response = await axios.post(`${url}/api/order/place`, orderData, {
      headers: { token },
    });
    if (response.data.success) {
      toast.success("Payment Successful !");
    } else {
      toast.error("Something went wrong !");
    }

    deleteMachines();
    navigate("/myorders");
  };

  const deleteAPI = async (stockId) => {
    const response = await axios.post(`${url}/api/stock/remove`, {
      id: stockId,
    });
  };

  const deleteMachines = () => {
    machines.map((item, index) => {
      if (cartItems[item._id] > 0) {
        if (item.type == "Machine") {
          deleteAPI(item._id);
        }
      }
    });
  };

  useEffect(() => {
    getTotalAmount();
  }, [cartItems]);

  return (
    <div className="container">
      <div className="table-heading mt-10 flex justify-between border-t-2 border-t border-black border-b-2 font-bold text-2xl">
        <div>Name</div>
        <div className="ml-10">Item price</div>
        <div className="mr-5">Quantity</div>
        <div className="mr-5">image</div>
        <div>Remove</div>
      </div>

      {machines.map((item, index) => {
        if (cartItems[item._id] > 0) {
          return (
            <div
              className="machine-information flex justify-between text-center mt-5 border-b border-black p-2 text-xl"
              key={index}
            >
              <div className="machine-name mr-5">{item.name}</div>
              <div className="machine-price mr-5">{item.price} LKR</div>
              <div className="machine-quantity mr-5">{cartItems[item._id]}</div>
              <img
                src={`${url}/images/${item.image}`}
                className="machine-image mr-5"
                width={170}
              />
              <div
                className="cursor-pointer"
                onClick={() => {
                  removeFromCart(item._id);
                  toast.error("Removed from cart");
                }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.5"
                  stroke="currentColor"
                  class="size-6"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="m20.25 7.5-.625 10.632a2.25 2.25 0 0 1-2.247 2.118H6.622a2.25 2.25 0 0 1-2.247-2.118L3.75 7.5m6 4.125 2.25 2.25m0 0 2.25 2.25M12 13.875l2.25-2.25M12 13.875l-2.25 2.25M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125Z"
                  />
                </svg>
              </div>
            </div>
          );
        }
      })}

      <form action="" onSubmit={placeOrder}>
        <div
          className="price-information flex  gap-5 justify-between  mt-24 
      "
        >
          <div className="delivery-information flex flex-col gap-5">
            <div className="name flex justify-between gap-4 fields">
              <input
                name="firstName"
                onChange={onChangeHandler}
                value={data.firstName}
                type="text"
                placeholder="First Name"
                required
                className="outline-none border border-black rounded-lg py-3 px-3"
              />
              <input
                name="lastName"
                onChange={onChangeHandler}
                value={data.lastName}
                type="text"
                placeholder="Last Name"
                required
                className="outline-none border border-black rounded-lg py-3 px-3"
              />
            </div>
            <div className="Phone-number NIC flex justify-between gap-4 fields">
              <input
                name="phoneNumber"
                onChange={onChangeHandler}
                value={data.phoneNumber}
                type="text"
                placeholder="Phone Number"
                required
                className="outline-none border border-black rounded-lg py-3 px-3"
              />
              <input
                name="NIC"
                onChange={onChangeHandler}
                value={data.NIC}
                type="text"
                placeholder="NIC Number"
                required
                className="outline-none border border-black rounded-lg py-3 px-3"
              />
            </div>
            <div className="Address email flex justify-between gap-4 fields">
              <input
                name="address"
                onChange={onChangeHandler}
                value={data.address}
                type="text"
                placeholder="Address"
                required
                className="outline-none border border-black rounded-lg py-3 px-3"
              />
              <input
                name="email"
                onChange={onChangeHandler}
                value={data.email}
                type="text"
                placeholder="Email"
                required
                className="outline-none border border-black rounded-lg py-3 px-3 "
              />
            </div>
          </div>
          <div className="flex flex-col items-start gap-3 text-xl">
            <div>
              Total price :
              <span className="font-semibold"> {getTotalAmount()} LKR</span>
            </div>
            <div>
              Delivery Fee: <span className="font-semibold">300 LKR</span>
            </div>
            <p className="font-semibold text-lg">
              Delivery Fee is Added only for the COD
            </p>
            <button className="bg-zinc-800 text-white px-5 py-2 sm:px-10 text-sm rounded-full login-btn mt-5">
              Proceed to Checkout
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Cart;
