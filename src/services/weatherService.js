const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY
const BASE_URL = 'https://api.openweathermap.org/data/2.5'

// Get weather by coords
export async function getWeatherByCoords(lat, lon) {
  if (!API_KEY) {
    throw new Error('OpenWeather API key is missing. Check your .env file.')
  }

  const url = `${BASE_URL}/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`

  const response = await fetch(url)

  if (!response.ok) {
    throw new Error(`Weather request failed: ${response.status}`)
  }

  const data = await response.json()
  return data
}

// Get Weather by city
export async function getWeatherByCity(city) {
  if (!API_KEY) {
    throw new Error('OpenWeather API key is missing. Check your .env file.')
  }

  const url = `${BASE_URL}/weather?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`

  const response = await fetch(url)

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error('City not found')
    }
    throw new Error(`Weather request failed: ${response.status}`)
  }

  const data = await response.json()
  return data
}

// === FORECASTING === //
// Get forecast by coords
export async function getForecastByCoords(lat, lon) {
  if (!API_KEY) {
    throw new Error('OpenWeather API key is missing. Check your .env file.')
  }

  const url = `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`

  const response = await fetch(url)
  if (!response.ok) {
    throw new Error(`Forecast request failed: ${response.status}`)
  }

  return response.json()
}

// Get forecast by city
export async function getForecastByCity(city) {
  if (!API_KEY) {
    throw new Error('OpenWeather API key is missing. Check your .env file.')
  }

  const url = `${BASE_URL}/forecast?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`

  const response = await fetch(url)
  if (!response.ok) {
    if (response.status === 404) throw new Error('City not found')
    throw new Error(`Forecast request failed: ${response.status}`)
  }

  return response.json()
}