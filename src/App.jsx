import { useState } from "react";
import { getWeather, getForecast } from "./API/index.js";
import CurrentWeather from "./components/CurrentWeather.jsx";
import ForecastList from "./components/ForeCastList.jsx";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [Forecast, setForecast] = useState(null);

  const handleSearch = async () => {
    if (!city) return alert("Enter a city name");

    // 1. Get current weather
    const data = await getWeather(city);
    setWeather(data);

    const lat = data.coord.lat;
    const lon = data.coord.lon;

    // 2. Get forecast
    const forecastData = await getForecast(lat, lon);

    // forecast list (3-hour intervals)
    setForecast(forecastData.list);
  };

  return (
    <div className="min-h-screen bg-[#0A2647] flex items-center justify-center p-4">
      <div className="bg-gradient-to-br from-teal-300 to-blue-500 
                      rounded-3xl w-[380px] p-6 shadow-xl text-white">

        <div className="flex items-center bg-white rounded-full px-4 py-2 mb-6">
          <input
            type="text"
            placeholder="Search city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="flex-1 bg-transparent text-black outline-none text-lg"
          />
          <button
            onClick={handleSearch}
            className="text-black text-xl"
          >
            🔍
          </button>
        </div>

        <CurrentWeather data={weather} />
        <ForecastList list={Forecast} />
      </div>
    </div>
  );
}

export default App;
