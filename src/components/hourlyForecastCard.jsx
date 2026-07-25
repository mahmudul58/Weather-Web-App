function HourlyForecastCard({ data }) {
  if (!data || !data.list) return null;

  // Get next 8 items (24 hours)
  const hourlyForecast = data.list.slice(0, 8);

  return (
    <div className="w-full h-[360px] rounded-xl bg-white/70 backdrop-blur-md shadow-sm border border-white/50 overflow-hidden text-gray-800 font-sans flex flex-col">
      <div className="px-6 py-4 border-b border-white/50 text-xs font-semibold text-gray-600 uppercase tracking-wider bg-white/40 shrink-0">Hourly Forecast (Next 24h)</div>
      <div className="p-2 flex-1 overflow-y-auto space-y-1">
        {hourlyForecast.map((hour, index) => {
          const dateObj = new Date(hour.dt * 1000);
          const time = dateObj.toLocaleTimeString("en-US", { hour: "numeric", hour12: true });
          const iconUrl = `https://openweathermap.org/img/wn/${hour.weather[0].icon}.png`;

          return (
            <div key={index} className="flex items-center justify-between p-3 hover:bg-white/50 rounded-lg transition-colors cursor-default">
              <span className="w-16 font-medium text-gray-600 text-sm">{time}</span>
              <div className="flex items-center space-x-2 flex-1 justify-center">
                <img src={iconUrl} alt={hour.weather[0].description} className="w-8 h-8 object-contain drop-shadow-sm" />
                <span className="text-sm text-gray-500 capitalize hidden sm:block w-20 truncate">{hour.weather[0].description}</span>
              </div>
              <span className="font-bold text-gray-900 text-base">
                {Math.round(hour.main.temp)}&deg;{data.unit === "imperial" ? "F" : "C"}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default HourlyForecastCard;
