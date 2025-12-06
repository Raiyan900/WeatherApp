export default function CurrentWeather({ data }) {
  if (!data || !data.main)
    return <p className="text-center text-white text-lg">No weather data yet</p>;

  return (
    <div className="text-center">
      
      <img
        className="w-28 mx-auto mb-2 drop-shadow-xl"
        src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`}
        alt="weather icon"
      />

      <p className="text-6xl font-semibold mb-2">
        {data.main.temp}°C
      </p>

      <p className="text-2xl font-medium">{data.name}</p>

      <p className="text-lg capitalize opacity-90">{data.weather[0].description}</p>

      <div className="flex justify-between mt-6 px-4 text-sm opacity-90">
        <div className="text-left">
          <p className="font-semibold">{data.main.humidity}%</p>
          <p>Humidity</p>
        </div>

        <div className="text-right">
          <p className="font-semibold">{data.wind.speed} km/h</p>
          <p>Wind Speed</p>
        </div>
      </div>

    </div>
  );
}
