import { useState } from 'react'
import './home.css'

const tabs = ['Today', 'Hourly', '10 Day', 'Monthly']

function Home() {
  const [activeTab, setActiveTab] = useState('Today')

  return (
    <main className="weather-app">
      <div className="weather-panel">
        <header className="weather-header">
          <div className="location-select">
            <button className="location-button">Kigali</button>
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

        <section className="search-card">
          <div className="search-input-wrapper">
            <span className="search-icon">🔍</span>
            <input
              className="search-input"
              type="text"
              placeholder="Search for a location"
            />
          </div>
        </section>

        <section className="places-card">
          <div className="places-header">
            <span className="places-title">My Places</span>
          </div>

          <article className="place-item">
            <div className="place-info">
              <div className="place-icon">☀️</div>
              <div>
                <h2 className="place-name">Kigali</h2>
                <p className="place-subtitle">Improve location precision</p>
              </div>
            </div>
            <div className="place-temp">77°</div>
          </article>
        </section>
      </div>
    </main>
  )
}

export default Home