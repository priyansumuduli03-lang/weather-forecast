import React from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  AreaChart,
  Area,
  BarChart,
  Bar,
} from "recharts";

import "./WeatherAnalytics.css";

function WeatherAnalytics({ forecast }) {
  if (!forecast || forecast.length === 0) {
    return null;
  }

  const chartData = forecast.map((item) => ({
    date: new Date(item.date).toLocaleDateString("en-IN", {
      weekday: "short",
      day: "numeric",
    }),
    temperature: Number(item.temperature),
    humidity: Number(item.humidity),
    windSpeed: Number(item.windSpeed),
  }));

  const temperatures = chartData.map((item) => item.temperature);

  const highest = Math.max(...temperatures);
  const lowest = Math.min(...temperatures);

  const average =
    temperatures.reduce((total, temp) => total + temp, 0) /
    temperatures.length;

  return (
    <div className="analytics-section">
      <h2>Weather Analytics</h2>

      <p className="analytics-subtitle">
        Weather statistics for the next five days
      </p>

      {/* Temperature Summary */}
      <div className="analytics-summary">
        <div className="summary-card">
          <h3>Highest Temperature</h3>
          <h2>{highest.toFixed(1)}°C</h2>
        </div>

        <div className="summary-card">
          <h3>Lowest Temperature</h3>
          <h2>{lowest.toFixed(1)}°C</h2>
        </div>

        <div className="summary-card">
          <h3>Average Temperature</h3>
          <h2>{average.toFixed(1)}°C</h2>
        </div>
      </div>

      {/* Temperature Chart */}
      <div className="analytics-chart">
        <h3>5-Day Temperature Trend</h3>

        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff30" />

            <XAxis dataKey="date" stroke="#ffffff" />

            <YAxis
              stroke="#ffffff"
              unit="°C"
            />

            <Tooltip
              contentStyle={{
                backgroundColor: "#24477f",
                border: "1px solid #ffffff50",
                borderRadius: "10px",
                color: "#fff",
              }}
            />

            <Line
              type="monotone"
              dataKey="temperature"
              name="Temperature"
              stroke="#ffca28"
              strokeWidth={4}
              dot={{ r: 5, fill: "#ffca28" }}
              activeDot={{ r: 8 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Humidity Chart */}
      <div className="analytics-chart">
        <h3>5-Day Humidity Trend</h3>

        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff30" />

            <XAxis dataKey="date" stroke="#ffffff" />

            <YAxis stroke="#ffffff" unit="%" />

            <Tooltip
              contentStyle={{
                backgroundColor: "#24477f",
                border: "1px solid #ffffff50",
                borderRadius: "10px",
                color: "#fff",
              }}
            />

            <Area
              type="monotone"
              dataKey="humidity"
              name="Humidity"
              stroke="#00e5ff"
              fill="#00e5ff"
              fillOpacity={0.3}
              strokeWidth={3}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Wind Speed Chart */}
      <div className="analytics-chart">
        <h3>5-Day Wind Speed</h3>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff30" />

            <XAxis dataKey="date" stroke="#ffffff" />

            <YAxis stroke="#ffffff" unit=" m/s" />

            <Tooltip
              contentStyle={{
                backgroundColor: "#24477f",
                border: "1px solid #ffffff50",
                borderRadius: "10px",
                color: "#fff",
              }}
            />

            <Bar
              dataKey="windSpeed"
              name="Wind Speed"
              fill="#ffca28"
              radius={[8, 8, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default WeatherAnalytics;
