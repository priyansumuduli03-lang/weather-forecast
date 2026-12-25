import React from "react";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function TemperatureChart({ forecast }) {
  if (!forecast || forecast.length === 0) {
    return null;
  }

  const chartData = forecast.map((item) => ({
    day: new Date(item.date).toLocaleDateString("en-IN", {
      weekday: "short",
      day: "numeric",
    }),
    temperature: Number(item.temperature),
    description: item.description,
  }));

  return (
    <div className="temperature-chart">
      <h2>5-Day Temperature Trend</h2>

      <p className="chart-subtitle">
        Temperature changes over the next five days
      </p>

      <div className="chart-container">
        <ResponsiveContainer width="100%" height={320}>
          <LineChart
            data={chartData}
            margin={{
              top: 20,
              right: 25,
              left: 5,
              bottom: 10,
            }}
          >
            <CartesianGrid
              stroke="rgba(255,255,255,0.2)"
              strokeDasharray="5 5"
            />

            <XAxis
              dataKey="day"
              stroke="#ffffff"
              tick={{ fill: "#ffffff", fontSize: 14 }}
            />

            <YAxis
              stroke="#ffffff"
              tick={{ fill: "#ffffff", fontSize: 14 }}
              unit="°C"
            />

            <Tooltip
              contentStyle={{
                backgroundColor: "#243b55",
                border: "1px solid rgba(255,255,255,0.3)",
                borderRadius: "12px",
                color: "#ffffff",
              }}
              labelStyle={{
                color: "#ffffff",
              }}
              formatter={(value) => [
                `${value}°C`,
                "Temperature",
              ]}
            />

            <Line
              type="monotone"
              dataKey="temperature"
              stroke="#ffca28"
              strokeWidth={4}
              dot={{
                r: 6,
                fill: "#ffca28",
                stroke: "#ffffff",
                strokeWidth: 2,
              }}
              activeDot={{
                r: 9,
              }}
              animationDuration={1200}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default TemperatureChart;
