import React, { useState } from "react";
import { FiSearch } from "react-icons/fi";
import Card from "../Card";
import cakeData  from "../Data/Cake";


const Cake = () => {
  const [search, setSearch] = useState("");

  const filteredCakes = cakeData.filter((cake) =>
    cake.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="bg-white px-6 py-14">
      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <div className="text-center mb-12">
          <p className="text-xs tracking-[0.3em] text-gray-500 uppercase">
            Rediscover
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold text-[#2A003C] mt-2">
            Cakes
          </h1>
          <p className="text-gray-500 text-sm mt-2">
            For all your beautiful celebrations!!!
          </p>
        </div>

        {/* SEARCH */}
        <div className="relative max-w-sm mb-10">
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search for cakes"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-11 pr-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-orange-400"
          />
        </div>

        {/* CAKE GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredCakes.map((cake) => (
            <Card key={cake.id} product={cake} />
          ))}
        </div>

      </div>
    </section>
  );
};

export default Cake;