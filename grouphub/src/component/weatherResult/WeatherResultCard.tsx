import './WeatherResultCard.css';

interface WeatherData {
    city: string;
    temperature: number;
    humidity: number;
}
const sampleData: WeatherData = {
    city: 'Kigali, Rwanda',
    temperature: 25,
    humidity: 60,
};
function WeatherResultCard({data = sampleData }: {data?: WeatherData}) {
    return (
        <div className="weather-result-card">
            <p className="city-name">{data.city}</p>
            <div className="main-row">
                <p className="temperature">{data.temperature}°C</p>
                <div className="humidity">
                    <span className="humidity-label">Humidity:</span>
                    <span className="humidity-value">{data.humidity}%</span>
                </div>
            </div>
        </div>
    );
}
export default WeatherResultCard;