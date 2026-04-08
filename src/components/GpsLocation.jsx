import './GpsLocation.css';

export default function GpsLocation({ lat, long, lastUpdated }) {
  const hasLocation = lat != null && long != null;
  const formattedTime = lastUpdated
    ? new Date(lastUpdated).toLocaleString()
    : 'Unknown';

  return (
    <div className="widget gps-location">
      <h2 className="widget-title">GPS Location</h2>
      {hasLocation ? (
        <div className="coords">
          <div className="coord-row">
            <span className="coord-label">LAT</span>
            <span className="coord-value">{lat.toFixed(4)}</span>
          </div>
          <div className="coord-row">
            <span className="coord-label">LONG</span>
            <span className="coord-value">{long.toFixed(4)}</span>
          </div>
        </div>
      ) : (
        <div className="coords-unavailable">Location unavailable</div>
      )}
      <p className="last-fix">Last fix: {hasLocation ? formattedTime : '—'}</p>
    </div>
  );
}
