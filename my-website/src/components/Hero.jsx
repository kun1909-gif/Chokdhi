import React, { useEffect, useState } from "react";
import { IoBagHandleOutline } from "react-icons/io5";
import { HiOutlineClipboardDocumentList } from "react-icons/hi2";
import { FaBoxOpen, FaCheckCircle, FaBuilding, FaGift } from "react-icons/fa";

const Hero = () => {

  /* 🔁 Rotating lines */
  const rotatingLines = [
    "Premium Packaging & On-Time Delivery.",
    "Perfect for Corporate, Birthday & Community Events.",
    "Handpicked Snacks & Freshly Baked Cakes.",
    "Customized Snack Boxes for Every Occasion."
  ];

  const [currentLine, setCurrentLine] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentLine((prev) => (prev + 1) % rotatingLines.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="w-full bg-[#FFF8F1] px-5 py-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        
        {/* LEFT CONTENT */}
        <div>
          <h1 className="text-4xl lg:text-4xl font-bold text-[#1E0A3C] leading-tight">
            Snack Boxes & Cakes for Every Occasion – Freshly
            Packed & Delivered On Time!
          </h1>

          {/* 🔥 Animated h3 */}
          <h3 className="mt-4 h-[28px] overflow-hidden text-lg font-semibold text-[#1E0A3C] relative">
            <span
              key={currentLine}
              className="block animate-slideDown"
            >
              {rotatingLines[currentLine]}
            </span>
          </h3>

          <p className="mt-4 text-gray-600 max-w-xl">
            Every celebration is a moment to cherish and the right treats
            make it even more special! Whether you're hosting a corporate
            event, birthday party, anniversary, or community gathering,
            Tidbeat is here to make your moments unforgettable.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 mt-8">
            <button className="flex items-center gap-2 bg-[#F9C46B] text-black px-8 py-4 rounded-xl font-semibold hover:bg-[#f6b94e] transition">
              <IoBagHandleOutline />
              Order Now
            </button>

            <button className="flex items-center gap-2 border border-[#1E0A3C] px-8 py-4 rounded-xl font-semibold hover:bg-[#F9C46B] hover:text-white transition">
              <HiOutlineClipboardDocumentList />
              Get Custom Quote
            </button>
          </div>

          {/* Category Pills */}
          <div className="flex flex-wrap gap-3 mt-6">
            {["Snack Boxes", "Cakes", "Custom Box", "All Categories"].map(
              (item, index) => (
                <span
                  key={index}
                  className="px-4 py-2 border rounded-full text-sm font-medium text-gray-700 bg-white hover:bg-[#F9C46B] cursor-pointer"
                >
                  {item}
                </span>
              )
            )}
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative flex justify-center lg:justify-end top-[-8%] left-[-10%]">
          <div className="absolute -top-16 -right-16 w-72 h-72 bg-orange-200 rounded-full blur-3xl opacity-60"></div>
          <div className="absolute -bottom-16 -left-16 w-72 h-72 bg-yellow-200 rounded-full blur-3xl opacity-60"></div>

          <div className="relative backdrop-blur-xl bg-white/70 border border-white/40 rounded-[2rem] p-4 shadow-[0_30px_80px_rgba(0,0,0,0.15)]">
            <img
              src="/RSD_0049.JPG"
              alt="Snack Box"
              className="w-full max-w-md rounded-[1.5rem] object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>
        </div>
      </div>

      {/* STATS */}
      <div className="max-w-7xl mx-auto mt-16 grid grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { icon: <FaBoxOpen />, title: "2 Lac+ Boxes", sub: "Delivered" },
          { icon: <FaCheckCircle />, title: "10,000+", sub: "Orders Completed" },
          { icon: <FaBuilding />, title: "Fortune 500", sub: "Trusted By" },
          { icon: <FaGift />, title: "Premium", sub: "Packaging" },
        ].map((item, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-xl text-center shadow-sm"
          >
            <div className="text-3xl text-[#F9C46B] flex justify-center mb-3">
              {item.icon}
            </div>
            <h4 className="font-bold text-[#1E0A3C]">{item.title}</h4>
            <p className="text-sm text-gray-500">{item.sub}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Hero;
