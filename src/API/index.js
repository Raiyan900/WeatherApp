export const getWeather = async (city) => {
  const apiKey = "2fb757d4250fa3f2eb67feaa4b2fa801";

  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
  );

  return await response.json();
}

export const getForecast = async (lat, lon) => {
  const apiKey = "2fb757d4250fa3f2eb67feaa4b2fa801";

  const res = await fetch(
    `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
  );

  return await res.json();
};