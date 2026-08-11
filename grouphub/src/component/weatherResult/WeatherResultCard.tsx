import './WeatherResultCard.css';

export interface WeatherData {
    city: string;
    country: string;
    temperature: number;
    conditionText: string;
    conditionIcon: string;
    feelsLike: number;
    humidity: number;
    windSpeed: number;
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
};

function WeatherResultCard({ data = sampleData }: { data?: WeatherData }) {
    return (
        <div className="weather-result-card">
            <p className="city-name" style={{ marginBottom: '4px' }}>{data.city}</p>
            <p style={{ margin: '0 0 16px 0', fontSize: '14px', color: '#9c9a92' }}>{data.country}</p>
            
            <div className="main-row">
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <p className="temperature">{Math.round(data.temperature)}°C</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '4px' }}>
                        <span style={{ fontSize: '20px' }}>{data.conditionIcon}</span>
                        <span style={{ fontSize: '14px', color: '#6db3f2', fontWeight: 500 }}>{data.conditionText}</span>
                    </div>
                </div>
                
                <div className="humidity">
                    <span className="humidity-label">Humidity:</span>
                    <span className="humidity-value">{data.humidity}%</span>
                </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '12px', marginTop: '16px' }}>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span className="humidity-label" style={{ marginBottom: '2px' }}>Feels Like</span>
                    <span style={{ fontSize: '16px', fontWeight: 500, color: '#6db3f2' }}>{Math.round(data.feelsLike)}°C</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                    <span className="humidity-label" style={{ marginBottom: '2px' }}>Wind Speed</span>
                    <span style={{ fontSize: '16px', fontWeight: 500, color: '#6db3f2' }}>{data.windSpeed} km/h</span>
                </div>
            </div>
        </div>
    );
}

export default WeatherResultCard;