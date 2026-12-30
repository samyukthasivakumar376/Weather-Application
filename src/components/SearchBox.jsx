import { useState } from "react";
import {
  Box,
  TextField,
  Button,
  InputAdornment,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import LocationCityIcon from "@mui/icons-material/LocationCity";

function SearchBox({ onSearch }) {
  const [city, setCity] = useState("");
  const [error, setError] = useState("");

  const handleSearch = (event) => {
    event.preventDefault();

    const searchCity = city.trim();

    if (searchCity.length < 2) {
      setError("Please enter a valid city name.");
      return;
    }

    setError("");
    onSearch(searchCity);
    setCity("");
  };

  return (
    <Box
      component="form"
      onSubmit={handleSearch}
      sx={{
        display: "flex",
        flexDirection: { xs: "row", sm: "row" },
        alignItems: "flex-start",
        gap: 1,
        width: "100%",
        maxWidth: 600,
        mx: "auto",
        mt: 1.5,
      }}
    >
      <TextField
        fullWidth
        size="small"
        value={city}
        onChange={(event) => {
          setCity(event.target.value);
          if (error) setError("");
        }}
        placeholder="Search city or location..."
        error={Boolean(error)}
        helperText={error || undefined}
        inputProps={{
          "aria-label": "Search city or location",
        }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <LocationCityIcon
                color="action"
                fontSize="small"
              />
            </InputAdornment>
          ),
        }}
        sx={{
          minWidth: 0,
          "& .MuiOutlinedInput-root": {
            borderRadius: 2.5,
            backgroundColor: "#ffffff",
            height: { xs: 42, sm: 44 },
          },
          "& .MuiInputBase-input": {
            fontSize: { xs: "0.85rem", sm: "0.95rem" },
          },
        }}
      />

      <Button
        type="submit"
        variant="contained"
        startIcon={<SearchIcon />}
        sx={{
          minWidth: { xs: 90, sm: 115 },
          height: { xs: 42, sm: 44 },
          borderRadius: 2.5,
          fontWeight: 700,
          textTransform: "none",
          fontSize: "0.9rem",
          background:
            "linear-gradient(135deg, #1976d2, #1565c0)",
          "&:hover": {
            background:
              "linear-gradient(135deg, #1565c0, #0d47a1)",
          },
        }}
      >
        Search
      </Button>
    </Box>
  );
}

export default SearchBox;