import './WeatherResultCard.css';
import { getWeatherBackground } from '../../services/weatherBackground';

export interface WeatherData {
    city: string;
    country: string;
    temperature: number;
    conditionText: string;
    conditionIcon: string;
    feelsLike: number;
    humidity: number;
    windSpeed: number;
    high: number;
    low: number;
    timeString: string;
    isDay?: boolean;
    weatherCode?: number;
}

const sampleData: WeatherData = {
    city: 'Kigali',
    country: 'Rwanda',
    temperature: 25,
    conditionText: 'Clear sky',
    conditionIcon: '☀️',
    feelsLike: 26,
    humidity: 60,
    windSpeed: 12,
    high: 27,
    low: 18,
    timeString: '12:00 PM',
    isDay: true,
    weatherCode: 0,
};

function WeatherResultCard({ data = sampleData }: { data?: WeatherData }) {
    const bgUrl = getWeatherBackground(data.weatherCode ?? 0, data.isDay ?? true);
    const cardStyle = {
        backgroundImage: `linear-gradient(rgba(12, 42, 74, 0.55), rgba(12, 42, 74, 0.75)), url(${bgUrl})`,
    };

    return (
        <div className="weather-result-card" style={cardStyle}>
            <h2 className="city-name">{data.city}, {data.country}</h2>
            <p className="time-label">As of {data.timeString}</p>

            <div className="main-row">
                <p className="temperature">{Math.round(data.temperature)}°C</p>

                <div className="right-column">
                    <div className="condition">
                        <span className="condition-icon" role="img" aria-label={data.conditionText}>
                            {data.conditionIcon}
                        </span>
                        <span className="condition-label">{data.conditionText}</span>
                    </div>
                </div>
            </div>

            <div className="details-row">
                <span>High <strong>{Math.round(data.high)}°</strong></span>
                <span className="divider">|</span>
                <span>Low <strong>{Math.round(data.low)}°</strong></span>
                <span className="divider">|</span>
                <span>Feels Like <strong>{Math.round(data.feelsLike)}°</strong></span>
                <span className="divider">|</span>
                <span>Wind <strong>{data.windSpeed} km/h</strong></span>
                <span className="divider">|</span>
                <span className="humidity-label">Humidity</span>
                <span className="humidity-value">{data.humidity}%</span>
            </div>
        </div>
    );
}

export default WeatherResultCard;