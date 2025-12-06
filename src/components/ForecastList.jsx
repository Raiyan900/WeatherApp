export default function ForecastList({ list }) {
  if (!list) return null;

  const daily = list.filter((_, i) => i % 8 === 0).slice(0, 5);

  return (
    <div className="w-full flex justify-center mt-10">
      <div className="flex flex-row gap-6 flex-wrap justify-center max-w-[600px]">
        {daily.map((item, index) => (
          <div
            key={index}
            className="bg-white/20 backdrop-blur-lg
                       rounded-2xl px-6 py-5
                       text-white text-center
                       shadow-lg border border-white/10
                       w-32"
          >
            {/* Day */}
            <p className="font-semibold text-sm mb-1">
              {new Date(item.dt * 1000).toLocaleDateString("en-US", {
                weekday: "short",
              })}
            </p>

            {/* Icon */}
            <img
              src={`https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`}
              className="w-12 mx-auto -mt-1"
            />

            {/* Temp */}
            <p className="text-lg font-bold mt-1">
              {item.main.temp.toFixed(1)}°C
            </p>

            {/* Weather */}
            <p className="text-sm opacity-90">
              {item.weather[0].main}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
