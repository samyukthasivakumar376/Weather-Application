
import React, { useState, useEffect } from "react";

import {
  Container,
  Typography,
  Paper,
  Alert,
  CircularProgress,
  Box,
  Switch,
  Button,
} from "@mui/material";

import CloudIcon from "@mui/icons-material/Cloud";

import SearchBox from "./components/SearchBox";
import InfoBox from "./components/InfoBox";
import WeatherDetails from "./components/WeatherDetails";
import WeatherHighlights from "./components/WeatherHighlights";
import Forecast from "./components/Forecast";

import { getWeatherInfo } from "./services/weatherService";

function WeatherApp() {
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [unit, setUnit] = useState("C");
  const [lastUpdated, setLastUpdated] = useState(null);
  const [lastSearchedCity, setLastSearchedCity] = useState("Chennai");

  // Fetch weather information for the selected city.
  const updateInfo = async (city) => {
    const searchedCity = city?.trim();

    // Validate empty search.
    if (!searchedCity) {
      setError("Please enter a city name before searching.");
      return;
    }

    setLoading(true);
    setError("");
    setLastSearchedCity(searchedCity);

    try {
      const result = await getWeatherInfo(searchedCity);

      setWeather(result);
      setLastUpdated(new Date());
    } catch (err) {
      setError(
        err?.message ||
          "Unable to fetch weather information. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // Load Chennai weather when the application starts.
  useEffect(() => {
    updateInfo("Chennai");
  }, []);

  // Retry the previous search.
  const handleRetry = () => {
    updateInfo(lastSearchedCity);
  };

  // Switch between Celsius and Fahrenheit.
  const handleUnitChange = (event) => {
    setUnit(event.target.checked ? "F" : "C");
  };

  return (
    <Box
      className="weather-dashboard"
      sx={{
        minHeight: "100vh",
        py: { xs: 2, md: 5 },
        px: { xs: 1, sm: 2 },
        background:
          "linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%)",
      }}
    >
      <Container maxWidth="lg" className="dashboard-container">
        <Paper
          elevation={10}
          sx={{
            p: { xs: 2, sm: 3, md: 4 },
            borderRadius: { xs: 3, md: 5 },
            background: "linear-gradient(145deg, #ffffff, #f1f6fc)",
            boxShadow: "0 20px 60px rgba(0, 0, 0, 0.25)",
            overflow: "hidden",
          }}
        >
          {/* Dashboard Header */}
          <Box textAlign="center" sx={{ mb: 3 }}>
            <CloudIcon
              sx={{
                fontSize: 55,
                color: "#1976d2",
              }}
            />

            <Typography
              variant="h3"
              fontWeight="800"
              textAlign="center"
              sx={{
                color: "#17324d",
                mb: 1,
                fontSize: { xs: "2rem", sm: "2.6rem" },
                letterSpacing: "-1px",
              }}
            >
              Weather Dashboard
            </Typography>

            <Typography color="text.secondary">
              Discover the weather anywhere in the world
            </Typography>
          </Box>

          {/* City Search */}
          <SearchBox onSearch={updateInfo} />

          {/* Temperature Unit Switch */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              mt: 3,
              mb: 2,
              gap: 1,
            }}
          >
            <Typography
              fontWeight={unit === "C" ? "bold" : "normal"}
              color={unit === "C" ? "primary" : "text.secondary"}
            >
              °C
            </Typography>

            <Switch
              checked={unit === "F"}
              onChange={handleUnitChange}
              color="primary"
            />

            <Typography
              fontWeight={unit === "F" ? "bold" : "normal"}
              color={unit === "F" ? "primary" : "text.secondary"}
            >
              °F
            </Typography>
          </Box>

          {/* Loading Indicator */}
          {loading && (
            <Box
              textAlign="center"
              sx={{ mt: 3, mb: 3 }}
              role="status"
              aria-live="polite"
            >
              <CircularProgress size={45} />

              <Typography sx={{ mt: 2 }} fontWeight="medium">
                Fetching weather information...
              </Typography>

              <Typography variant="body2" color="text.secondary">
                Please wait while we get the latest weather.
              </Typography>
            </Box>
          )}

          {/* Error Message and Retry Button */}
          {!loading && error && (
            <Alert
              severity="error"
              sx={{ mt: 3, mb: 2 }}
              action={
                <Button
                  color="inherit"
                  size="small"
                  onClick={handleRetry}
                >
                  Retry
                </Button>
              }
            >
              {error}
            </Alert>
          )}

          {/* Weather Dashboard Content */}
          {!loading && weather && !error && (
            <>
              {/* Current Weather */}
              <InfoBox
                info={weather}
                unit={unit}
              />

              {/* Additional Weather Details */}
              <WeatherDetails
                weather={weather}
                unit={unit}
              />

              {/* Five Weather Highlight Cards */}
              <WeatherHighlights
                highlights={weather.highlights}
              />

              {/* Five-Day Forecast */}
              <Forecast
                forecast={weather.forecast}
                unit={unit}
              />
            </>
          )}

          {/* Last Updated Time */}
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

          {/* Dashboard Footer */}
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
