const RADIUS = 36;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const PROGRESS = 0.62;

const APPS: readonly { name: string; time: string; color: string }[] = [
  { name: 'Messages', time: '48m', color: '#FFC24B' },
  { name: 'YouTube', time: '1h 12m', color: '#FF8FA3' },
  { name: 'Browser', time: '36m', color: '#6EE7C9' },
];

export function PhoneMockup() {
  return (
    <div className="phone-wrap">
      <div className="phone" aria-hidden="true">
        <div className="phone-screen">
          <div className="phone-notch" />
          <p className="phone-time">TUE, DEC 30</p>
          <p className="phone-title">Good morning</p>
          <p className="phone-sub">Today is looking calm.</p>
          <div className="phone-ring-row">
            <svg width="92" height="92" viewBox="0 0 92 92">
              <circle cx="46" cy="46" r={RADIUS} fill="none" stroke="#263252" strokeWidth="9" />
              <circle
                cx="46"
                cy="46"
                r={RADIUS}
                fill="none"
                stroke="#FFC24B"
                strokeWidth="9"
                strokeLinecap="round"
                strokeDasharray={CIRCUMFERENCE}
                strokeDashoffset={CIRCUMFERENCE * (1 - PROGRESS)}
                transform="rotate(-90 46 46)"
              />
            </svg>
            <div>
              <p className="phone-ring-value">3h 06m</p>
              <p className="phone-ring-label">of 5h goal · 12 pickups</p>
            </div>
          </div>
          <div className="phone-stats">
            <div className="phone-stat">
              <span className="phone-stat-value">9 days</span>
              <span className="phone-stat-label">Streak</span>
            </div>
            <div className="phone-stat">
              <span className="phone-stat-value">42 min</span>
              <span className="phone-stat-label">Saved today</span>
            </div>
            <div className="phone-stat">
              <span className="phone-stat-value">Calm</span>
              <span className="phone-stat-label">Mood</span>
            </div>
          </div>
          {APPS.map((app) => (
            <div className="phone-app-row" key={app.name}>
              <span className="phone-app-dot" style={{ background: app.color }} />
              {app.name}
              <span className="phone-app-time">{app.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
