export default function ForecastCard({ item }) {
  return (
    <div className="forecast-card">
      <h4>{item.dt_txt}</h4>
      <p>{item.main.temp}°C</p>
      <p>{item.weather[0].description}</p>
    </div>
  );
}
