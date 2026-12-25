import axios from "axios";

const API = import.meta.env.VITE_WEATHER_API_URL;

export const getWeather = async (city) => {
  const response = await axios.get(API, {
    params: { city },
  });

  return response.data;
};

export const getForecast = async (city) => {
  const response = await axios.get(`${API}/forecast`, {
    params: { city },
  });

  return response.data;
};