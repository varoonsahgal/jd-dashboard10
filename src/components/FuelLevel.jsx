import './FuelLevel.css';

export default function FuelLevel({ levelPercent, thresholdPercent }) {
  const hasValue = levelPercent != null;
  const isWarning = hasValue && levelPercent <= thresholdPercent;
  const statusClass = hasValue ? (isWarning ? 'status-warning' : 'status-normal') : '';
  const statusLabel = hasValue ? (isWarning ? 'Low' : 'Normal') : '—';

  return (
    <div className={`widget fuel-level ${statusClass}`}>
      <h2 className="widget-title">Fuel Level</h2>
      <div className="fuel-level-value">
        {hasValue ? `${levelPercent}%` : '—'}
      </div>
      <div className="fuel-bar">
        <div
          className="fuel-fill"
          style={{ width: `${hasValue ? levelPercent : 0}%` }}
        />
      </div>
      <div className="fuel-level-status">
        {hasValue && <span className="status-dot" />}
        <span className="status-label">{statusLabel}</span>
      </div>
      <p className="fuel-level-threshold">Warning below {thresholdPercent}%</p>
    </div>
  );
}
