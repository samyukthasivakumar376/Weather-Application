

import { Box, Paper, Typography } from "@mui/material";
import { convertTemperature } from "../utils/temperature";

export default function WeatherDetails({ weather, unit }) {
  if (!weather) return null;

  const formatTime = (timestamp) => {
    if (!timestamp) return "--";

    const localTime = new Date(
      (timestamp + weather.timezone) * 1000
    );

    return localTime.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
      timeZone: "UTC",
    });
  };

  const details = [
    {
      label: "Feels Like",
      value: `${convertTemperature(weather.feelsLike, unit)}°${unit}`,
      icon: "🌡️",
    },
    {
      label: "Humidity",
      value: `${weather.humidity}%`,
      icon: "💧",
    },
    {
      label: "Wind Speed",
      value: `${weather.windSpeed} m/s`,
      icon: "💨",
    },
    {
      label: "Pressure",
      value: `${weather.pressure} hPa`,
      icon: "📊",
    },
    {
      label: "Sunrise",
      value: formatTime(weather.sunrise),
      icon: "🌅",
    },
    {
      label: "Sunset",
      value: formatTime(weather.sunset),
      icon: "🌇",
    },
  ];

  return (
    <Box className="dashboard-section">
      <Typography
        variant="h5"
        fontWeight="bold"
        sx={{ mb: 2, color: "#ffffff" }}
      >
        Weather Details
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "repeat(2, 1fr)",
            sm: "repeat(3, 1fr)",
          },
          gap: 2,
        }}
      >
        {details.map((item) => (
          <Paper
            key={item.label}
            elevation={3}
            className="weather-card"
            sx={{
              p: { xs: 2, sm: 2.5 },
              borderRadius: 3,
              textAlign: "center",
              background: "linear-gradient(145deg, #ffffff, #edf4fc)",
            }}
          >
            <Typography sx={{ fontSize: "1.8rem", mb: 1 }}>
              {item.icon}
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
              fontWeight="medium"
            >
              {item.label}
            </Typography>

            <Typography
              variant="h6"
              fontWeight="bold"
              sx={{ mt: 1, fontSize: { xs: "1rem", sm: "1.2rem" } }}
            >
              {item.value}
            </Typography>
          </Paper>
        ))}
      </Box>
    </Box>
  );
}


