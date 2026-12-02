
import React, { useState } from "react";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import SearchIcon from "@mui/icons-material/Search";

function SearchBox({ onSearch }) {

  const [city, setCity] = useState("");

  const handleChange = (event) => {
    setCity(event.target.value);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (city.trim().length < 2) {
      return;
    }

    onSearch(city.trim());
    setCity("");
  };

  const isInvalid = city.trim().length < 2;

  return (
    <div>
      <h2>Search Weather by City</h2>

      <form onSubmit={handleSubmit}>

        <TextField
          label="Enter City Name"
          placeholder="Example: Chennai"
          value={city}
          onChange={handleChange}
          fullWidth
          helperText={
            city.trim().length === 0
              ? "Please enter a city name"
              : isInvalid
              ? "City name must contain at least 2 characters"
              : " "
          }
          error={isInvalid}
        />

        <br />
        <br />

        <Button
          type="submit"
          variant="contained"
          startIcon={<SearchIcon />}
          disabled={isInvalid}
        >
          Search Weather
        </Button>

      </form>
    </div>
  );
}

export default SearchBox;
