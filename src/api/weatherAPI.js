const Base_URL = "https://api.openweathermap.org/data/2.5/weather";
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

async function fetchAQI(lat, lon) {
  try {
    const aqiUrl = `https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${API_KEY}`;
    const aqiResponse = await fetch(aqiUrl);
    const aqiData = await aqiResponse.json();
    return aqiData.list && aqiData.list[0] ? aqiData.list[0].main.aqi : null;
  } catch (error) {
    console.error("Failed to fetch AQI", error);
    return null;
  }
}

export async function getweather(city, unit = "metric") {
  const url = `${Base_URL}?q=${city}&appid=${API_KEY}&units=${unit}`;

  const response = await fetch(url);
  const data = await response.json();

  // Fetch AQI
  const aqi = await fetchAQI(data.coord.lat, data.coord.lon);

  return {
    city: data.name,
    temperature: Math.round(data.main.temp),
    feelsLike: Math.round(data.main.feels_like),
    condition: data.weather[0].main,
    description: data.weather[0].description,
    icon: data.weather[0].icon,
    humidity: data.main.humidity,
    windSpeed: Math.round(data.wind.speed * 3.6), // m/s to km/h
    windGust: data.wind.gust ? Math.round(data.wind.gust * 3.6) : 0,
    rain: data.rain && data.rain["1h"] ? data.rain["1h"] : 0,
    aqi: aqi,
    unit: unit,
  };
}

export async function getweatherByCoords(lat, lng, unit = "metric") {
  const url = `${Base_URL}?lat=${lat}&lon=${lng}&appid=${API_KEY}&units=${unit}`;

  const response = await fetch(url);
  const data = await response.json();

  // Fetch AQI
  const aqi = await fetchAQI(lat, lng);

  return {
    city: data.name,
    temperature: Math.round(data.main.temp),
    feelsLike: Math.round(data.main.feels_like),
    condition: data.weather[0].main,
    description: data.weather[0].description,
    icon: data.weather[0].icon,
    humidity: data.main.humidity,
    windSpeed: Math.round(data.wind.speed * 3.6),
    windGust: data.wind.gust ? Math.round(data.wind.gust * 3.6) : 0,
    rain: data.rain && data.rain["1h"] ? data.rain["1h"] : 0,
    aqi: aqi,
    unit: unit,
  };
}

const FORECAST_URL = "https://api.openweathermap.org/data/2.5/forecast";

export async function getForecast(city, unit = "metric") {
  const url = `${FORECAST_URL}?q=${city}&appid=${API_KEY}&units=${unit}`;

  const response = await fetch(url);
  const data = await response.json();
  data.unit = unit;
  return data;
}

export async function getForecastByCoords(lat, lng, unit = "metric") {
  const url = `${FORECAST_URL}?lat=${lat}&lon=${lng}&appid=${API_KEY}&units=${unit}`;

  const response = await fetch(url);
  const data = await response.json();
  data.unit = unit;
  return data;
}
