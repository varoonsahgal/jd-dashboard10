import './App.css';
import { telemetryData } from './data/mockTelemetry';
import DashboardHeader from './components/DashboardHeader';
import EngineTemp from './components/EngineTemp';
import FuelLevel from './components/FuelLevel';
import GpsLocation from './components/GpsLocation';
import AlertsPanel from './components/AlertsPanel';

export default function App() {
  const { lastUpdated, engine, fuel, gps, alerts } = telemetryData;

  return (
    <div className="dashboard">
      <DashboardHeader lastUpdated={lastUpdated} />
      <main className="dashboard-grid">
        <EngineTemp
          temperatureF={engine.temperatureF}
          thresholdF={engine.thresholdF}
        />
        <FuelLevel
          levelPercent={fuel.levelPercent}
          thresholdPercent={fuel.thresholdPercent}
        />
        <GpsLocation
          lat={gps.lat}
          long={gps.long}
          lastUpdated={gps.lastUpdated}
        />
        <AlertsPanel alerts={alerts} />
      </main>
    </div>
  );
}

