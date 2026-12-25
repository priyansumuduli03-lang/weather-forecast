
import React from "react";

function WeatherCard({ weather }) {
  if (!weather) return null;

  return (
    <div className="weather-card">
      <h2>
        {weather.city}, {weather.country}
      </h2>

      <img
        className="weather-icon"
        src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
        alt={weather.description}
        onError={(e) => {
          e.currentTarget.style.display = "none";
        }}
      />

      <h1>{Number(weather.temperature).toFixed(1)}°C</h1>

      <h3>{weather.description}</h3>

      <div className="weather-details">
        <p>
          Feels Like: {Number(weather.feelsLike).toFixed(1)}°C
        </p>

        <p>Humidity: {weather.humidity}%</p>

        <p>
          Wind Speed: {weather.windSpeed} m/s
        </p>
      </div>
    </div>
  );
}

export default WeatherCard;
