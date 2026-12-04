
import { Box, Card, CardContent, Typography } from "@mui/material";

function Forecast({ forecast, unit }) {
  if (!forecast || forecast.length === 0) {
    return null;
  }

  const convertTemperature = (temperature) => {
    if (unit === "F") {
      return Math.round((temperature * 9) / 5 + 32);
    }
    return Math.round(temperature);
  };

  return (
    <Box sx={{ mt: 4 }}>
      <Typography
        variant="h5"
        fontWeight="bold"
        sx={{ mb: 2, color: "#17324d" }}
      >
        5-Day Forecast
      </Typography>

      <Box
        sx={{
          display: "flex",
          gap: 2,
          overflowX: "auto",
          pb: 2,
        }}
      >
        {forecast.map((day) => (
          <Card
            key={day.date}
            elevation={2}
            sx={{
              minWidth: 135,
              flex: "1 0 135px",
              textAlign: "center",
              borderRadius: 3,
              backgroundColor: "#ffffff",
            }}
          >
            <CardContent>
              <Typography fontWeight="bold" color="#17324d">
                {day.day}
              </Typography>

              <Box
                component="img"
                src={`https://openweathermap.org/img/wn/${day.icon}@2x.png`}
                alt={day.description}
                sx={{ width: 65, height: 65 }}
              />

              <Typography
                variant="body2"
                sx={{ textTransform: "capitalize", minHeight: 38 }}
              >
                {day.description}
              </Typography>

              <Typography fontWeight="bold" sx={{ mt: 1 }}>
                {convertTemperature(day.maxTemperature)}°
                {" / "}
                {convertTemperature(day.minTemperature)}°
                {unit}
              </Typography>

              <Typography variant="caption" color="text.secondary">
                Rain: {Math.round(day.probabilityOfPrecipitation)}%
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  );
}

export default Forecast;
