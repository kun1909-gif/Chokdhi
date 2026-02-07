import React from "react";
import { NavLink } from "react-router-dom";

const categories = [
  { name: "Trending", desc: "Explore our trending collection" },
  { name: "Popular", desc: "Explore our popular collection" },
  { name: "Pizza", desc: "Explore our pizza collection" },
  { name: "Sandwich", desc: "Explore our sandwich collection" },
  { name: "Burger", desc: "Explore our burger collection", highlight: true },
  { name: "Wrap", desc: "Explore our wrap collection" },
  { name: "Samosa", desc: "Explore our samosa collection" },
  { name: "Puff", desc: "Explore our puff collection" },
  { name: "Muffin", desc: "Explore our muffin collection" },
  { name: "Cake", desc: "Explore our cake collection" },
  { name: "Kids", desc: "Explore our kids collection" },
  { name: "Sports", desc: "Explore our sports collection" },
  { name: "Healthy", desc: "Explore our healthy collection" },
  { name: "Fruit Boxes", desc: "Explore our fruit boxes collection" },
  { name: "Chinese", desc: "Explore our chinese collection" },
];

const Categories = () => {
  return (
    <section className="bg-white px-6 py-16">
      <div className="max-w-7xl mx-auto">

        {/* HEADING */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800">
            All Snack Categories
          </h2>
          <p className="text-gray-500 mt-2 text-sm">
            Discover our wide range of snack boxes curated for every occasion
          </p>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, index) => (
            <div
              key={index}
              className={`border rounded-xl p-6 text-center transition
                ${
                  cat.highlight
                    ? "bg-[#FFF9EF]"
                    : "bg-white hover:shadow-md"
                }`}
            >
              <h3
                className={`text-lg font-semibold ${
                  cat.highlight ? "text-orange-500" : "text-gray-800"
                }`}
              >
                {cat.name}
              </h3>

              <p className="text-sm text-gray-500 mt-2">
                {cat.desc}
              </p>

              <NavLink to="/snack-boxes">
                <button className="mt-4 bg-[#F9C46B] text-white text-sm px-4 py-2 rounded-md hover:bg-orange-400 transition">
                  View Collection
                </button>
              </NavLink>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Categories;
