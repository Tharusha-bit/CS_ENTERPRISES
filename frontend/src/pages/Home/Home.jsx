import React, { useState } from "react";
import ExploreStock from "../../components/ExploreStock/ExploreStock.jsx";
import MachineItems from "../../components/MachineItems/MachineItems.jsx";
import Header from "../../components/Header/Header.jsx";

const Home = () => {
  const [category, setCategory] = useState("All");

  return (
    <div>
      <Header />
      <ExploreStock category={category} setCategory={setCategory} />
      <MachineItems category={category} />
    </div>
  );
};

export default Home;
