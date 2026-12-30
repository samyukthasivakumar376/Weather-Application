import { Box, Paper, Typography } from "@mui/material";
import { convertTemperature } from "../utils/temperature";

function Forecast({ forecast, unit }) {
  if (!forecast?.length) return null;

  return (
    <Box sx={{ minWidth: 0 }}>
      <Typography
        component="h2"
        sx={{
          mb: 0.75,
          color: "#17324d",
          fontWeight: 700,
          fontSize: "1rem",
          lineHeight: 1.2,
        }}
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
          gap: 1,
        }}
      >
        {forecast.map((day) => (
          <Paper
            key={day.date}
            className="weather-card"
            elevation={0}
            sx={{
              p: { xs: 1, md: 1.25 },
              minWidth: 0,
              borderRadius: 2,
              border: "1px solid #dce7f3",
              background:
                "linear-gradient(180deg, #ffffff, #edf5ff)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              gap: 0.25,
            }}
          >
            {/* Day */}
            <Typography
              sx={{
                fontWeight: 700,
                color: "#17324d",
                fontSize: "0.9rem",
                lineHeight: 1.2,
              }}
            >
              {day.day}
            </Typography>

            {/* Weather Icon and Description */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 0.5,
                width: "100%",
                minHeight: 36,
              }}
            >
              {day.icon && (
                <Box
                  component="img"
                  src={`https://openweathermap.org/img/wn/${day.icon}@2x.png`}
                  alt=""
                  sx={{
                    width: 36,
                    height: 36,
                    flexShrink: 0,
                    objectFit: "contain",
                  }}
                />
              )}

              <Typography
                sx={{
                  textTransform: "capitalize",
                  color: "#526579",
                  fontSize: "0.75rem",
                  lineHeight: 1.2,
                  overflowWrap: "anywhere",
                }}
              >
                {day.description}
              </Typography>
            </Box>

            {/* Maximum and Minimum Temperature */}
            <Typography
              sx={{
                fontWeight: 800,
                color: "#17324d",
                fontSize: "0.95rem",
                lineHeight: 1.2,
              }}
            >
              {convertTemperature(day.maxTemperature, unit)}°
              {" / "}
              {convertTemperature(day.minTemperature, unit)}°
              {unit}
            </Typography>

            {/* Rain Probability */}
            <Typography
              sx={{
                color: "#526579",
                fontSize: "0.75rem",
                lineHeight: 1.2,
              }}
            >
              🌧️ Rain:{" "}
              {Number.isFinite(day.probabilityOfPrecipitation)
                ? `${Math.round(day.probabilityOfPrecipitation)}%`
                : "--"}
            </Typography>
          </Paper>
        ))}
      </Box>
    </Box>
  );
}

export default Forecast;


