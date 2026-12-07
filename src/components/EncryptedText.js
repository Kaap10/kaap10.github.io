import React, { useEffect, useState } from 'react';

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}|;:,.<>?';

function randomChar() {
  return CHARS[Math.floor(Math.random() * CHARS.length)];
}

export default function EncryptedText({
  text,
  revealDelayMs = 50,
  encryptedColor = '#737373',
  revealedColor = '#FFFFFF',
  className = '',
  style = {},
}) {
  const [revealedCount, setRevealedCount] = useState(0);
  const [scrambled, setScrambled] = useState(() =>
    text.split('').map((ch) => (ch === ' ' ? ' ' : randomChar()))
  );

  useEffect(() => {
    setRevealedCount(0);
    let current = 0;

    const revealInterval = setInterval(() => {
      current += 1;
      setRevealedCount(current);
      if (current >= text.length) {
        clearInterval(revealInterval);
      }
    }, revealDelayMs);

    const scrambleInterval = setInterval(() => {
      setScrambled(
        text.split('').map((ch, idx) => {
          if (idx < current || ch === ' ') return ch;
          return randomChar();
        })
      );
    }, 40);

    return () => {
      clearInterval(revealInterval);
      clearInterval(scrambleInterval);
    };
  }, [text, revealDelayMs]);

  return (
    <span className={className} style={{ fontFamily: "var(--ifm-font-family-monospace, 'JetBrains Mono', monospace)", ...style }}>
      {text.split('').map((ch, idx) => {
        const isRevealed = idx < revealedCount || ch === ' ';
        return (
          <span
            key={idx}
            style={{
              color: isRevealed ? revealedColor : encryptedColor,
              transition: 'color 0.15s ease',
            }}
          >
            {isRevealed ? ch : scrambled[idx] || ch}
          </span>
        );
      })}
    </span>
  );
}
