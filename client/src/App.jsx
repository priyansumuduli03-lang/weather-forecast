import React, { useState } from "react";

import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import ForecastCards from "./components/ForecastCards";
import TemperatureChart from "./components/TemperatureChart";
import WeatherAnalytics from "./components/WeatherAnalytics";

import { getWeather, getForecast } from "./services/weatherService";

import "./App.css";

function App() {
  const [city, setCity] = useState("Bhubaneswar");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Dynamic weather background
  const getWeatherBackground = () => {
    if (!weather) return "default";

    const condition = weather.main?.toLowerCase();

    switch (condition) {
      case "clear":
        return "sunny";

      case "clouds":
        return "cloudy";

      case "rain":
      case "drizzle":
        return "rainy";

      case "thunderstorm":
        return "stormy";

      case "snow":
        return "snowy";

      case "mist":
      case "haze":
      case "fog":
      case "smoke":
      case "dust":
      case "sand":
        return "foggy";

      default:
        return "default";
    }
  };

  // Search weather by city
  const handleSearch = async () => {
    const searchCity = city.trim();

    if (!searchCity) {
      setError("Please enter a city name");
      setWeather(null);
      setForecast([]);
      return;
    }

    try {
      setLoading(true);
      setError("");

      // Clear previous city data
      setWeather(null);
      setForecast([]);

      // Fetch current weather
      const weatherResult = await getWeather(searchCity);

      // Fetch 5-day forecast
      const forecastResult = await getForecast(searchCity);

      // Update state
      setWeather(weatherResult.data);
      setForecast(forecastResult.forecast || []);
    } catch (err) {
      if (err.response?.status === 404) {
        setError("City not found. Please enter a valid city name.");
      } else if (err.response?.status === 401) {
        setError("Weather API authentication failed.");
      } else {
        setError(
          err.response?.data?.message ||
            "Unable to fetch weather. Please try again."
        );
      }

      setWeather(null);
      setForecast([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`app ${getWeatherBackground()}`}>
      <h1>Weather Forecast</h1>

      {/* City Search */}
      <SearchBar
        city={city}
        setCity={setCity}
        onSearch={handleSearch}
      />

      {/* Loading */}
      {loading && (
        <div className="loading">
          <div className="spinner"></div>
          <p>Fetching weather data...</p>
        </div>
      )}

      {/* Error */}
      {error && <div className="error">{error}</div>}

      {/* Current Weather */}
      {!loading && !error && weather && (
        <WeatherCard weather={weather} />
      )}

      {/* Forecast and Analytics */}
      {!loading && !error && forecast.length > 0 && (
        <>
          <ForecastCards forecast={forecast} />

          <TemperatureChart forecast={forecast} />

          <WeatherAnalytics forecast={forecast} />
        </>
      )}
    </div>
  );
}

export default App;
