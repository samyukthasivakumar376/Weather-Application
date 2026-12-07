
import {
  Box,
  Paper,
  Typography,
  Chip,
} from "@mui/material";

function InfoBox({ info, unit }) {
  if (!info) return null;

  const convertTemperature = (temperature) => {
    const value =
      unit === "F"
        ? (temperature * 9) / 5 + 32
        : temperature;

    return Math.round(value);
  };

  const temperature = convertTemperature(info.temperature);
  const minTemperature = convertTemperature(info.minTemperature);
  const maxTemperature = convertTemperature(info.maxTemperature);

  const iconUrl = info.weatherIcon
    ? `https://openweathermap.org/img/wn/${info.weatherIcon}@4x.png`
    : null;

  return (
    <Paper
      elevation={3}
      className="weather-card"
      sx={{
        mt: 3,
        p: { xs: 2, sm: 3, md: 4 },
        borderRadius: 4,
        background:
          "linear-gradient(135deg, #dceeff 0%, #f4f8ff 100%)",
        overflow: "hidden",
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          flexWrap: "wrap",
          gap: 2,
        }}
      >
        <Box>
          <Typography
            variant="overline"
            color="primary"
            fontWeight="bold"
          >
            CURRENT WEATHER
          </Typography>

          <Typography
            variant="h4"
            fontWeight="800"
            sx={{ color: "#17324d" }}
          >
            {info.city}
          </Typography>

          <Typography color="text.secondary">
            {info.country}
          </Typography>

          <Chip
            label={info.description}
            color="primary"
            variant="outlined"
            sx={{
              mt: 2,
              textTransform: "capitalize",
              fontWeight: 600,
            }}
          />
        </Box>

        {iconUrl && (
          <Box
            component="img"
            src={iconUrl}
            alt={info.description}
            sx={{
              width: { xs: 90, sm: 130 },
              height: { xs: 90, sm: 130 },
              objectFit: "contain",
            }}
          />
        )}
      </Box>

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 3,
          mt: 2,
        }}
      >
        <Typography
          sx={{
            fontSize: { xs: "3.5rem", sm: "5rem" },
            fontWeight: 800,
            color: "#102a43",
            lineHeight: 1,
          }}
        >
          {temperature}°
          {unit}
        </Typography>

        <Box>
          <Typography color="text.secondary">
            Today's temperature
          </Typography>

          <Typography
            fontWeight="bold"
            sx={{ color: "#17324d", mt: 0.5 }}
          >
            H: {maxTemperature}° {unit}
            {"  "}
            L: {minTemperature}° {unit}
          </Typography>
        </Box>
      </Box>
    </Paper>
  );
}

export default InfoBox;
