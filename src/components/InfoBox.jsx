

import React from "react";
import {
  Card,
  CardContent,
  Typography,
  Box,
  Grid,
} from "@mui/material";

import WbSunnyIcon from "@mui/icons-material/WbSunny";
import CloudIcon from "@mui/icons-material/Cloud";
import ThunderstormIcon from "@mui/icons-material/Thunderstorm";
import AcUnitIcon from "@mui/icons-material/AcUnit";
import WaterDropIcon from "@mui/icons-material/WaterDrop";
import AirIcon from "@mui/icons-material/Air";
import DeviceThermostatIcon from "@mui/icons-material/DeviceThermostat";

function InfoBox({ info, unit }) {

  const temp = info.temperature;

  const getWeatherIcon = () => {
    if (temp <= 0) return <AcUnitIcon sx={{ fontSize: 75 }} />;

    const condition = info.weatherMain?.toLowerCase();

    if (condition === "thunderstorm") {
      return <ThunderstormIcon sx={{ fontSize: 75 }} />;
    }

    if (condition === "rain" || condition === "drizzle") {
      return <WaterDropIcon sx={{ fontSize: 75 }} />;
    }

    if (condition === "snow") {
      return <AcUnitIcon sx={{ fontSize: 75 }} />;
    }

    if (condition === "clouds" || condition === "mist" ||
        condition === "fog" || condition === "haze") {
      return <CloudIcon sx={{ fontSize: 75 }} />;
    }

    return <WbSunnyIcon sx={{ fontSize: 75 }} />;
  };

  const convertTemp = (value) => {
    if (unit === "F") {
      return (value * 9 / 5) + 32;
    }
    return value;
  };

  const getTemperatureColor = () => {
    if (temp > 30) return "#ff5252";
    if (temp < 10) return "#42a5f5";
    return "#ffffff";
  };

  const getBackground = () => {
    if (temp <= 0) return "linear-gradient(135deg, #263b68, #9bbbd8)";
    if (info.weatherMain === "Rain" ||
        info.weatherMain === "Thunderstorm") {
      return "linear-gradient(135deg, #26364a, #607d8b)";
    }
    if (info.weatherMain === "Clouds" ||
        info.weatherMain === "Mist") {
      return "linear-gradient(135deg, #546e7a, #90a4ae)";
    }
    return "linear-gradient(135deg, #1565c0, #42a5f5)";
  };

  const displayTemp = (value) =>
    `${convertTemp(value).toFixed(1)}°${unit}`;

  return (
    <Card
      sx={{
        maxWidth: 650,
        margin: "30px auto",
        borderRadius: 4,
        background: getBackground(),
        color: "white",
        boxShadow: 6,
      }}
    >
      <CardContent sx={{ padding: 4 }}>

        <Box textAlign="center">

          <Typography variant="h4" fontWeight="bold">
            {info.city}, {info.country}
          </Typography>

          <Typography variant="subtitle1" sx={{ mt: 1 }}>
            {info.description}
          </Typography>

          <Box sx={{ my: 2 }}>
            {getWeatherIcon()}
          </Box>

          <Typography
            variant="h2"
            fontWeight="bold"
            sx={{ color: getTemperatureColor() }}
          >
            {displayTemp(info.temperature)}
          </Typography>

          <Typography variant="body1">
            Current temperature
          </Typography>

        </Box>

        <Grid container spacing={2} sx={{ mt: 3 }}>

          <Grid size={{ xs: 12, sm: 4 }}>
            <Box textAlign="center">
              <DeviceThermostatIcon />
              <Typography variant="body2">
                Min / Max
              </Typography>
              <Typography fontWeight="bold">
                {displayTemp(info.minTemperature)} /
                {displayTemp(info.maxTemperature)}
              </Typography>
            </Box>
          </Grid>

          <Grid size={{ xs: 12, sm: 4 }}>
            <Box textAlign="center">
              <WaterDropIcon />
              <Typography variant="body2">
                Humidity
              </Typography>
              <Typography fontWeight="bold">
                {info.humidity}%
              </Typography>
            </Box>
          </Grid>

          <Grid size={{ xs: 12, sm: 4 }}>
            <Box textAlign="center">
              <AirIcon />
              <Typography variant="body2">
                Wind Speed
              </Typography>
              <Typography fontWeight="bold">
                {info.windSpeed} m/s
              </Typography>
            </Box>
          </Grid>

        </Grid>

      </CardContent>
    </Card>
  );
}

export default InfoBox;

