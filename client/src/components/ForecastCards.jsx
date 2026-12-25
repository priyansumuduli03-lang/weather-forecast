
import React from "react";

function ForecastCards({ forecast }) {
  if (!forecast || forecast.length === 0) {
    return null;
  }

  return (
    <div className="forecast-section">
      <h2>5-Day Forecast</h2>

      <div className="forecast-container">
        {forecast.map((item, index) => (
          <div className="forecast-card" key={item.date || index}>
            <h3>
              {new Date(item.date).toLocaleDateString("en-IN", {
                weekday: "short",
                day: "numeric",
                month: "short",
              })}
            </h3>

            <img
              className="forecast-icon"
              src={`https://openweathermap.org/img/wn/${item.icon}@2x.png`}
              alt={item.description}
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />

            <h2>{Number(item.temperature).toFixed(1)}°C</h2>

            <p className="forecast-description">
              {item.description}
            </p>

            <p>Feels like: {Number(item.feelsLike).toFixed(1)}°C</p>

            <p>Humidity: {item.humidity}%</p>

            <p>Wind: {item.windSpeed} m/s</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ForecastCards;
