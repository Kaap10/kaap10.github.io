import React, { useEffect, useState } from 'react';

export default function LayoutTextFlip({
  text = 'I Build ',
  words = ['AI agents', 'Developer tools', 'work on LLM security', 'actively contribute to OSS'],
  duration = 2800,
}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, duration);
    return () => clearInterval(interval);
  }, [words.length, duration]);

  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: '0.5rem',
        margin: '0 0 0.85rem 0',
        fontSize: '1.05rem',
        lineHeight: 1.5,
        color: '#A1A1AA',
        fontWeight: 500,
      }}
    >
      <span style={{ color: '#E4E4E7', fontWeight: 600 }}>{text}</span>
      <span
        style={{
          position: 'relative',
          display: 'inline-flex',
          alignItems: 'center',
          overflow: 'hidden',
          padding: '0.2rem 0.65rem',
          borderRadius: '8px',
          background: '#0A0A0E',
          border: '1px solid rgba(255, 255, 255, 0.14)',
          color: '#FFFFFF',
          fontWeight: 600,
          boxShadow: '0 2px 10px rgba(0, 0, 0, 0.35)',
        }}
      >
        <span
          key={index}
          style={{
            display: 'inline-block',
            animation: 'vgTextFlipIn 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          {words[index]}
        </span>
      </span>
      <style>{`
        @keyframes vgTextFlipIn {
          0% {
            opacity: 0;
            transform: translateY(-10px);
            filter: blur(4px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
            filter: blur(0);
          }
        }
      `}</style>
    </div>
  );
}
