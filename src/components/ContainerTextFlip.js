import React from 'react';

export default function ContainerTextFlip({ text, className = '', style = {} }) {
  return (
    <span
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        padding: '0.22rem 0.7rem',
        borderRadius: '10px',
        fontSize: '0.95rem',
        fontWeight: 700,
        letterSpacing: '-0.02em',
        color: '#FFFFFF',
        background: 'linear-gradient(to bottom, #18181b, #09090b)',
        border: '1px solid rgba(255, 255, 255, 0.14)',
        boxShadow: 'inset 0 -1px 0 rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.08), 0 4px 12px rgba(0, 0, 0, 0.35)',
        lineHeight: 1.2,
        ...style,
      }}
    >
      {text}
    </span>
  );
}
