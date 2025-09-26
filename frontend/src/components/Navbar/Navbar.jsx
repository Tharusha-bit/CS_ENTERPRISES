import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { assets } from "../../assets/assets.js";
import { AppContext } from "../../context/AppContext.jsx";
import "./Navbar.css";

const Navbar = () => {
  const { setLogin, user, logout } = useContext(AppContext);
  const [menu, setMenu] = useState("Home");
  const navigate = useNavigate();
  return (
    <div className="flex justify-between">
      <div className="navbar-left flex items-center gap-5 ">
        <Link to="/">
          <img src={assets.logo} alt="" width={80} />
        </Link>

        <p className="text-2xl font-semibold mr-5">CSE</p>
      </div>

      <div className="navbar-center">
        <ul className="flex gap-10 text-xl items-center font-semibold py-4 cursor-pointer">
          <Link
            to="/"
            className={menu == "Home" && "active"}
            onClick={() => {
              setMenu("Home");
            }}
          >
            Home
          </Link>
          <Link
            to="/about"
            className={menu == "About" && "active"}
            onClick={() => {
              setMenu("About");
            }}
          >
            About
          </Link>
          <a href="#footer">Contact Us</a>
          <a href="#footer">Social Media</a>
        </ul>
      </div>

      <div className="navbar-right">
        {!user ? (
          <button
            className="bg-zinc-800 text-white px-7 py-2 sm:px-10 text-sm rounded-full login-btn"
            onClick={() => {
              setLogin(true);
            }}
          >
            Login
          </button>
        ) : (
          <div className="flex gap-10">
            <Link to="/cart">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                class="size-9 cursor-pointer"
                onClick={() => {
                  setMenu("All");
                }}
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
                />
              </svg>
            </Link>
            <div className="relative group">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                className="size-9 cursor-pointer"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                />
              </svg>
              <div className="absolute hidden group-hover:block top-full right-[-1] z-10 bg-black rounded-md pt-2 min-w-[100px]">
                <ul className="list-none m-0 p-2  text-sm text-white">
                  <li
                    className="py-1 px-2 cursor-pointer pr-10"
                    onClick={logout}
                  >
                    Logout
                  </li>
                  <li
                    className="py-1 px-2 cursor-pointer pr-10"
                    onClick={() => {
                      navigate("/myorders");
                    }}
                  >
                    My orders
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
