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
  const [loading, setLoading] = useState(true);
  const [unit, setUnit] = useState("C");
  const [lastUpdated, setLastUpdated] = useState(null);
  const [lastSearchedCity, setLastSearchedCity] =
    useState("Chennai");

  const updateInfo = async (city) => {
    const searchedCity = city?.trim();

    if (!searchedCity) {
      setError("Please enter a city name.");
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

 
  useEffect(() => {
  let ignore = false;

  const loadDefaultWeather = async () => {
    try {
      const result = await getWeatherInfo("Chennai");

      if (!ignore) {
        setWeather(result);
        setLastUpdated(new Date());
      }
    } catch (err) {
      if (!ignore) {
        setError(err.message);
      }
    } finally {
      if (!ignore) {
        setLoading(false);
      }
    }
  };

  loadDefaultWeather();

  return () => {
    ignore = true;
  };
}, []);
  const handleRetry = () => {
    updateInfo(lastSearchedCity);
  };

  const handleUnitChange = (event) => {
    setUnit(event.target.checked ? "F" : "C");
  };

  return (
    <Box
      className="weather-dashboard"
      sx={{
        minHeight: "100vh",
        py: { xs: 1, md: 1.5 },
        px: { xs: 1, md: 2 },
        background:
          "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
      }}
    >
      <Container
        maxWidth={false}
        sx={{
          maxWidth: "1600px",
          px: "0 !important",
        }}
      >
        <Paper
          elevation={8}
          sx={{
            p: { xs: 1.5, md: 2 },
            borderRadius: 3,
            background:
              "linear-gradient(145deg, #ffffff, #f1f6fc)",
          }}
        >
          {/* Compact Header */}
          <Box textAlign="center" sx={{ mb: 1 }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 1,
              }}
            >
              <CloudIcon
                sx={{
                  fontSize: { xs: 28, md: 34 },
                  color: "#1976d2",
                }}
              />

              <Typography
                component="h1"
                sx={{
                  fontWeight: 800,
                  color: "#17324d",
                  fontSize: {
                    xs: "1.5rem",
                    md: "1.9rem",
                  },
                  lineHeight: 1.2,
                }}
              >
                Weather Dashboard
              </Typography>
            </Box>

            <Typography
              sx={{
                color: "text.secondary",
                fontSize: "0.8rem",
                mt: 0.25,
              }}
            >
              Discover the weather anywhere in the world
            </Typography>
          </Box>

          {/* Search and Unit Switch */}
          <Box
            sx={{
              display: "flex",
              flexDirection: {
                xs: "column",
                md: "row",
              },
              alignItems: "center",
              justifyContent: "center",
              gap: 1,
              mb: 1,
            }}
          >
            <SearchBox onSearch={updateInfo} />

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 0.25,
              }}
            >
              <Typography
                fontSize="0.85rem"
                fontWeight={unit === "C" ? 700 : 400}
                color={unit === "C" ? "primary" : "text.secondary"}
              >
                °C
              </Typography>

              <Switch
                size="small"
                checked={unit === "F"}
                onChange={handleUnitChange}
                inputProps={{
                  "aria-label": "Switch to Fahrenheit",
                }}
              />

              <Typography
                fontSize="0.85rem"
                fontWeight={unit === "F" ? 700 : 400}
                color={unit === "F" ? "primary" : "text.secondary"}
              >
                °F
              </Typography>
            </Box>
          </Box>

          {/* Loading */}
          {loading && (
            <Box
              textAlign="center"
              sx={{ py: 3 }}
              role="status"
            >
              <CircularProgress size={30} />

              <Typography sx={{ mt: 1 }}>
                Fetching weather information...
              </Typography>
            </Box>
          )}

          {/* Error */}
          {!loading && error && (
            <Alert
              severity="error"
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

          {/* Weather Dashboard */}
          {!loading && weather && !error && (
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 1,
              }}
            >
              {/* Top Row */}
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: {
                    xs: "1fr",
                    md: "minmax(280px, 1fr) minmax(0, 2fr)",
                  },
                  gap: 1,
                  alignItems: "stretch",
                }}
              >
                {/* Current Weather */}
                <Box sx={{ minWidth: 0 }}>
                  <InfoBox
                    info={weather}
                    unit={unit}
                  />
                </Box>

                {/* Weather Details */}
                <Box sx={{ minWidth: 0 }}>
                  <WeatherDetails
                    weather={weather}
                    unit={unit}
                  />
                </Box>
              </Box>

              {/* Weather Highlights */}
              <Box sx={{ minWidth: 0 }}>
                <WeatherHighlights
                  highlights={weather.highlights}
                />
              </Box>

              {/* Five-Day Forecast */}
              <Box sx={{ minWidth: 0 }}>
                <Forecast
                  forecast={weather.forecast}
                  unit={unit}
                />
              </Box>
            </Box>
          )}

          {/* Compact Footer */}
          <Box
            sx={{
              mt: 1,
              pt: 0.75,
              borderTop: "1px solid #dce3ec",
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 0.5,
            }}
          >
            {lastUpdated && (
              <Typography
                color="text.secondary"
                variant="caption"
              >
                Last Updated: {lastUpdated.toLocaleString()}
              </Typography>
            )}

            <Typography
              color="text.secondary"
              variant="caption"
            >
              Powered by OpenWeatherMap
            </Typography>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}

export default WeatherApp;