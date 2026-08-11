import Navbar from './component/navbar/home';
import Map from './component/map/map';
import WeatherResultCard from './component/weatherResult/WeatherResultCard';
import './App.css';

function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="app-main">
        <div className="app-content">
          <Map />
          <WeatherResultCard />
        </div>
      </main>
    </div>
  );
}

export default App;