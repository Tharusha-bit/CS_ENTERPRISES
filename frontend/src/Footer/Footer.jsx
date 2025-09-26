import React from "react";
import "./Footer.css";
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <div
      id="footer"
      className="footer mx-[-1rem] sm:mx-[-2.5rem] md:mx-[-3.5rem] lg:mx-[-7rem] w-[calc(100%+2rem)] sm:w-[calc(100%+5rem)] md:w-[calc(100%+7rem)] lg:w-[calc(100%+14rem)]"
    >
      <div className="footer-left">
        <div className="upper-part flex gap-5 items-center mb-5">
          <img src={assets.logo} alt="" className="" width={80} />
          <p className="text-5xl font-semibold mb-5 ">CS Enterprises</p>
        </div>

        <p className="paragraph text-xl">
          Your trustworthy photocopy machine partner, providing reliable
          products and services island-wide. We offer top-quality machines,
          prompt maintenance, and exceptional customer support to ensure smooth
          operations. Committed to excellence and convenience, we serve
          businesses across the island, making us the preferred choice for all
          photocopying needs.
        </p>

        <div className="social-icons">
          <img src={assets.facebook_icon} alt="" />
          <img src={assets.linkedin_icon} alt="" />
          <img src={assets.twitter_icon} alt="" />
        </div>
      </div>

      <div className="footer-center">
        <p className="text-5xl font-semibold mb-10 ">Company</p>
        <ul className="text-xl flex flex-col gap-5 text-white items-center">
          <li>Home</li>
          <li>About</li>
          <li>Contact Us</li>
          <li>Social Media</li>
        </ul>
      </div>

      <div className="footer-right">
        <p className="text-5xl font-semibold mb-10">Get in touch</p>
        <ul className="text-xl flex flex-col gap-5 text-white items-start">
          <div className="phone flex gap-5">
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
            <li>071-872-3000</li>
          </div>

          <div className="mail flex gap-5">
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
            <li>csenterprises18@gmail.com</li>
          </div>
        </ul>
      </div>
    </div>
  );
};

export default Footer;
