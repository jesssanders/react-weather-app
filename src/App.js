import React, { useState } from "react";
import Weather from "./Weather";
import "./App.css";
import Footer from "./Footer";
import WeatherForecast from "./WeatherForecast";
import { ChangeUnitsButton } from "./ChangeUnits";

export default function App() {
  const [selectedUnit, setSelectedUnit] = useState("C");

  const handleChange = (e) => {
    setSelectedUnit(e.target.value);
  };

  return (
    <div className="App">
      <ChangeUnitsButton
        selectedUnit={selectedUnit}
        handleChange={handleChange}
      />
      <div className="Container">
        <Weather defaultCity="Canberra" selectedUnit={selectedUnit} />
        <WeatherForecast />
        <Footer />
      </div>
    </div>
  );
}
