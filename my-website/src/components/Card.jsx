import React from "react";
import { IoCartOutline } from "react-icons/io5";
import { HiOutlineClipboardDocumentList } from "react-icons/hi2";

const Card = ({ product }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden relative">

      {/* Badge */}
      {product.badge && (
        <span
          className={`absolute top-4 left-4 px-3 py-1 text-xs font-semibold rounded-full
          ${
            product.badge === "Best Seller"
              ? "bg-green-500 text-white"
              : product.badge === "Trending"
              ? "bg-orange-400 text-white"
              : "bg-yellow-400 text-black"
          }`}
        >
          {product.badge}
        </span>
      )}

      {/* Image */}
      <div className="p-4">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-44 object-cover rounded-xl"
        />
      </div>

      {/* Content */}
      <div className="px-5 pb-5">
        <h3 className="text-xl font-bold text-gray-800">
          {product.title}
        </h3>

        <div className="flex items-center gap-2 text-sm mt-1">
          <span className="text-gray-500">Items</span>
          <span className="bg-yellow-400 text-black px-2 py-0.5 rounded-full text-xs font-semibold">
            {product.items}
          </span>

          <button className="ml-auto flex items-center gap-1 text-blue-600 border border-blue-400 px-3 py-1 rounded-lg text-sm hover:bg-blue-50">
            ✏️ Customize
          </button>
        </div>

        <p className="text-sm text-gray-600 mt-3 line-clamp-2">
          {product.description}
        </p>

        <p className="text-lg font-bold mt-3">
          ₹{product.price}
        </p>

        {/* Buttons */}
        <div className="mt-4 flex flex-col gap-3">
          <button className="flex items-center justify-center gap-2 bg-[#F9C46B] hover:bg-[#f6b94e] text-black font-semibold py-3 rounded-xl transition">
            <IoCartOutline />
            Add To Cart
          </button>

          <button className="flex items-center justify-center gap-2 border border-blue-400 text-blue-600 py-3 rounded-xl hover:bg-blue-50 transition">
            <HiOutlineClipboardDocumentList />
            Get Quote
          </button>
        </div>
      </div>
    </div>
  );
};

export default Card;
