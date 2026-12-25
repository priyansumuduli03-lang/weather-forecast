const {
  getWeatherByCity,
  getForecastByCity,
} = require("../services/weatherService");

// Handle external API errors consistently
const handleWeatherError = (error, res, type) => {
  console.error(`${type} Error:`, error.message);

  const status = error.response?.status;

  // Invalid city
  if (status === 404) {
    return res.status(404).json({
      success: false,
      message: "City not found. Please enter a valid city name.",
    });
  }

  // Invalid OpenWeatherMap API key
  if (status === 401) {
    return res.status(502).json({
      success: false,
      message: "Weather service authentication failed.",
    });
  }

  // External API rate limit
  if (status === 429) {
    return res.status(503).json({
      success: false,
      message: "Weather service is busy. Please try again later.",
    });
  }

  // External API or network failure
  return res.status(502).json({
    success: false,
    message: "Unable to fetch weather data. Please try again later.",
  });
};

// Current weather
const getWeather = async (req, res) => {
  try {
    const city = req.query.city?.trim();

    if (!city) {
      return res.status(400).json({
        success: false,
        message: "City name is required",
      });
    }

    const weatherData = await getWeatherByCity(city);

    return res.status(200).json({
      success: true,
      data: {
        city: weatherData.name,
        country: weatherData.sys.country,
        temperature: weatherData.main.temp,
        feelsLike: weatherData.main.feels_like,
        humidity: weatherData.main.humidity,
        description: weatherData.weather[0].description,
        main: weatherData.weather[0].main,
        windSpeed: weatherData.wind.speed,
        icon: weatherData.weather[0].icon,
      },
    });
  } catch (error) {
    return handleWeatherError(error, res, "Weather");
  }
};

// 5-day forecast
const getForecast = async (req, res) => {
  try {
    const city = req.query.city?.trim();

    if (!city) {
      return res.status(400).json({
        success: false,
        message: "City name is required",
      });
    }

    const forecastData = await getForecastByCity(city);

    // Select one forecast entry around midday for each day
    const dailyForecast = forecastData.list.filter((item) =>
      item.dt_txt.includes("12:00:00")
    );

    return res.status(200).json({
      success: true,
      city: forecastData.city.name,
      forecast: dailyForecast.map((item) => ({
        date: item.dt_txt,
        temperature: item.main.temp,
        feelsLike: item.main.feels_like,
        humidity: item.main.humidity,
        description: item.weather[0].description,
        icon: item.weather[0].icon,
        windSpeed: item.wind.speed,
      })),
    });
  } catch (error) {
    return handleWeatherError(error, res, "Forecast");
  }
};

module.exports = {
  getWeather,
  getForecast,
};
