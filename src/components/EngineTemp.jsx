import './EngineTemp.css';

export default function EngineTemp({ temperatureF, thresholdF }) {
  const hasValue = temperatureF != null;
  const isWarning = hasValue && temperatureF >= thresholdF;
  const statusClass = hasValue ? (isWarning ? 'status-warning' : 'status-normal') : '';
  const statusLabel = hasValue ? (isWarning ? 'Warning' : 'Normal') : '—';

  return (
    <div className={`widget engine-temp ${statusClass}`}>
      <h2 className="widget-title">Engine Temperature</h2>
      <div className="engine-temp-value">
        {hasValue ? `${temperatureF}°F` : '—'}
      </div>
      <div className="engine-temp-status">
        {hasValue && <span className="status-dot" />}
        <span className="status-label">{statusLabel}</span>
      </div>
      <p className="engine-temp-threshold">Warning above {thresholdF}°F</p>
    </div>
  );
}
