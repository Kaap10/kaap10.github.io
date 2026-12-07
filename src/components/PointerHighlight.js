import React, { useEffect, useRef, useState } from 'react';

export default function PointerHighlight({ children, className = '' }) {
  const ref = useRef(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setActive(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <span
      ref={ref}
      className={className}
      style={{
        position: 'relative',
        display: 'inline-block',
        padding: '0.08em 0.35em',
        marginLeft: '0.15em',
      }}
    >
      <span style={{ position: 'relative', zIndex: 1, color: '#38BDF8' }}>{children}</span>

      {/* Animated bounding box */}
      <span
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          border: '1px solid rgba(56, 189, 248, 0.75)',
          borderRadius: '4px',
          background: 'rgba(56, 189, 248, 0.08)',
          pointerEvents: 'none',
          transformOrigin: 'top left',
          transform: active ? 'scale(1)' : 'scale(0.85)',
          opacity: active ? 1 : 0,
          transition: 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.45s ease',
        }}
      />

      {/* Animated pointer cursor */}
      <svg
        aria-hidden="true"
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        style={{
          position: 'absolute',
          right: '-11px',
          bottom: '-11px',
          pointerEvents: 'none',
          zIndex: 2,
          transform: active ? 'translate(0, 0)' : 'translate(-18px, -14px)',
          opacity: active ? 1 : 0,
          transition: 'transform 0.65s cubic-bezier(0.22, 1, 0.36, 1) 0.1s, opacity 0.4s ease 0.1s',
        }}
      >
        <path
          d="M2.5 1.5L13.5 7.5L8.2 9.1L6.2 14L2.5 1.5Z"
          fill="#38BDF8"
          stroke="#000000"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}
