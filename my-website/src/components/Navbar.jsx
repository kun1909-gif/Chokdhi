import React from "react";
import { NavLink } from "react-router-dom";
import {
  IoLocationOutline,
  IoBagHandleOutline,
  IoFingerPrintSharp,
} from "react-icons/io5";

const Navbar = () => {
  return (
    <nav className="w-full bg-white shadow-sm px-10 py-4 flex items-center justify-between sticky top-0 z-50">
      
      {/* LEFT : Logo + Location */}
      <div className="flex items-center gap-8">
        
        {/* Logo */}
        <NavLink to="/">
          <img
            src="/WhatsApp Image 2026-02-06 at 10.38.32 AM.png"
            alt="Logo"
            className="h-16 w-auto object-contain cursor-pointer"
          />
        </NavLink>

        {/* Location */}
        <div className="flex items-center gap-2 text-gray-700 text-sm cursor-pointer hover:text-orange-500">
          <IoLocationOutline size={18} />
          <span>Hyderabad</span>
        </div>
      </div>


<ul className="flex items-center gap-8 text-gray-600 font-medium">
  {[
    { name: "Home", path: "/" },
    { name: "Snack Boxes", path: "/snack-boxes" },
    { name: "Categories", path: "/categories" },
    { name: "Custom Box", path: "/custom-box" },
    { name: "Cakes", path: "/cakes" },
    { name: "Blogs", path: "/blogs" },
    { name: "About", path: "/about" },
  ].map((item, index) => (
    <li key={index}>
      <NavLink
        to={item.path}
        className={({ isActive }) =>
          isActive
            ? "text-orange-500 font-semibold"
            : "hover:text-orange-500"
        }
      >
        {item.name}
      </NavLink>
    </li>
  ))}
</ul>



      {/* RIGHT ACTIONS */}
      <div className="flex items-center gap-4">
        
        {/* Login */}
        <button className="flex items-center gap-2 bg-orange-400 hover:bg-orange-500 text-white px-5 py-2 rounded-full transition">
          <IoFingerPrintSharp size={18} />
          Login
        </button>

        {/* Cart */}
        <div className="w-10 h-10 border-2 border-green-500 rounded-full flex items-center justify-center cursor-pointer hover:bg-green-50 transition">
          <IoBagHandleOutline size={20} className="text-green-600" />
        </div>
      </div>

    </nav>
  );
};

export default Navbar;
