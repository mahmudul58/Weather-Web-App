import WeatherCard from "./components/weatherCard";
import ForecastCard from "./components/forecastCard";
import HourlyForecastCard from "./components/hourlyForecastCard";
import { NavBar } from "./components/navBar.jsx";

import { useState, useEffect } from "react";
import { useWeather, useWeatherByCoords, useForecast, useForecastByCoords } from "./hooks/useWeather.js";

function App() {
  const [city, setCity] = useState("");
  const [coords, setCoords] = useState(null);
  const [geoDenied, setGeoDenied] = useState(false);
  const [unit, setUnit] = useState("metric");

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => setCoords(coords),
      () => setGeoDenied(true),
    );
  }, []);
  const { data: cityData, isLoading: cityLoading, isError: cityIsError, error: cityError } = useWeather(city, unit);
  const { data: coordsData, isLoading: coordsLoading, isError: coordsIsError, error: coordsError } = useWeatherByCoords(city ? null : coords, unit);

  const { data: cityForecast, isLoading: cityForecastLoading } = useForecast(city, unit);
  const { data: coordsForecast, isLoading: coordsForecastLoading } = useForecastByCoords(city ? null : coords, unit);

  const data = cityData || coordsData;
  const forecastData = cityForecast || coordsForecast;
  const isLoading = cityLoading || coordsLoading || cityForecastLoading || coordsForecastLoading;
  const isError = cityIsError || coordsIsError;
  const error = cityError || coordsError;
  return (
    <div
      className="min-h-screen flex flex-col items-center pb-10 bg-cover bg-center bg-no-repeat bg-fixed"
      style={{ backgroundImage: `url('https://images.unsplash.com/photo-1428908728789-d2de25dbd4e2?ixlib=rb-4.1.0&q=85&fm=jpg&crop=entropy&cs=srgb&w=1920')` }}
    >
      <NavBar onSearch={setCity} unit={unit} setUnit={setUnit} location={data?.city ? data.city : "Unknown"} />

      <div className="w-full max-w-5xl mt-10 px-4 flex flex-col items-center">
        {isLoading && <p className="text-white">Loading...</p>}
        {isError && <p className="text-red-400">Error: {error?.message}</p>}
        {data && !isLoading && !isError && (
          <div className="w-full space-y-8">
            <div className="flex flex-col md:flex-row gap-6 justify-center items-stretch">
              <div className="flex-1 w-full max-w-lg mx-auto md:mx-0 flex justify-end">
                <WeatherCard data={data} />
              </div>
              <div className="flex-1 w-full max-w-sm mx-auto md:mx-0 flex justify-start">{forecastData && <HourlyForecastCard data={forecastData} />}</div>
            </div>
            <div className="w-full max-w-4xl mx-auto">{forecastData && <ForecastCard data={forecastData} />}</div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
