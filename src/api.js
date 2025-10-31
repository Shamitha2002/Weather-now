const GEO_URL = "https://geocoding-api.open-meteo.com/v1/search";
const WEATHER_URL = "https://api.open-meteo.com/v1/forecast";

export async function getCoordinates(city) {
  const res = await fetch(`${GEO_URL}?name=${city}&count=1`);
  const data = await res.json();

  if (!data.results) throw new Error("City not found. Try again.");
  const c = data.results[0];

  return {
    name: c.name,
    country: c.country,
    latitude: c.latitude,
    longitude: c.longitude
  };
}

export async function getCurrentWeather(lat, lon) {
  const res = await fetch(
    `${WEATHER_URL}?latitude=${lat}&longitude=${lon}&current_weather=true&timezone=auto`
  );
  const data = await res.json();
  return data.current_weather;
}

export function weatherCodeToText(code) {
  const map = {
    0: "Clear", 1: "Mainly clear", 2: "Partly cloudy", 3: "Overcast",
    61: "Rain", 63: "Heavy rain", 80: "Showers", 95: "Thunderstorm"
  };
  return map[code] || "Unknown";
}
