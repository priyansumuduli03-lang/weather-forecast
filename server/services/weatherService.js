const axios = require("axios");

// OpenWeatherMap API configuration
const API_KEY = process.env.OPENWEATHER_API_KEY;

const BASE_URL = "https://api.openweathermap.org/data/2.5";

// Validate API key
const validateApiKey = () => {
  if (!API_KEY) {
    const error = new Error("Weather API key is missing");
    error.status = 500;
    throw error;
  }
};

// Validate city
const validateCity = (city) => {
  if (!city || typeof city !== "string" || !city.trim()) {
    const error = new Error("Please provide a valid city name");
    error.status = 400;
    throw error;
  }
};

// Current Weather
const getWeatherByCity = async (city) => {
  validateApiKey();
  validateCity(city);

  const response = await axios.get(`${BASE_URL}/weather`, {
    params: {
      q: city.trim(),
      appid: API_KEY,
      units: "metric",
    },
    timeout: 10000,
  });

  return response.data;
};

// 5-Day Forecast
const getForecastByCity = async (city) => {
  validateApiKey();
  validateCity(city);

  const response = await axios.get(`${BASE_URL}/forecast`, {
    params: {
      q: city.trim(),
      appid: API_KEY,
      units: "metric",
    },
    timeout: 10000,
  });

  return response.data;
};

module.exports = {
  getWeatherByCity,
  getForecastByCity,
};
