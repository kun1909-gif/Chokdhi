
import React from "react";
import { NavLink } from "react-router-dom";
import { FiEdit3 } from "react-icons/fi";

const Custom = () => {
  return (
    <section className="bg-white py-20 px-6">
      <div className="max-w-5xl mx-auto text-center">

        {/* SMALL HEADING */}
        <p className="text-xs tracking-[0.3em] text-gray-500 uppercase mb-4">
          Create Your Own
        </p>

        {/* MAIN HEADING */}
        <h1 className="text-4xl md:text-5xl font-extrabold text-[#2A003C] mb-6">
          Custom Box
        </h1>

        {/* DESCRIPTION */}
        <p className="text-gray-600 max-w-3xl mx-auto mb-8 text-sm md:text-base">
          Curious how it works? Pick your favorite Tidbeat snacks, mix and match
          like a pro, and build your one-of-a-kind custom box!
        </p>

        {/* CTA BUTTON */}
        <NavLink to="/custom-box">
          <button className="inline-flex items-center gap-2 bg-[#F9C46B] text-white px-6 py-3 rounded-lg font-medium shadow-md transition hover:shadow-xl hover:-translate-y-1">
            <FiEdit3 />
            Create a Custom Box
          </button>
        </NavLink>

      </div>
    </section>
  );
};

export default Custom;
