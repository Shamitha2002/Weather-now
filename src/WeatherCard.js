import React from "react";
import { weatherCodeToText } from "./api";

export default function WeatherCard({ location, weather }) {
  return (
    <div className="card">
      <h2>{location.name} ({location.country})</h2>
      <h1>{Math.round(weather.temperature)}°C</h1>
      <p><b>Condition:</b> {weatherCodeToText(weather.weathercode)}</p>
      <p><b>Wind:</b> {weather.windspeed} m/s</p>
      <p className="time">{new Date(weather.time).toLocaleString()}</p>
    </div>
  );
}
