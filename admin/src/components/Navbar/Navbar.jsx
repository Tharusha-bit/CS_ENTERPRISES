import React from "react";
import { assets } from "../../assets/assets";

const Navbar = () => {
  return (
    <div className="navbar flex justify-between items-center py-[8px] px-[4%]">
      <div className="navbar-left flex items-center gap-4">
        <img src={assets.logo} alt="" width={80} />
        <p>CS - Admin pannel</p>
      </div>

      <div className="navbar-right">
        <img src={assets.profile_image} alt="" />
      </div>
    </div>
  );
};

export default Navbar;
