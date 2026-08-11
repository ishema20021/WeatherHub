import { useState, useEffect } from 'react'
import './home.css'
import Map from '../map/map'
import WeatherResultCard, { type WeatherData } from '../weatherResult/WeatherResultCard'
import {
  searchLocations,
  getWeatherForecast,
  getWeatherCondition,
  type GeocodingResult,
} from '../../services/weatherApi'

const tabs = ['Today', 'Hourly', '10 Day', 'Monthly']

const defaultLocation: GeocodingResult = {
  id: 0,
  name: 'Kigali',
  country: 'Rwanda',
  latitude: -1.9441,
  longitude: 30.0619,
}

function Home() {
  const [activeTab, setActiveTab] = useState('Today')
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState<GeocodingResult[]>([])
  const [activeLocation, setActiveLocation] = useState<GeocodingResult>(defaultLocation)
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null)
  
  const [isSearching, setIsSearching] = useState(false)
  const [isFetchingWeather, setIsFetchingWeather] = useState(false)
  const [searchError, setSearchError] = useState<string | null>(null)
  const [weatherError, setWeatherError] = useState<string | null>(null)

  // Debounced search for locations
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([])
      setSearchError(null)
      return
    }

    setIsSearching(true)
    setSearchError(null)

    const timer = setTimeout(async () => {
      try {
        const results = await searchLocations(searchQuery)
        setSearchResults(results)
        if (results.length === 0) {
          setSearchError('No locations found.')
        }
      } catch (err) {
        setSearchError('Failed to search locations.')
      } finally {
        setIsSearching(false)
      }
    }, 500)

    return () => clearTimeout(timer)
  }, [searchQuery])

  // Fetch weather forecast whenever the selected location changes
  useEffect(() => {
    const fetchWeather = async () => {
      setIsFetchingWeather(true)
      setWeatherError(null)
      try {
        const data = await getWeatherForecast(activeLocation.latitude, activeLocation.longitude)
        const condition = getWeatherCondition(data.current.weather_code, data.current.is_day === 1)
        
        const highTemp = data.daily?.temperature_2m_max?.[0] ?? data.current.temperature_2m
        const lowTemp = data.daily?.temperature_2m_min?.[0] ?? data.current.temperature_2m
        const now = new Date()
        const formattedTime = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

        setWeatherData({
          city: activeLocation.name,
          country: activeLocation.country || '',
          temperature: data.current.temperature_2m,
          conditionText: condition.text,
          conditionIcon: condition.icon,
          feelsLike: data.current.apparent_temperature,
          humidity: data.current.relative_humidity_2m,
          windSpeed: data.current.wind_speed_10m,
          high: highTemp,
          low: lowTemp,
          timeString: formattedTime,
        })
      } catch (err) {
        setWeatherError('Failed to load weather data.')
      } finally {
        setIsFetchingWeather(false)
      }
    }

    fetchWeather()
  }, [activeLocation])

  return (
    <main className="weather-app">
      <div className="weather-panel">
        <header className="weather-header">
          <div className="location-select">
            <button className="location-button"> {activeLocation.name}</button>
          </div>
          <nav className="weather-tabs">
            {tabs.map((tab) => (
              <button
                key={tab}
                className={`tab-button ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </nav>
        </header>

        <section className="search-card" style={{ position: 'relative' }}>
          <div className="search-input-wrapper">
            <span className="search-icon"></span>
            <input
              className="search-input"
              type="text"
              placeholder="Search for a location"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {isSearching && (
            <div style={{ padding: '8px 12px', fontSize: '14px', color: '#627d98' }}>
              Searching...
            </div>
          )}

          {searchError && (
            <div style={{ padding: '8px 12px', fontSize: '14px', color: '#d32f2f' }}>
              {searchError}
            </div>
          )}

          {searchResults.length > 0 && (
            <ul
              style={{
                position: 'absolute',
                top: '100%',
                left: 0,
                right: 0,
                zIndex: 10,
                background: '#ffffff',
                border: '1px solid #d9e2ec',
                borderRadius: '16px',
                padding: '8px 0',
                margin: '4px 0 0 0',
                listStyle: 'none',
                boxShadow: '0 8px 24px rgba(16, 42, 67, 0.1)',
                maxHeight: '200px',
                overflowY: 'auto',
              }}
            >
              {searchResults.map((loc) => (
                <li
                  key={loc.id}
                  onClick={() => {
                    setActiveLocation(loc)
                    setSearchQuery('')
                    setSearchResults([])
                  }}
                  style={{
                    padding: '10px 16px',
                    cursor: 'pointer',
                    fontSize: '14px',
                    borderBottom: '1px solid #f1f7ff',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = '#f1f7ff')}
                  onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                >
                  <strong>{loc.name}</strong>, {loc.country || ''} {loc.admin1 ? `(${loc.admin1})` : ''}
                </li>
              ))}
            </ul>
          )}
        </section>

        {isFetchingWeather && (
          <div style={{ textAlign: 'center', padding: '24px 0', color: '#2f80ed', fontWeight: 600 }}>
            Fetching weather...
          </div>
        )}

        {weatherError && (
          <div style={{ textAlign: 'center', padding: '24px 0', color: '#d32f2f', fontWeight: 600 }}>
            {weatherError}
          </div>
        )}

        {!isFetchingWeather && !weatherError && weatherData && (
          <>
            {activeTab === 'Today' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginTop: '20px' }}>
                <WeatherResultCard data={weatherData} />
                <Map lat={activeLocation.latitude} lng={activeLocation.longitude} />
              </div>
            )}
            
            {activeTab !== 'Today' && (
              <div style={{ padding: '24px 0', textAlign: 'center', color: '#627d98' }}>
                {activeTab} view is not implemented yet.
              </div>
            )}
          </>
        )}

        <section className="places-card" style={{ marginTop: '20px' }}>
          <div className="places-header">
            <span className="places-title">My Places</span>
          </div>

          <article className="place-item">
            <div className="place-info">
              <div className="place-icon">{weatherData?.conditionIcon || '☀️'}</div>
              <div>
                <h2 className="place-name">{activeLocation.name}</h2>
                <p className="place-subtitle">{weatherData?.conditionText || 'Improve location precision'}</p>
              </div>
            </div>
            <div className="place-temp">
              {weatherData ? `${Math.round(weatherData.temperature)}°C` : '--'}
            </div>
          </article>
        </section>
      </div>
    </main>
  )
}

export default Home