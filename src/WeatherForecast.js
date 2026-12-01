import React from "react";
import "./App.css";
import WeatherIcon from "./WeatherIcon";
import { ChangeToF } from "./ChangeUnits";

export default function WeatherForecast(props) {
  let forecast = props.data;

  if (forecast) {
    return (
      <div className="forecastContainer">
        {/* shows only the first 5 days, after today (not including today) */}
        {forecast.slice(1, 6).map((item, index) => {
          let minTemp;
          let maxTemp;
          if (props.selectedUnit === "C") {
            minTemp = Math.round(item.temperature.minimum);
            maxTemp = Math.round(item.temperature.maximum);
          } else if (props.selectedUnit === "F") {
            minTemp = Math.round(ChangeToF(item.temperature.minimum));
            maxTemp = Math.round(ChangeToF(item.temperature.maximum));
          } else {
            minTemp = "Err";
            maxTemp = "Err";
          }
          let icon = item.condition.icon;
          let description = item.condition.description;
          let day = new Date(item.time * 1000).getDay();
          let days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
          day = days[day];
          let date = new Date(item.time * 1000).getDate();
          return (
            <div className="forecastDayContainer" key={index}>
              <div className="forecastDay">
                {day} {date}
              </div>
              <WeatherIcon code={icon} size={35} description={description} />
              <div>
                <span className="forecastMaxTemp">{maxTemp}°</span> |{" "}
                <span className="forecastMinTemp">{minTemp}°</span>
              </div>
            </div>
          );
        })}
      </div>
    );
  }
}
