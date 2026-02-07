import React from "react";
import { FiTag } from "react-icons/fi";
import { BsGift } from "react-icons/bs";

const Offer = () => {
  return (
    <section className="w-full bg-[#FBF6F1] py-20 px-5 flex justify-center">
      
      <div className="w-full max-w-4xl text-center">
        
        {/* Top badge */}
        <div className="flex justify-center mb-4">
          <span className="flex items-center gap-2 bg-orange-200 text-orange-800 px-4 py-1 rounded-full text-sm font-medium">
            <FiTag size={14} />
            Limited Time Offer
          </span>
        </div>

        {/* Heading */}
        <h2 className="text-4xl font-bold text-[#1E0A3C]">
          Exclusive Discount
        </h2>
        <p className="mt-2 text-gray-600">
          Save big on your favorite snack boxes!
        </p>

        {/* Offer Card */}
        <div className="mt-10 border-2 border-orange-300 rounded-2xl p-8 bg-white">

          <div className="flex items-center justify-center gap-2 text-2xl font-bold text-[#1E0A3C]">
            <BsGift className="text-orange-500" />
            App & Website Exclusive
          </div>

          {/* Inner offer */}
          <div className="mt-6 bg-orange-50 rounded-xl p-6">
            <p className="text-lg font-semibold">
              Order <span className="text-green-600">30+ Boxes</span> & get{" "}
              <span className="text-red-500">10% OFF</span>
            </p>
            <p className="text-sm text-gray-600 mt-2">
              Up to ₹300 discount on your first purchase!
            </p>
          </div>

          {/* Chips */}
          <div className="mt-6 flex flex-wrap justify-center gap-3 text-sm">
            <span className="px-4 py-1 bg-gray-100 rounded-full">
              More boxes = Bigger savings
            </span>
            <span className="px-4 py-1 bg-gray-100 rounded-full">
              Online exclusive
            </span>
          </div>

          {/* CTA Button */}
          <div className="mt-8">
            <button className="
              w-full
              bg-[#F9C46B]
              text-white
              py-4
              rounded-xl
              font-semibold
              shadow-md
              transition-all
              duration-300
              hover:shadow-xl
              hover:-translate-y-1
            ">
              Order Now & Save
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Offer;
