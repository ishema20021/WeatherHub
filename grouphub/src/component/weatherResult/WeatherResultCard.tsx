import './WeatherResultCard.css';

interface WeatherData {
    city: string;
    temperature: number;
    humidity: number;
    high: number;
    low: number;
    condition: string;
}
const sampleData: WeatherData = {
    city: 'Kigali, Rwanda',
    temperature: 25,
    humidity: 60,
    high: 27,
    low: 18,
    condition: 'Fair',
};
function WeatherResultCard({ data = sampleData }: { data?: WeatherData }) {
    const now = new Date();
    const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    return (
        <div className="weather-result-card">
            <p className="city-name">{data.city}</p>
            <p className="time-label">As of {timeString}</p>

            <div className="main-row">
                <p className="temperature">{data.temperature}°C</p>
                <div className="condition">
                    <span className="condition-icon">☀️</span>
                    <span className="condition-label">{data.condition}</span>
                </div>
            </div>

            <div className="details-row">
                <span>High <strong>{data.high}°</strong></span>
                <span className="divider">|</span>
                <span>Low <strong>{data.low}°</strong></span>
                <span className="divider">|</span>
                <span className="humidity-label">Humidity</span>
                <span className="humidity-value">{data.humidity}%</span>
            </div>
        </div>
    );
}
export default WeatherResultCard;