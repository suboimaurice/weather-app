function Forecast({ data }) {
  if (!data || !data.list) return null

  // Group 3-hour data into days and pick one entry per day (around midday)
  const daily = []
  const seenDays = new Set()

  for (const item of data.list) {
    const date = new Date(item.dt * 1000)
    const dayKey = date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })

    // Pick entries around 12:00–15:00 to represent a daily value
    const hour = date.getHours()
    if (!seenDays.has(dayKey) && hour >= 11 && hour <= 14) {
      seenDays.add(dayKey)
      daily.push({
        day: dayKey,
        temp: Math.round(item.main.temp),
        icon: item.weather[0].icon,
        description: item.weather[0].description,
      })
    }

    // Fallback: take the first entry of a new day, if not got one yet
    if (!seenDays.has(dayKey) && daily.length < 5) {
      seenDays.add(dayKey)
      daily.push({
        day: dayKey,
        temp: Math.round(item.main.temp),
        icon: item.weather[0].icon,
        description: item.weather[0].description,
      })
    }

    if (daily.length >= 5) break
  }

  return (
    <div className="forecast">
      <h3>5-Day Forecast</h3>
      <div className="forecast-list">
        {daily.map((day) => (
          <div className="forecast-item" key={day.day}>
            <p className="forecast-day">{day.day}</p>
            <img
              src={`https://openweathermap.org/img/wn/${day.icon}.png`}
              alt={day.description}
              className="forecast-icon"
            />
            <p className="forecast-temp">{day.temp}°</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Forecast