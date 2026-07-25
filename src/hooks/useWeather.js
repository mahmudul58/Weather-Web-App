import { useQuery } from "@tanstack/react-query";
import { getweather, getweatherByCoords, getForecast, getForecastByCoords } from "../api/weatherAPI";

export function useWeather(city, unit = "metric") {
  return useQuery({
    queryKey: ["weather", city, unit],
    queryFn: () => getweather(city, unit),
    enabled: !!city,
    retry: false,
  });
}

export function useWeatherByCoords(coords, unit = "metric") {
  return useQuery({
    queryKey: ["weatherByCoords", coords, unit],
    queryFn: () => getweatherByCoords(coords.latitude, coords.longitude, unit),
    enabled: !!coords,
    retry: false,
  });
}

export function useForecast(city, unit = "metric") {
  return useQuery({
    queryKey: ["forecast", city, unit],
    queryFn: () => getForecast(city, unit),
    enabled: !!city,
    retry: false,
  });
}

export function useForecastByCoords(coords, unit = "metric") {
  return useQuery({
    queryKey: ["forecastByCoords", coords, unit],
    queryFn: () => getForecastByCoords(coords.latitude, coords.longitude, unit),
    enabled: !!coords,
    retry: false,
  });
}
