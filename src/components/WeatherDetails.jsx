

import { Box, Paper, Typography } from "@mui/material";

function WeatherDetails({ weather, unit }) {
  if (!weather) return null;

  const temperature =
    unit === "F"
      ? (weather.feelsLike * 9) / 5 + 32
      : weather.feelsLike;

  const formatTime = (timestamp) => {
    if (!timestamp) return "--";

    return new Date(
      (timestamp + weather.timezone) * 1000
    ).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "UTC",
    });
  };

  const details = [
    { label: "Feels Like", value: `${Math.round(temperature)}°${unit}`, icon: "🌡️" },
    { label: "Humidity", value: `${weather.humidity}%`, icon: "💧" },
    { label: "Wind Speed", value: `${weather.windSpeed} m/s`, icon: "🌬️" },
    { label: "Pressure", value: `${weather.pressure} hPa`, icon: "📊" },
    { label: "Sunrise", value: formatTime(weather.sunrise), icon: "🌅" },
    { label: "Sunset", value: formatTime(weather.sunset), icon: "🌇" },
  ];

  return (
    <Box className="dashboard-section">
      <Typography variant="h5" fontWeight="800" sx={{ mb: 2, color: "#17324d" }}>
        Weather Highlights
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "repeat(2, minmax(0, 1fr))",
            sm: "repeat(3, minmax(0, 1fr))",
          },
          gap: 2,
        }}
      >
        {details.map((item) => (
          <Paper
            key={item.label}
            className="weather-card"
            elevation={2}
            sx={{
              p: { xs: 2, sm: 2.5 },
              borderRadius: 4,
              background: "#ffffff",
              minWidth: 0,
            }}
          >
            <Typography variant="body2" color="text.secondary">
              {item.icon} {item.label}
            </Typography>

            <Typography
              variant="h6"
              fontWeight="800"
              sx={{
                color: "#17324d",
                mt: 1,
                overflowWrap: "anywhere",
              }}
            >
              {item.value}
            </Typography>
          </Paper>
        ))}
      </Box>
    </Box>
  );
}

export default WeatherDetails;

