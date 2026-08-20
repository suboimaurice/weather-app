import { useState, useEffect } from 'react'
import {
  getWeatherByCoords,
  getWeatherByCity,
  getForecastByCoords,
  getForecastByCity,
} from './services/weatherService'
import SearchBar from './components/SearchBar'
import CurrentWeather from './components/CurrentWeather'
import Forecast from './components/Forecast'
import Loading from './components/Loading'
import './App.css'

function App() {
  const [weather, setWeather] = useState(null)
  const [forecast, setForecast] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)

  // Load current location weather + forecast on first load
  useEffect(() => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported')
      setLoading(false)
      return
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords
          const [weatherData, forecastData] = await Promise.all([
            getWeatherByCoords(latitude, longitude),
            getForecastByCoords(latitude, longitude),
          ])
          setWeather(weatherData)
          setForecast(forecastData)
          setError(null)
        } catch (err) {
          setError(err.message)
        } finally {
          setLoading(false)
        }
      },
      (err) => {
        setError(err.message || 'Unable to get location')
        setLoading(false)
      }
    )
  }, [])

  // Search handler – fetches both current weather and forecast
  const handleSearch = async (city) => {
    try {
      setLoading(true)
      setError(null)
      const [weatherData, forecastData] = await Promise.all([
        getWeatherByCity(city),
        getForecastByCity(city),
      ])
      setWeather(weatherData)
      setForecast(forecastData)
    } catch (err) {
      setError(err.message)
      setWeather(null)
      setForecast(null)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Weather App</h1>
        <p>Learning React + OpenWeather</p>
      </header>

      <SearchBar onSearch={handleSearch} />

      <main className="main">
        {loading && <Loading />}

        {error && !loading && (
          <div className="error">
            <p>{error}</p>
          </div>
        )}

        {weather && !loading && !error && (
          <>
            <CurrentWeather data={weather} />
            <Forecast data={forecast} />
          </>
        )}
      </main>
    </div>
  )
}

export default App