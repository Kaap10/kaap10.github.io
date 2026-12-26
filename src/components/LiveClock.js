import React, { useEffect, useState } from 'react';

function formatTimes() {
  const now = new Date();
  const ist = now.toLocaleTimeString('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
  const utc = now.toLocaleTimeString('en-GB', {
    timeZone: 'UTC',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
  return { ist, utc };
}

export default function LiveClock() {
  const [times, setTimes] = useState(null);

  useEffect(() => {
    setTimes(formatTimes());
    const id = setInterval(() => setTimes(formatTimes()), 1000);
    return () => clearInterval(id);
  }, []);

  if (!times) return null;

  return (
    <span
      style={{
        fontFamily: "var(--ifm-font-family-monospace, 'JetBrains Mono', monospace)",
        fontSize: '0.82rem',
        color: '#94A3B8',
        letterSpacing: '0.02em',
      }}
    >
      <span style={{ color: '#E2E8F0', fontWeight: 600 }}>IST</span> {times.ist}
      <span style={{ margin: '0 0.5rem', color: '#475569' }}>·</span>
      <span style={{ color: '#E2E8F0', fontWeight: 600 }}>UTC</span> {times.utc}
    </span>
  );
}
