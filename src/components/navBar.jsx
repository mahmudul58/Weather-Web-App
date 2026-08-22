import { useState } from "react";

export function NavBar({ onSearch, location, setUnit, unit }) {
  const [text, setText] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (text.trim()) {
      onSearch(text);
    }
  }

  return (
    <nav className="w-[95%] max-w-230 mx-auto mt-6 sticky top-6 z-50 flex flex-wrap items-center justify-between gap-4 px-6 py-4 bg-slate-600/30 sm:backdrop-blur-lg border border-white/10 text-white shadow-xl rounded-2xl">
      {/* Left side: Title and Toggle */}
      <div className="flex items-center gap-4 flex-wrap">
        <h1 className="text-xl font-mono font-bold tracking-wide">Weather App</h1>

        {/* Toggle C / F */}
        <div onClick={() => setUnit(unit === "metric" ? "imperial" : "metric")} className="flex items-center bg-slate-800/40 rounded-full p-1 cursor-pointer transition-colors shrink-0">
          <div
            className={`rounded-full w-8 h-8 flex items-center justify-center font-medium text-sm transition-all duration-300 ${unit === "metric" ? "bg-white text-slate-900 shadow-sm" : "text-gray-200 hover:text-white"}`}
          >
            &deg;C
          </div>
          <div
            className={`rounded-full w-8 h-8 flex items-center justify-center font-medium text-sm transition-all duration-300 ${unit === "imperial" ? "bg-white text-slate-900 shadow-sm" : "text-gray-200 hover:text-white"}`}
          >
            &deg;F
          </div>
        </div>
      </div>

      {/* Right side: Location and Search */}
      <div className="flex items-center gap-4 flex-wrap">
        {/* Location */}
        <div className="flex items-center gap-1.5 text-gray-50">
          <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
          </svg>
          <span className="font-medium whitespace-nowrap">{location}</span>
        </div>

        {/* Search Box and Button */}
        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg className="w-5 h-5 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
              </svg>
            </div>
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="w-32 sm:w-48 pl-10 pr-4 py-2 rounded-full bg-white/90 text-gray-900 outline-none placeholder-gray-600 font-medium focus:bg-white transition-colors"
              placeholder="City Name"
            />
          </div>
          <button type="submit" className="bg-blue-600 text-white px-5 py-2 rounded-full font-bold hover:bg-blue-500 transition-colors shadow-md shrink-0">
            Search
          </button>
        </form>
      </div>
    </nav>
  );
}
