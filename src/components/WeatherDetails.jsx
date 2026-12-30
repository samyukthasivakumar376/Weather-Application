import { Box, Paper, Typography } from "@mui/material";
import { convertTemperature } from "../utils/temperature";

export default function WeatherDetails({ weather, unit }) {
  if (!weather) return null;

  const formatTime = (timestamp) => {
    if (!timestamp) return "--";

    const localTime = new Date(
      (timestamp + (weather.timezone ?? 0)) * 1000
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
    <Box
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        gap: 0.75,
        minWidth: 0,
      }}
    >
      {/* Section Heading */}
      <Typography
        component="h2"
        sx={{
          fontWeight: 700,
          fontSize: "1rem",
          lineHeight: 1.2,
          color: "#17324d",
        }}
      >
        Weather Details
      </Typography>

      {/* Compact Details Grid */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "repeat(2, minmax(0, 1fr))",
            sm: "repeat(3, minmax(0, 1fr))",
          },
          gap: 0.75,
          flex: 1,
        }}
      >
        {details.map((item) => (
          <Paper
            key={item.label}
            elevation={0}
            className="weather-card"
            sx={{
              p: { xs: 0.75, md: 1 },
              borderRadius: 2,
              minWidth: 0,
              minHeight: 54,
              border: "1px solid #dce7f3",
              background:
                "linear-gradient(145deg, #ffffff, #edf4fc)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 0.75,
            }}
          >
            {/* Weather Icon */}
            <Typography
              component="span"
              sx={{
                fontSize: "1.3rem",
                lineHeight: 1,
                flexShrink: 0,
              }}
            >
              {item.icon}
            </Typography>

            {/* Label and Value */}
            <Box sx={{ minWidth: 0 }}>
              <Typography
                sx={{
                  fontSize: "0.75rem",
                  color: "#526579",
                  lineHeight: 1.2,
                }}
              >
                {item.label}
              </Typography>

              <Typography
                sx={{
                  fontWeight: 700,
                  fontSize: "0.9rem",
                  color: "#17365d",
                  lineHeight: 1.3,
                }}
              >
                {item.value}
              </Typography>
            </Box>
          </Paper>
        ))}
      </Box>
    </Box>
  );
}


