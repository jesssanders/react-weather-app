import React from "react";

export function ChangeToF(temp) {
  let fahrenheit = Math.round(temp * (9 / 5) + 32);
  return fahrenheit;
}

export function ChangeToMPH(speed) {
  let MPH = Math.round(speed * 0.621371);
  return MPH;
}

export function ChangeUnitsButton({ selectedUnit, handleChange }) {
  return (
    <div className="radioContainer">
      <div className="radioGroup">
        <label htmlFor="C" className="radio">
          <input
            id="C"
            type="radio"
            name="temp"
            value="C"
            checked={selectedUnit === "C"}
            onChange={handleChange}
          />
          <span>°C</span>
        </label>
        <label htmlFor="F" className="radio">
          <input
            id="F"
            type="radio"
            name="temp"
            value="F"
            checked={selectedUnit === "F"}
            onChange={handleChange}
          />
          <span>°F</span>
        </label>
      </div>
    </div>
  );
}
