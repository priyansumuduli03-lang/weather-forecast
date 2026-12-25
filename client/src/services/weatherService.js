import axios from "axios";

const API =
  import.meta.env.VITE_API_URL ||
  "http://localhost:5000/api/weather";

// Current Weather
export const getWeather = async (city) => {
  const response = await axios.get(API, {
    params: { city },
  });

  return response.data;
};

// 5-Day Forecast
export const getForecast = async (city) => {
  const response = await axios.get(`${API}/forecast`, {
    params: { city },
  });

  return response.data;
};
