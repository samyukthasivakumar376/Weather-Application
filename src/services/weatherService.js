
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

const BASE_URL = "https://api.openweathermap.org";

async function fetchWeather(url) {
  const response = await fetch(url);

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error("Location not found. Please try another city or country.");
    }

    if (response.status === 401) {
      throw new Error("Invalid API key or API key not activated.");
    }

    throw new Error("Weather service is unavailable. Please try again.");
  }

  return response.json();
}

// Convert a location name into latitude and longitude.
async function getCoordinates(location) {
  const url = `${BASE_URL}/geo/1.0/direct?q=${encodeURIComponent(
    location
  )}&limit=1&appid=${API_KEY}`;

  const locations = await fetchWeather(url);

  if (!locations.length) {
    throw new Error("Location not found. Please enter a valid location.");
  }

  return locations[0];
}

// Get current weather using coordinates.
async function getCurrentWeather(lat, lon) {
  const url = `${BASE_URL}/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`;

  return fetchWeather(url);
}

// Get five-day forecast (3-hour intervals).
async function getFiveDayForecast(lat, lon) {
  const url = `${BASE_URL}/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`;

  return fetchWeather(url);
}

// Group forecast readings by local calendar date.
function groupForecastByDay(forecastData) {
  const timezoneOffset = forecastData.city.timezone;

  const dailyGroups = {};

  forecastData.list.forEach((item) => {
    const localDate = new Date(
      (item.dt + timezoneOffset) * 1000
    );

    const dateKey = localDate.toISOString().split("T")[0];

    if (!dailyGroups[dateKey]) {
      dailyGroups[dateKey] = [];
    }

    dailyGroups[dateKey].push(item);
  });

  return Object.entries(dailyGroups)
    .slice(0, 5)
    .map(([date, readings]) => {
      const temperatures = readings.map(
        (item) => item.main.temp
      );

      const average = (values) =>
        values.reduce((sum, value) => sum + value, 0) /
        values.length;

      const representative = readings.reduce((best, item) =>
        Math.abs(item.dt_txt?.includes("12:00:00") ? 0 : 1) <
        Math.abs(best.dt_txt?.includes("12:00:00") ? 0 : 1)
          ? item
          : best
      );

      const dayDate = new Date(`${date}T00:00:00Z`);

      return {
        date,
        day: dayDate.toLocaleDateString("en-US", {
          weekday: "short",
          timeZone: "UTC",
        }),
        minTemperature: Math.min(...temperatures),
        maxTemperature: Math.max(...temperatures),
        temperature: average(temperatures),
        humidity: average(
          readings.map((item) => item.main.humidity)
        ),
        windSpeed: average(
          readings.map((item) => item.wind.speed)
        ),
        description: representative.weather[0].description,
        weatherMain: representative.weather[0].main,
        icon: representative.weather[0].icon,
        probabilityOfPrecipitation: Math.max(
          ...readings.map((item) => item.pop ?? 0)
        ) * 100,
      };
    });
}

// Main function used by the React application.
export async function getWeatherInfo(location) {
  try {
    if (!API_KEY) {
      throw new Error("Weather API key is missing. Check your .env file.");
    }

    const coordinates = await getCoordinates(location);

    const { lat, lon } = coordinates;

    const [current, forecast] = await Promise.all([
      getCurrentWeather(lat, lon),
      getFiveDayForecast(lat, lon),
    ]);

    const dailyForecast = groupForecastByDay(forecast);

    return {
      // Existing properties - keeps your old InfoBox working.
      city: current.name,
      country: current.sys.country,
      temperature: current.main.temp,
      feelsLike: current.main.feels_like,
      minTemperature: current.main.temp_min,
      maxTemperature: current.main.temp_max,
      humidity: current.main.humidity,
      pressure: current.main.pressure,
      description: current.weather[0].description,
      weatherMain: current.weather[0].main,
      weatherIcon: current.weather[0].icon,
      windSpeed: current.wind.speed,
      visibility: current.visibility / 1000,
      sunrise: current.sys.sunrise,
      sunset: current.sys.sunset,
      coordinates: { lat, lon },
      timezone: current.timezone,

      // Upcoming five-day forecast.
      forecast: dailyForecast,
    };
  } catch (error) {
    console.error("Weather API error:", error);
    throw error;
  }
}
