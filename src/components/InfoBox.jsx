import { Box, Paper, Typography, Chip } from "@mui/material";
import { convertTemperature } from "../utils/temperature";

export default function InfoBox({ info, unit }) {
  if (!info) return null;

  return (
    <Paper
      elevation={0}
      className="weather-card"
      sx={{
        p: { xs: 1.5, md: 1.5 },
        height: "100%",
        boxSizing: "border-box",
        borderRadius: 3,
        textAlign: "center",
        background: "linear-gradient(135deg, #dbeafe, #eff6ff)",
        color: "#17324d",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: 0.5,
      }}
    >
      {/* City and Country */}
      <Typography
        fontWeight="bold"
        sx={{
          fontSize: { xs: "1.1rem", md: "1.25rem" },
          lineHeight: 1.2,
        }}
      >
        {info.city}, {info.country}
      </Typography>

      {/* Weather Icon and Temperature */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 0.5,
          my: 0,
        }}
      >
        {info.weatherIcon && (
          <Box
            component="img"
            src={`https://openweathermap.org/img/wn/${info.weatherIcon}@2x.png`}
            alt={info.description || "Weather condition"}
            sx={{
              width: { xs: 48, md: 56 },
              height: { xs: 48, md: 56 },
            }}
          />
        )}

        <Typography
          fontWeight="bold"
          sx={{
            fontSize: { xs: "2rem", md: "2.5rem" },
            lineHeight: 1,
          }}
        >
          {convertTemperature(info.temperature, unit)}°{unit}
        </Typography>
      </Box>

      {/* Weather Description */}
      <Typography
        sx={{
          textTransform: "capitalize",
          fontSize: "0.9rem",
          fontWeight: 500,
          lineHeight: 1.2,
        }}
      >
        {info.description}
      </Typography>

      {/* Maximum and Minimum Temperature */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: 0.5,
          mt: 0.5,
        }}
      >
        <Chip
          size="small"
          label={`H: ${convertTemperature(info.maxTemperature, unit)}°${unit}`}
          color="error"
          variant="outlined"
          sx={{ height: 22, fontSize: "0.7rem" }}
        />

        <Chip
          size="small"
          label={`L: ${convertTemperature(info.minTemperature, unit)}°${unit}`}
          color="primary"
          variant="outlined"
          sx={{ height: 22, fontSize: "0.7rem" }}
        />
      </Box>
    </Paper>
  );
}