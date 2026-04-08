import './AlertsPanel.css';

export default function AlertsPanel({ alerts }) {
  const items = alerts ?? [];

  return (
    <div className="widget alerts-panel">
      <h2 className="widget-title">
        Alerts {items.length > 0 && <span className="alert-count">({items.length})</span>}
      </h2>
      {items.length === 0 ? (
        <p className="empty-state">No active alerts</p>
      ) : (
        <ul className="alert-list">
          {items.map((alert) => (
            <li key={alert.id} className={`alert-item alert-${alert.severity}`}>
              <span className={`severity-badge badge-${alert.severity}`}>
                {alert.severity.toUpperCase()}
              </span>
              <span className="alert-message">{alert.message}</span>
              <span className="alert-time">
                {new Date(alert.timestamp).toLocaleTimeString()}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
