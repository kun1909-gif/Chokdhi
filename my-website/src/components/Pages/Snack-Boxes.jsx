import React, { useState } from "react";
import { FiSearch, FiChevronDown } from "react-icons/fi";
import BoxData from "../Data/Boxes"; // ⚠️ path case check
import Card from "../Card";

const Snackbox = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("");

  // ✅ Categories auto from data
  const categories = ["All", ...Object.keys(BoxData)];

  return (
    <section className="w-full bg-white px-6 py-10">
      <div className="max-w-7xl mx-auto">

        {/* INFO BANNER */}
        <div className="bg-[#FFF7EC] rounded-xl py-4 px-6 text-center mb-10">
          <p className="text-sm text-gray-700">
            Interesting to know{" "}
            <span className="text-orange-500 font-semibold">Chokadi</span>:
            Customers say our snack boxes make their events memorable –
            that’s the Chokadi difference
          </p>
        </div>

        {/* SEARCH + SORT */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          
          {/* Search */}
          <div className="relative w-full md:max-w-sm">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search for snack boxes"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
          </div>

          {/* Sort */}
          <div className="relative w-48">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full appearance-none px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-orange-400"
            >
              <option value="">Sort By</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
            </select>
            <FiChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>
        </div>

        {/* CATEGORY CHIPS */}
        <div className="flex flex-wrap gap-2 mb-16">
          {categories.map((cat, index) => (
            <button
              key={index}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all
                ${
                  activeCategory === cat
                    ? "bg-amber-300 text-black shadow-md border-amber-400 ring-2 ring-amber-200"
                    : "bg-gray-100 text-gray-700 hover:bg-amber-200"
                }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* BOX SECTIONS */}
        <section className="bg-[#FFF8F1] px-6 py-14 rounded-xl">
          {Object.entries(BoxData)
            .filter(([categoryName]) =>
              activeCategory === "All"
                ? true
                : categoryName === activeCategory
            )
            .map(([categoryName, products]) => {
              // 🔍 Search filter
              let filteredProducts = products.filter(
                (item) =>
                  item.title.toLowerCase().includes(search.toLowerCase()) ||
                  item.description.toLowerCase().includes(search.toLowerCase())
              );

              // 🔃 Sort
              if (sortBy === "low") {
                filteredProducts.sort((a, b) => a.price - b.price);
              }
              if (sortBy === "high") {
                filteredProducts.sort((a, b) => b.price - a.price);
              }

              if (filteredProducts.length === 0) return null;

              return (
                <div key={categoryName} className="mb-16">
                  
                  {/* HEADING */}
                  <h2 className="text-2xl font-bold mb-8 uppercase">
                    {categoryName}
                    <span className="block w-16 h-1 bg-yellow-400 mt-2"></span>
                  </h2>

                  {/* CARDS */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {filteredProducts.map((item) => (
                      <Card key={item.id} product={item} />
                    ))}
                  </div>

                </div>
              );
            })}
        </section>

      </div>
    </section>
  );
};

export default Snackbox;
