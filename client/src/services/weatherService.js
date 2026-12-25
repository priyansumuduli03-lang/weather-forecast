import axios from "axios";

const API = "http://localhost:5000/api/weather";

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