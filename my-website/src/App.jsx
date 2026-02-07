import React from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Popular from "./components/Popular";
import Offer from "./components/Offer";
import Question from "./components/Question";

import SnackBoxes from "./components/Pages/Snack-Boxes";
import Categories from "./components/Pages/Categories";
import Custom from "./components/Pages/Custom";
import Cake from "./components/Pages/Cakes";


const Home = () => {
  return (
    <>
      <Hero />
      <Popular />
      <Offer />
      <Question />
    </>
  );
};

const App = () => {
  return (
    <>
      <Navbar />

      <Routes>
        {/* HOME PAGE – sab yahin rahega */}
        <Route path="/" element={<Home />} />

        {/* SNACK BOXES PAGE */}
        <Route path="/snack-boxes" element={<SnackBoxes />} />
            <Route path="/categories" element={<Categories />} />
  <Route path="/custom-box" element={<Custom />} />
    
<Route path="/cakes" element={<Cake />} />

      </Routes>
    </>
  );
};

export default App;
