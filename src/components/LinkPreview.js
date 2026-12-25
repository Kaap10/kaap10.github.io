import React, { useEffect, useState } from 'react';

export default function LinkPreview({ url, children, className = '', style = {} }) {
  const [open, setOpen] = useState(false);

  const previewSrc = `https://api.microlink.io/?url=${encodeURIComponent(
    url
  )}&screenshot=true&meta=false&embed=screenshot.url`;

  useEffect(() => {
    const img = new Image();
    img.src = previewSrc;
  }, [previewSrc]);

  return (
    <span
      style={{ position: 'relative', display: 'inline-block' }}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        style={style}
      >
        {children}
      </a>

      {open && (
        <span
          role="tooltip"
          style={{
            position: 'absolute',
            bottom: 'calc(100% + 12px)',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 1000,
            width: '220px',
            padding: '4px',
            borderRadius: '12px',
            background: '#0a0a0e',
            border: '1px solid rgba(255, 255, 255, 0.16)',
            boxShadow: '0 14px 36px rgba(0, 0, 0, 0.65)',
            pointerEvents: 'none',
            animation: 'vgLinkPreviewIn 0.18s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <img
            src={previewSrc}
            alt={`Preview of ${url}`}
            width={212}
            height={128}
            loading="lazy"
            style={{
              width: '100%',
              height: '128px',
              objectFit: 'cover',
              borderRadius: '8px',
              display: 'block',
              background: '#111116',
            }}
          />
          <span
            style={{
              display: 'block',
              padding: '4px 6px 2px',
              fontSize: '11px',
              color: '#94A3B8',
              fontFamily: "var(--ifm-font-family-monospace, 'JetBrains Mono', monospace)",
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {url.replace(/^https?:\/\//, '')}
          </span>
        </span>
      )}

      <style>{`
        @keyframes vgLinkPreviewIn {
          from { opacity: 0; transform: translate(-50%, 6px) scale(0.96); }
          to { opacity: 1; transform: translate(-50%, 0) scale(1); }
        }
      `}</style>
    </span>
  );
}
