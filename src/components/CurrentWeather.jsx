import { WiHumidity, WiStrongWind } from 'react-icons/wi'
import { FiThermometer } from 'react-icons/fi'

function CurrentWeather({ data }) {
  if (!data) return null

  const iconCode = data.weather[0].icon
  const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`

  return (
    <div className="current-weather">
      <div className="location">
        <h2>{data.name}, {data.sys.country}</h2>
      </div>

      <div className="main-info">
        <img src={iconUrl} alt={data.weather[0].description} className="weather-icon" />
        <div className="temp-block">
          <p className="temp">{Math.round(data.main.temp)}°C</p>
          <p className="desc">{data.weather[0].description}</p>
        </div>
      </div>

      <div className="details">
        <div className="detail">
          <FiThermometer size={22} />
          <span>Feels like {Math.round(data.main.feels_like)}°C</span>
        </div>
        <div className="detail">
          <WiHumidity size={26} />
          <span>Humidity {data.main.humidity}%</span>
        </div>
        <div className="detail">
          <WiStrongWind size={24} />
          <span>Wind {Math.round(data.wind.speed)} m/s</span>
        </div>
      </div>
    </div>
  )
}

export default CurrentWeather