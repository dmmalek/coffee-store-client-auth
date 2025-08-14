import { Link, useLoaderData } from "react-router-dom";
import "./App.css";
import CoffeCard from "./component/CoffeCard";
import { useState } from "react";
import Header from "./component/Header";

function App() {
  const loadedData = useLoaderData();
  const [cofees, setCoffes] = useState(loadedData);

  return (
    <>
      <Header />
      <div className="text-center space-y-4 mb-20">
        <p className="text-xl">--- Sip & Savor ---</p>
        <h2 className="text-4xl font-bold">Our Popular Products</h2>
        <Link className="btn bg-[#E3B577]" to={"/addCoffe"}>
          Add Coffe
        </Link>
      </div>
      <div className="grid md:grid-cols-2 gap-8 w-3/4 mx-auto">
        {cofees.map((coffe) => (
          <CoffeCard
            key={coffe._id}
            coffe={coffe}
            cofees={cofees}
            setCoffes={setCoffes}
          ></CoffeCard>
        ))}
      </div>
    </>
  );
}

export default App;
