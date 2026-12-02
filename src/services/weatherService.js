
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

export async function getWeatherInfo(city) {
  try {
    const URL =
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`;

    const response = await fetch(URL);

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error("City not found. Please enter a valid city.");
      }

      if (response.status === 401) {
        throw new Error("Invalid API key or API key not activated.");
      }

      throw new Error("Unable to fetch weather information.");
    }

    const data = await response.json();

    return {
      city: data.name,
      country: data.sys.country,
      temperature: data.main.temp,
      minTemperature: data.main.temp_min,
      maxTemperature: data.main.temp_max,
      humidity: data.main.humidity,
      description: data.weather[0].description,
      weatherMain: data.weather[0].main,
      windSpeed: data.wind.speed,
    };

  } catch (error) {
    console.error("Weather API error:", error);
    throw error;
  }
}

