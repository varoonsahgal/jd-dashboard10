export const telemetryData = {
  lastUpdated: '2026-04-08T14:32:00Z',
  engine: {
    temperatureF: 205,
    thresholdF: 220,
  },
  fuel: {
    levelPercent: 72,
    thresholdPercent: 15,
  },
  gps: {
    lat: 41.6611,
    long: -91.5302,
    lastUpdated: '2026-04-08T14:30:45Z',
  },
  alerts: [
    {
      id: 1,
      severity: 'info',
      message: 'Scheduled maintenance due in 48 hours',
      timestamp: '2026-04-08T14:00:00Z',
    },
    {
      id: 2,
      severity: 'warn',
      message: 'Hydraulic pressure slightly above normal range',
      timestamp: '2026-04-08T13:45:00Z',
    },
    {
      id: 3,
      severity: 'critical',
      message: 'Left track tension sensor offline',
      timestamp: '2026-04-08T14:28:00Z',
    },
  ],
};
