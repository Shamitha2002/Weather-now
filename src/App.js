import React, { useState } from 'react';
import { getCoordinates, getCurrentWeather } from './api';
import WeatherCard from './WeatherCard';
import React, { useState } from 'react';
import { getCoordinates, getCurrentWeather } from './api';
import WeatherCard from './WeatherCard';
import './style.css';

export default function App() {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [location, setLocation] = useState(null);
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState('');

  async function handleSearch(e) {
    e.preventDefault();
    setError('');
    setWeather(null);
    setLocation(null);

    if (!query.trim()) {
      setError('Please enter a city name.');
      return;
    }

    setLoading(true);
    try {
      const coords = await getCoordinates(query.trim());
      const cw = await getCurrentWeather(coords.latitude, coords.longitude);
      setLocation({ name: coords.name, country: coords.country });
      setWeather(cw);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app">
      <h1>Weather Now</h1>
      <p className="muted">Search any city to get current weather 🌤️</p>

      <form onSubmit={handleSearch} className="search-box">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Enter city name"
        />
        <button disabled={loading}>
          {loading ? 'Searching...' : 'Search'}
        </button>
      </form>

      {error && <div className="error">{error}</div>}

      {weather && location && (
        <WeatherCard weather={weather} location={location} />
      )}
    </div>
  );
}
