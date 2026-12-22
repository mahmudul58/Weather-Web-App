# Weather App

A responsive weather app built with React. Search for any city or use your current location to see the weather, air quality and forecast.

**Live demo:** https://weather-app-three-liard.vercel.app/


## Features

- Search weather by city name
- Detect current location with the browser's Geolocation API
- Current temperature, feels-like, humidity, wind, gusts and rain
- Air Quality Index (AQI)
- Next 24 hours forecast (3-hour steps)
- 5-day forecast
- Switch between °C and °F
- Loading and error states
- Responsive layout for mobile and desktop

## Tech Stack

- React 19
- Vite
- Tailwind CSS 4
- TanStack Query
- [OpenWeatherMap API](https://openweathermap.org/api)

## Getting Started

### Requirements

- Node.js 20.19+ or 22.13+
- A free API key from [OpenWeatherMap](https://home.openweathermap.org/api_keys)

### Setup

1. Clone the repository

   ```bash
   git clone https://github.com/mahmudul58/Weather-Web-App.git
   cd Weather-Web-App
   ```

2. Install dependencies

   ```bash
   npm install
   ```

3. Create a `.env` file in the project root

   ```env
   VITE_WEATHER_API_KEY=your_api_key_here
   ```

4. Start the development server

   ```bash
   npm run dev
   ```

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

## Project Structure

```
src/
├── api/          # OpenWeatherMap requests
├── components/   # Navbar and weather cards
├── hooks/        # TanStack Query hooks
├── App.jsx
└── main.jsx
```
