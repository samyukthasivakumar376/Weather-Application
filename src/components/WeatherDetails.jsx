
import { Box, Paper, Typography } from "@mui/material";

function WeatherDetails({ weather, unit }) {
  if (!weather) return null;

  const temperature =
    unit === "F"
      ? `${Math.round((weather.feelsLike * 9) / 5 + 32)}°F`
      : `${Math.round(weather.feelsLike)}°C`;

  const formatTime = (timestamp) => {
    if (!timestamp) return "--";

    const localTime = new Date(
      (timestamp + weather.timezone) * 1000
    );

    return localTime.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "UTC",
    });
  };

  const details = [
    { label: "Feels Like", value: temperature, icon: "🌡️" },
    { label: "Humidity", value: `${weather.humidity}%`, icon: "💧" },
    { label: "Wind Speed", value: `${weather.windSpeed} m/s`, icon: "🌬️" },
    { label: "Pressure", value: `${weather.pressure} hPa`, icon: "📊" },
    { label: "Sunrise", value: formatTime(weather.sunrise), icon: "🌅" },
    { label: "Sunset", value: formatTime(weather.sunset), icon: "🌇" },
  ];

  return (
    <Box sx={{ mt: 4 }}>
      <Typography variant="h5" fontWeight="bold" sx={{ mb: 2 }}>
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
            elevation={2}
            sx={{ p: 2.5, borderRadius: 3 }}
          >
            <Typography variant="body2" color="text.secondary">
              {item.icon} {item.label}
            </Typography>

            <Typography variant="h6" fontWeight="bold" sx={{ mt: 1 }}>
              {item.value}
            </Typography>
          </Paper>
        ))}
      </Box>
    </Box>
  );
}

export default WeatherDetails;
