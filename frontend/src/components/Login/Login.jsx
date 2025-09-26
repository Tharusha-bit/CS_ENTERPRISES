import React, { useContext, useState } from "react";
import { AppContext } from "../../context/AppContext.jsx";
import { motion } from "framer-motion";
import { ToastContainer, toast } from "react-toastify";
import axios from "axios";

const Login = () => {
  const { setLogin, url, setToken, setUser } = useContext(AppContext);
  const [state, setState] = useState("Sign Up");
  const [data, setData] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
  });

  const onChangeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;

    setData((data) => ({ ...data, [name]: value }));
  };

  const onLogin = async (event) => {
    event.preventDefault();
    let newUrl = url;

    if (state == "Login") {
      newUrl += "/api/user/login";
    } else {
      newUrl += "/api/user/register";
    }

    const response = await axios.post(newUrl, data);

    if (response.data.success) {
      setToken(response.data.token);
      localStorage.setItem("token", response.data.token);
      setLogin(false);
      setUser(true);
      toast.success("Successful !");
    } else {
      toast.error("Action Failed !");
    }
  };

  return (
    <div className="fixed left-0 right-0 bottom-0 top-0 z-10 backdrop-blur-sm bg-black/30 flex justify-center items-center">
      <form
        className="relative bg-white p-10 rounded-xl text-slate-500"
        onSubmit={onLogin}
      >
        <h1 className="text-center text-2xl text-neutral-700 font-medium mb-3">
          {state}
        </h1>
        <p className="text-sm text-center">
          Welcome back! Please sign in to continue
        </p>
        {state != "Login" && (
          <div className="">
            <div className="border px-4 py-2 flex items-center gap-5 mt-5 rounded-full">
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
                  d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                />
              </svg>
              <input
                onChange={onChangeHandler}
                value={data.name}
                name="name"
                className="outline-none"
                type="text"
                placeholder="Enter the Name"
                required
              />
            </div>

            {/* phone number */}

            <div className="border px-4 py-2 flex items-center gap-5 mt-5 rounded-full">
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
                  d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z"
                />
              </svg>

              <input
                className="outline-none"
                onChange={onChangeHandler}
                value={data.phone}
                type="text"
                placeholder="Enter the mobile number"
                name="phone"
                required
              />
            </div>
          </div>
        )}
        <div className="border px-4 py-2 flex items-center gap-5 mt-5 rounded-full ">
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
              d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"
            />
          </svg>
          <input
            onChange={onChangeHandler}
            value={data.email}
            className="outline-none"
            type="text"
            placeholder="Enter the Email"
            name="email"
            required
          />
        </div>

        <div className="border px-4 py-2 flex items-center gap-5 mt-5 rounded-full">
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
              d="M15.75 5.25a3 3 0 0 1 3 3m3 0a6 6 0 0 1-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1 1 21.75 8.25Z"
            />
          </svg>
          <input
            onChange={onChangeHandler}
            value={data.password}
            className="outline-none"
            type="text"
            placeholder="Enter the Passkey"
            name="password"
            required
          />
        </div>

        {state == "Login" ? (
          <div className="mt-5">
            <p className="">
              Forget Password ?
              <span className="text-blue-500 cursor-pointer"> Click here</span>
            </p>

            <p>
              I don't have an acoount.{" "}
              <span
                className="text-blue-500 cursor-pointer"
                onClick={() => {
                  setState("Sign Up");
                }}
              >
                Create New Acoount
              </span>
            </p>
          </div>
        ) : (
          <p className="my-3">
            I already have an account !{" "}
            <span
              className="text-blue-500 cursor-pointer"
              onClick={() => {
                setState("Login");
              }}
            >
              Login
            </span>
          </p>
        )}

        <div className="flex justify-center mt-8">
          <button className="bg-blue-400 text-white px-24 py-1 rounded-xl">
            {state}
          </button>
        </div>

        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke-width="1.5"
          stroke="currentColor"
          class="size-6"
          className="absolute top-5 right-5 cursor-pointer"
          height={20}
          onClick={() => {
            setLogin(false);
          }}
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M6 18 18 6M6 6l12 12"
          />
        </svg>
      </form>
    </div>
  );
};

export default Login;
