import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Map from './component/map/map.tsx'
//import App from './App.tsx'
//import WeatherData from './component/weatherResult/WeatherResultCard.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Map />
  </StrictMode>,
)
