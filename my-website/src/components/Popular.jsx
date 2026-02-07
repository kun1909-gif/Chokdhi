import Card from "./Card";
import { products } from "./Data/data";
import { NavLink } from "react-router-dom";

const Popular = () => {
  return (
    <section className="bg-[#FFF8F1] px-6 py-14">
      <h2 className="text-2xl font-bold mb-8">
        POPULAR
        <span className="block w-16 h-1 bg-yellow-400 mt-2"></span>
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map((item) => (
          <Card key={item.id} product={item} />
        ))}
      </div>

<div className="flex justify-center mt-10">
  <NavLink to="/snack-boxes">
    <button
      className="
        bg-[#F9C46B]
        text-white
        px-8
        py-4
        rounded-xl
        font-semibold
        shadow-md
        transition-all
        duration-300
        hover:shadow-xl
        hover:-translate-y-1
      "
    >
      View All Snack Boxes
    </button>
  </NavLink>
</div>
    </section>
  );
};

export default Popular;
