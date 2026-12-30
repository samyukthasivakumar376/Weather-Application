# Weather Application

Student: Samyuktha A S  
Domain: Frontend Development  
Project: Weather Application  
GitHub: https://github.com/samyukthasivakumar376/Weather-Application

## 1. Overview

The Weather Application is a responsive web application developed using React and Material UI. It allows users to search for locations around the world and view current weather information along with upcoming weather forecasts.

The application integrates the OpenWeatherMap API to retrieve real-time weather information and display it in a user-friendly dashboard.

## 2. Tech Stack

- React.js
- JavaScript
- Vite
- Material UI (MUI)
- CSS3
- OpenWeatherMap API
- Git and GitHub

## 3. Features

- Search weather by city or location.
- Display current temperature and weather conditions.
- Display feels-like, minimum and maximum temperatures.
- Show atmospheric pressure and humidity.
- Display wind speed.
- Show upcoming five-day weather forecast.
- Display weather icons based on conditions.
- Celsius and Fahrenheit temperature conversion.
- Loading indicators and error handling.
- Responsive weather dashboard.

## 4. Screenshots

Project screenshots will be added here.

### Weather Dashboard

![Weather Dashboard](screenshots/weather-dashboard.png)

## 5. Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

1. Clone the repository:

   `git clone https://github.com/samyukthasivakumar376/Weather-Application.git`

2. Open the project folder:

   `cd Weather-Application`

3. Install dependencies:

   `npm install`

4. Create a `.env` file in the project root.

5. Add your OpenWeatherMap API key:

   `VITE_WEATHER_API_KEY=your_api_key_here`

6. Start the development server:

   `npm run dev`

## 6. Environment Variables

| Variable | Description |
|---|---|
| VITE_WEATHER_API_KEY | OpenWeatherMap API key |

Never commit the actual API key.

## 7. Build and Quality Checks

Run the production build:

`npm run build`

Run lint:

`npm run lint`

## 8. API Provider

OpenWeatherMap: https://openweathermap.org/api

## 9. Known Limitations

- Weather information depends on the availability and accuracy of the external weather API.
- Forecast information is based on the provider's available forecast data.

## 10. Author

**Samyuktha A S**  
B.Tech Bioinformatics  
SASTRA Deemed University

## Live demo
https://weather-application-taupe-two.vercel.app/