
import React, { useState, useEffect } from "react";

import {
  Container,
  Typography,
  Paper,
  Alert,
  CircularProgress,
  Box,
  Switch,
  FormControlLabel,
} from "@mui/material";

import CloudIcon from "@mui/icons-material/Cloud";

import SearchBox from "./components/SearchBox";
import InfoBox from "./components/InfoBox";
import Forecast from "./components/Forecast";
import { getWeatherInfo } from "./services/weatherService";

function WeatherApp() {

  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [unit, setUnit] = useState("C");
  const [lastUpdated, setLastUpdated] = useState(null);

  const updateInfo = async (city) => {

    setLoading(true);
    setError("");

    try {
      const result = await getWeatherInfo(city);

      setWeather(result);
      setLastUpdated(new Date());

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    updateInfo("Chennai");
  }, []);

  const handleUnitChange = (event) => {
    setUnit(event.target.checked ? "F" : "C");
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        py: 5,
        background: "linear-gradient(135deg, #0d1b2a, #1b4965)",
      }}
    >

      <Container maxWidth="md">

        <Paper
          elevation={5}
          sx={{
            padding: { xs: 2, sm: 4 },
            borderRadius: 4,
            backgroundColor: "#f5f8fc",
          }}
        >

          <Box textAlign="center" sx={{ mb: 3 }}>

            <CloudIcon
              sx={{ fontSize: 55, color: "#1976d2" }}
            />

            <Typography
              variant="h3"
              fontWeight="bold"
              color="primary"
              sx={{ fontSize: { xs: "2rem", sm: "3rem" } }}
            >
              Weather App
            </Typography>

            <Typography color="text.secondary">
              Discover the weather anywhere in the world
            </Typography>

          </Box>

          <SearchBox onSearch={updateInfo} />

          <Box
            display="flex"
            justifyContent="center"
            sx={{ mt: 2 }}
          >
            <FormControlLabel
              control={
                <Switch
                  checked={unit === "F"}
                  onChange={handleUnitChange}
                />
              }
              label={unit === "C" ? "Celsius (°C)" : "Fahrenheit (°F)"}
            />
          </Box>

          {loading && (
            <Box textAlign="center" sx={{ mt: 3 }}>
              <CircularProgress />
              <Typography sx={{ mt: 1 }}>
                Fetching weather information...
              </Typography>
            </Box>
          )}

          {error && (
            <Alert severity="error" sx={{ mt: 3 }}>
              {error}
            </Alert>
          )}

          
          {!loading && weather && !error && (
          <>
          <InfoBox info={weather} unit={unit} />
          <Forecast forecast={weather?.forecast} unit={unit} />
          </>
           )}


          {lastUpdated && (
            <Typography
              textAlign="center"
              color="text.secondary"
              variant="body2"
              sx={{ mt: 2 }}
            >
              Last Updated: {lastUpdated.toLocaleString()}
            </Typography>
          )}

          <Typography
            textAlign="center"
            color="text.secondary"
            variant="caption"
            display="block"
            sx={{ mt: 4 }}
          >
            Weather data powered by OpenWeatherMap
          </Typography>

        </Paper>

      </Container>

    </Box>
  );
}

export default WeatherApp;
