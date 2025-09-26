import React, { useContext, useState } from "react";
import Navbar from "./components/Navbar/Navbar.jsx";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home/Home.jsx";
import Footer from "./Footer/Footer.jsx";
import About from "./components/About/About.jsx";
import Login from "./components/Login/Login.jsx";
import { AppContext } from "./context/AppContext.jsx";
import Machine from "./pages/Machine/Machine.jsx";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Cart from "./pages/Cart/Cart.jsx";
import MyOrders from "./pages/MyOrders/MyOrders.jsx";

const App = () => {
  const { login, setLogin } = useContext(AppContext);
  return (
    <div
      className="px-4 pt-4 sm:px-10 md:px-14 lg:px-28 
    min-h-screen"
    >
      <ToastContainer position="bottom-right" />
      <Navbar />
      {login && <Login />}

      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/cart" element={<Cart />}></Route>
        <Route path="/about" element={<About />}></Route>
        <Route path="/machine" element={<Machine />}></Route>
        <Route path="/myorders" element={<MyOrders />}></Route>
      </Routes>

      <Footer />
    </div>
  );
};

export default App;
