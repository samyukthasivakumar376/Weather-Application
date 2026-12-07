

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
        flexDirection: { xs: "column", sm: "row" },
        gap: 1.5,
        width: "100%",
        maxWidth: 650,
        mx: "auto",
        mt: 3,
      }}
    >
      <TextField
        fullWidth
        value={city}
        onChange={(event) => {
          setCity(event.target.value);
          if (error) setError("");
        }}
        placeholder="Search city or location..."
        error={Boolean(error)}
        helperText={error || " "}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <LocationCityIcon color="action" />
            </InputAdornment>
          ),
        }}
        sx={{
          "& .MuiOutlinedInput-root": {
            borderRadius: 3,
            backgroundColor: "#ffffff",
          },
        }}
      />

      <Button
        type="submit"
        variant="contained"
        startIcon={<SearchIcon />}
        sx={{
          minWidth: { xs: "100%", sm: 145 },
          height: 56,
          borderRadius: 3,
          fontWeight: 700,
          textTransform: "none",
          fontSize: "1rem",
          background: "linear-gradient(135deg, #1976d2, #1565c0)",
          "&:hover": {
            background: "linear-gradient(135deg, #1565c0, #0d47a1)",
          },
        }}
      >
        Search
      </Button>
    </Box>
  );
}

export default SearchBox;
