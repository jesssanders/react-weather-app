import React from "react";
import { FormattedDate, FormattedTime } from "./FormattedDate";
import WeatherIcon from "./WeatherIcon";
import { ChangeToF, ChangeToMPH } from "./ChangeUnits";

export default function WeatherInfo(props) {
  const today = new Date();

  function DisplayTemp(temp) {
    if (props.selectedUnit === "C") {
      return `${Math.round(temp)}°`;
    } else if (props.selectedUnit === "F") {
      return `${Math.round(ChangeToF(temp))}°`;
    } else {
      return "Error showing correct units.";
    }
  }

  function DisplayUnit() {
    if (props.selectedUnit === "C") {
      return "C";
    } else if (props.selectedUnit === "F") {
      return "F";
    } else {
      return "Error";
    }
  }

  return (
    <div>
      <div className="locationTimeHeader">
        <span>
          <div className="cityLocation">{props.data.city}</div>
          <div className="countryLocation">{props.data.country}</div>
        </span>
        <span>
          <FormattedDate date={today} />
          <FormattedTime date={today} />
        </span>
      </div>
      <hr className="hr" />

      <div className="forecastContainer">
        <div className="currentTempContainer">
          <div className="tempAndIcon">
            <div className="weather-icon">
              <WeatherIcon code={props.data.icon} size={50} />
            </div>
            <div className="temperature">
              {DisplayTemp(props.data.temperature)}
              <span className="unit">{DisplayUnit()}</span>
            </div>
          </div>
          <div className="weatherDescription">{props.data.description}</div>
        </div>
        <div className="weatherDetailContainer">
          <div className="weatherDetailContent">
            <span className="weatherDetailLabel">💨 Wind:</span>
            <span className="weatherDetailValue">
              {props.selectedUnit === "C"
                ? `${Math.round(props.data.wind)} km/h`
                : props.selectedUnit === "F"
                ? `${Math.round(ChangeToMPH(props.data.wind))} mph`
                : "Error"}
            </span>
          </div>
          <div className="weatherDetailContent">
            <span className="weatherDetailLabel">💧 Humidity:</span>
            <span className="weatherDetailValue">{props.data.humidity}%</span>
          </div>
          <div className="weatherDetailContent">
            <span className="weatherDetailLabel">🌡️ Feels Like:</span>
            <span className="weatherDetailValue">
              {DisplayTemp(props.data.feelsLike)} {DisplayUnit()}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
