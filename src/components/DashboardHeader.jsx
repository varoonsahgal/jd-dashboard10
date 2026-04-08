import './DashboardHeader.css';

export default function DashboardHeader({ lastUpdated }) {
  const formatted = lastUpdated
    ? new Date(lastUpdated).toLocaleString()
    : '—';

  return (
    <header className="dashboard-header">
      <h1 className="dashboard-title">Equipment Telemetry</h1>
      <span className="dashboard-timestamp">Last updated: {formatted}</span>
    </header>
  );
}
