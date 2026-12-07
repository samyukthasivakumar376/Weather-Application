
import { Box, Paper, Typography } from "@mui/material";

function Forecast({ forecast, unit }) {
  if (!forecast?.length) return null;

  const convertTemperature = (temperature) =>
    Math.round(
      unit === "F" ? (temperature * 9) / 5 + 32 : temperature
    );

  return (
    <Box className="dashboard-section">
      <Typography
        variant="h5"
        fontWeight="800"
        sx={{ mb: 2, color: "#17324d" }}
      >
        5-Day Weather Forecast
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "repeat(2, minmax(0, 1fr))",
            sm: "repeat(3, minmax(0, 1fr))",
            md: "repeat(5, minmax(0, 1fr))",
          },
          gap: 2,
        }}
      >
        {forecast.map((day) => (
          <Paper
            key={day.date}
            className="weather-card"
            elevation={2}
            sx={{
              p: 2,
              textAlign: "center",
              borderRadius: 4,
              background: "linear-gradient(180deg, #ffffff, #edf5ff)",
            }}
          >
            <Typography fontWeight="bold" color="#17324d">
              {day.day}
            </Typography>

            <Box
              component="img"
              src={`https://openweathermap.org/img/wn/${day.icon}@2x.png`}
              alt={day.description}
              sx={{ width: 75, height: 75 }}
            />

            <Typography
              variant="body2"
              sx={{
                textTransform: "capitalize",
                minHeight: 40,
                color: "text.secondary",
              }}
            >
              {day.description}
            </Typography>

            <Typography fontWeight="800" color="#17324d">
              {convertTemperature(day.maxTemperature)}°
              {" / "}
              {convertTemperature(day.minTemperature)}°
              {unit}
            </Typography>

            <Typography variant="caption" color="text.secondary">
              Rain: {Math.round(day.probabilityOfPrecipitation)}%
            </Typography>
          </Paper>
        ))}
      </Box>
    </Box>
  );
}

export default Forecast;

