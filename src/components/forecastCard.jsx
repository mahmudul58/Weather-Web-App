function ForecastCard({ data }) {
  if (!data || !data.list) return null;

  // Process the 3-hour interval forecast data into daily data
  const getDailyForecast = (list) => {
    const days = {};
    list.forEach((item) => {
      const dateObj = new Date(item.dt * 1000);
      const date = dateObj.toLocaleDateString("en-US", { weekday: "short" });

      if (!days[date]) {
        days[date] = {
          minTemp: item.main.temp_min,
          maxTemp: item.main.temp_max,
          icon: item.weather[0].icon,
          description: item.weather[0].description,
          date: date,
        };
      } else {
        days[date].minTemp = Math.min(days[date].minTemp, item.main.temp_min);
        days[date].maxTemp = Math.max(days[date].maxTemp, item.main.temp_max);
        // We can keep the icon of the middle of the day if we want, or just the first one.
      }
    });
    return Object.values(days).slice(0, 5);
  };

  const dailyForecast = getDailyForecast(data.list);

  return (
    <div className="w-full mt-6">
      <h3 className="text-xl font-bold text-gray-600 mb-4 drop-shadow-md text-center md:text-left">5-Day Forecast</h3>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {dailyForecast.map((day, index) => {
          const iconUrl = `https://openweathermap.org/img/wn/${day.icon}@2x.png`;
          return (
            <div
              key={index}
              className="bg-white/70 backdrop-blur-md rounded-xl shadow-sm border border-white/50 p-4 flex flex-col items-center justify-center transform transition-transform hover:scale-105"
            >
              <span className="font-bold text-gray-700">{index === 0 ? "Today" : day.date}</span>
              <img src={iconUrl} alt={day.description} className="w-16 h-16 object-contain drop-shadow-sm my-1" />
              <span className="text-sm font-medium text-gray-500 capitalize text-center leading-tight mb-2 h-8 flex items-center">{day.description}</span>
              <div className="flex items-center space-x-2">
                <span className="font-bold text-gray-900 text-lg">
                  {Math.round(day.maxTemp)}&deg;{data.unit === "imperial" ? "F" : "C"}
                </span>
                <span className="text-sm font-medium text-gray-400">
                  {Math.round(day.minTemp)}&deg;{data.unit === "imperial" ? "F" : "C"}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ForecastCard;
