import React, { useState } from "react";
import axios from "axios";
import "./App.css";
import WeatherInfo from "./WeatherInfo";
import WeatherForecast from "./WeatherForecast";

export default function Weather(props) {
  const [isLoading, setIsLoading] = useState(false);
  const [city, setCity] = useState(props.defaultCity);
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [error, setError] = useState("");

  function onSubmit(event) {
    console.log("City", city);
    // on submit of the search form, prevent default, reset error to empty, and run API search.
    event.preventDefault();
    setError("");
    runSearch();
  }

  function runSearch() {
    // show loading text, make API call for both current weather and forecast
    setIsLoading(true);
    let apiKey = "36a020bd802233oee28f5e56a4tb2a2d";
    let weatherAPIUrl = `https://api.shecodes.io/weather/v1/current?query=${city}&key=${apiKey}&units=metric`;
    let forecastAPIUrl = `https://api.shecodes.io/weather/v1/forecast?query=${city}&key=${apiKey}&units=metric`;
    axios.get(weatherAPIUrl).then(setWeatherFromAPIResponse);
    axios.get(forecastAPIUrl).then(setForecastFromAPIResponse);
  }

  function setWeatherFromAPIResponse(response) {
    // Sets weather state based on response from API. If API response is city not found, then show that instead.
    // Once finished, stop showing loading text, and show data instead.
    if (response.data.status) {
      if (response.data.status === "not_found") {
        setError("City not found. Try searching for a different city.");
        setIsLoading(false);
      }
      if (response.data.status === 400) {
        setError("Bad request. Try searching for a different city.");
        setIsLoading(false);
      }
    } else {
      setWeather({
        city: response.data.city,
        country: response.data.country,
        temperature: response.data.temperature.current,
        feelsLike: response.data.temperature.feels_like,
        description: response.data.condition.description,
        humidity: response.data.temperature.humidity,
        wind: response.data.wind.speed,
        icon: response.data.condition.icon,
      });
    }
    setIsLoading(false);
  }

  function setForecastFromAPIResponse(response) {
    // Sets forecast based on response from API. Once set, stops showing loading text, and shows data instead.
    setForecast(response.data.daily);
    setIsLoading(false);
  }

  return (
    <div>
      <form onSubmit={onSubmit} className="searchForm">
        <input
          type="search"
          placeholder="Search for a city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="searchInput"
          autoFocus="on"
        />
        <input type="submit" value="Search 🔍" className="searchButton" />
      </form>
      {/* if form is loading, show loading screen */}
      {isLoading && <div className="weather">Loading...</div>}
      {/* if form has set weather & forecast, and is not loading, and doesnt have an error, show weather */}
      {weather && forecast && !isLoading && !error && (
        <div className="weather" style={{ marginBottom: "2px" }}>
          <WeatherInfo data={weather} selectedUnit={props.selectedUnit} />
          <hr className="hr" />
          <WeatherForecast data={forecast} selectedUnit={props.selectedUnit} />
        </div>
      )}
      {/* if form has an error, show error */}
      {error && <div className="weather">{error}</div>}
      {/* if weather & forecast not set, and form is not loading, run search (on first load) */}
      {!weather && !forecast && !isLoading && runSearch()}
    </div>
  );
}
