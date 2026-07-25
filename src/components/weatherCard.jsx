function WeatherCard({ data }) {
  // Current time formatting
  const currentTime = new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  // Dynamic Weather Image from OpenWeatherMap
  const iconUrl = data.icon ? `https://openweathermap.org/img/wn/${data.icon}@4x.png` : "https://openweathermap.org/img/wn/02d@4x.png";

  const getAqiText = (aqi) => {
    switch (aqi) {
      case 1:
        return "Good";
      case 2:
        return "Fair";
      case 3:
        return "Moderate";
      case 4:
        return "Poor";
      case 5:
        return "Very Poor";
      default:
        return "N/A";
    }
  };

  const getAqiColorClass = (aqi) => {
    switch (aqi) {
      case 1:
        return "text-green-600";
      case 2:
        return "text-yellow-600";
      case 3:
        return "text-orange-500";
      case 4:
        return "text-red-600";
      case 5:
        return "text-purple-600";
      default:
        return "text-gray-900";
    }
  };

  return (
    <div className="w-full max-w-lg rounded-xl bg-white/70 backdrop-blur-md shadow-sm border border-white/50 overflow-hidden text-gray-800 font-sans">
      {/* Header Section */}
      <div className="flex justify-between items-center px-6 py-3 border-b border-gray-100 text-xs font-semibold text-gray-500 uppercase tracking-wider">
        <span>CURRENT WEATHER - {data.city}</span>
        <span>{currentTime}</span>
      </div>

      {/* Main Content */}
      <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
        {/* Left Side: Temp & Icon */}
        <div className="flex flex-col">
          <div className="flex items-center -mt-6">
            {/* Dynamic Weather Image */}
            <img src={iconUrl} alt={data.description} className="w-24 h-24 object-contain drop-shadow-sm -ml-4" />

            {/* Temperature */}
            <div className="flex items-start">
              <span className="text-6xl font-bold tracking-tighter text-gray-900">{data.temperature}</span>
              <span className="text-2xl font-medium text-gray-400 mt-1">{data.unit === "imperial" ? "°F" : "°C"}</span>
            </div>
          </div>

          {/* RealFeel & Condition */}
          <div className="mt-1">
            <p className="text-sm font-medium text-gray-600">RealFeel® {data.feelsLike}&deg;</p>
            <p className="text-lg font-bold text-gray-900 capitalize mt-2">{data.description}</p>
          </div>
        </div>

        {/* Right Side: Additional Details */}
        <div className="space-y-3 text-sm divide-y divide-gray-100">
          <div className="flex justify-between items-center pt-1">
            <span className="text-gray-600 font-medium">Heat Index</span>
            <span className="font-bold text-gray-900">{data.feelsLike}&deg;</span>
          </div>

          <div className="flex justify-between items-center pt-3">
            <span className="text-gray-600 font-medium">Air Quality</span>
            <span className={`font-bold ${getAqiColorClass(data.aqi)}`}>{getAqiText(data.aqi)}</span>
          </div>

          <div className="flex justify-between items-center pt-3">
            <span className="text-gray-600 font-medium">Humidity</span>
            <span className="font-bold text-gray-900">{data.humidity}%</span>
          </div>

          <div className="flex justify-between items-center pt-3">
            <span className="text-gray-600 font-medium">Wind</span>
            <span className="font-bold text-gray-900">
              N {data.windSpeed} {data.unit === "imperial" ? "mph" : "km/h"}
            </span>
          </div>

          <div className="flex justify-between items-center pt-3">
            <span className="text-gray-600 font-medium">Wind Gusts</span>
            <span className="font-bold text-gray-900">{data.windGust ? `${data.windGust} ${data.unit === "imperial" ? "mph" : "km/h"}` : "N/A"}</span>
          </div>

          <div className="flex justify-between items-center pt-3">
            <span className="text-gray-600 font-medium">Precipitation</span>
            <span className="font-bold text-gray-900 text-xs">Rain: {data.rain} mm</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WeatherCard;
