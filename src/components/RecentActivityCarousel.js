import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';

export const HIGHLIGHTS = [
  {
    title: 'GitHub Maintainers Community',
    subtitle: 'Dec 20, 2026 — Invited by @ashleywolf to collaborate on community/maintainers',
    url: 'https://github.com/community/maintainers',
    image: '/img/highlight-community-maintainers.png',
  },
  {
    title: 'Apache Magpie Committer Invitation',
    subtitle: 'Nov 9, 2026 — Invited to become an Apache Magpie Committer',
    url: 'https://github.com/apache/magpie',
    image: '/img/highlight-magpie-committer.png',
  },
  {
    title: 'sqlite-graph-memory Maintainer',
    subtitle: 'Sep 28, 2026 — Invited as Maintainer for tonydzi/sqlite-graph-memory',
    url: 'https://github.com/tonydzi/sqlite-graph-memory',
    image: '/img/highlight-sqlite-graph.png',
  },
  {
    title: 'DynaVec Maintainer',
    subtitle: 'Sep 20, 2026 — Invited as Maintainer for codeforstartups/dynavec',
    url: 'https://github.com/codeforstartups/dynavec',
    image: '/img/highlight-dynavec.png',
  },
];

export const TECHNICAL_BLOGS = [
  {
    title: 'Introduction to Building AI Applications with Foundation Models',
    subtitle: 'Wrote blog on — Introduction to Building AI Applications with Foundation Models',
    url: 'https://kap10.hashnode.dev/',
    image: '/img/blog-ai-foundation-models.jpg',
  },
  {
    title: 'Standardizing Claude Code Mods in Apache Magpie',
    subtitle: 'Wrote blog on — Standardizing Claude Code Mods in Apache Magpie',
    url: 'https://kap10.hashnode.dev/',
    image: '/img/blog-standardizing-claude-mods.jpg',
  },
  {
    title: 'How We Integrated Claude Code Mods at Apache Magpie',
    subtitle: 'Wrote blog on — How We Integrated Claude Code Mods at Apache Magpie',
    url: 'https://kap10.hashnode.dev/claude-code-mods-apache-magpie',
    image: '/img/claude-code-mods.jpg',
  },
  {
    title: '0 to Committer @ Apache Magpie',
    subtitle: 'Wrote blog on — 0 to Committer @ Apache Magpie',
    url: 'https://kap10.hashnode.dev/0-to-committer-apache-magpie',
    image: '/img/zero-to-committer-magpie.jpg',
  },
  {
    title: 'How I Built Universal AI Agent Harnesses for Apache Magpie',
    subtitle: 'Wrote blog on — How I Built Universal AI Agent Harnesses for Apache Magpie',
    url: 'https://kap10.hashnode.dev/ai-agent-harnesses-for-apache-magpie',
    image: '/img/blog-ai-agent-harnesses.jpg',
  },
  {
    title: 'Refactoring GCG Adversarial Attacks in Microsoft PyRIT',
    subtitle: 'Wrote blog on — Refactoring GCG Adversarial Attacks in Microsoft PyRIT',
    url: 'https://kap10.hashnode.dev/refactoring-gcg-adversarial-attacks-in-microsoft-pyrit',
    image: '/img/blog-gcg-pyrit.jpg',
  },
];

export default function RecentActivityCarousel({ title = 'Highlights', items = HIGHLIGHTS, autoPlayMs = 4500 }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || items.length <= 1) return undefined;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length);
    }, autoPlayMs);
    return () => clearInterval(timer);
  }, [paused, autoPlayMs, items.length]);

  const prev = () => setIndex((i) => (i - 1 + items.length) % items.length);
  const next = () => setIndex((i) => (i + 1) % items.length);
  const item = items[index] || items[0];

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      style={{ width: '100%' }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '0.85rem',
        }}
      >
        <h3
          style={{
            fontSize: '0.9rem',
            fontWeight: 600,
            color: '#f5f5f7',
            margin: 0,
            letterSpacing: '-0.01em',
          }}
        >
          {title}
        </h3>

        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
          <span
            style={{
              fontSize: '0.78rem',
              color: '#a1a1aa',
              fontFamily: "var(--ifm-font-family-monospace, 'JetBrains Mono', monospace)",
              marginRight: '0.25rem',
            }}
          >
            {index + 1} / {items.length}
          </span>
          <button
            type="button"
            onClick={prev}
            aria-label="Previous activity"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '28px',
              height: '28px',
              borderRadius: '9999px',
              background: '#0a0a0e',
              border: '1px solid rgba(255, 255, 255, 0.14)',
              color: '#e4e4e7',
              cursor: 'pointer',
            }}
          >
            <ArrowLeft size={14} />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next activity"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '28px',
              height: '28px',
              borderRadius: '9999px',
              background: '#0a0a0e',
              border: '1px solid rgba(255, 255, 255, 0.14)',
              color: '#e4e4e7',
              cursor: 'pointer',
            }}
          >
            <ArrowRight size={14} />
          </button>
        </div>
      </div>

      <a
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: 'block',
          textDecoration: 'none',
          maxWidth: '640px',
          margin: '0 auto',
        }}
      >
        <div
          style={{
            position: 'relative',
            aspectRatio: '16 / 9',
            overflow: 'hidden',
            borderRadius: '16px',
            background: '#0a0a0e',
            border: '1px solid rgba(255, 255, 255, 0.14)',
          }}
        >
          <img
            key={item.image}
            src={item.image}
            alt={item.title}
            loading="lazy"
            decoding="async"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              display: 'block',
              animation: 'vgFadeSlide 0.35s ease',
            }}
          />
        </div>

        <div style={{ marginTop: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <img
            src="/img/avatar.jpg"
            alt="Vardhman Gupta"
            width={36}
            height={36}
            loading="lazy"
            decoding="async"
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '9999px',
              objectFit: 'cover',
              flexShrink: 0,
            }}
          />
          <div style={{ display: 'flex', minWidth: 0, flexDirection: 'column', alignItems: 'flex-start', gap: '0.15rem' }}>
            <span style={{ color: '#f5f5f7', fontSize: '0.9rem', fontWeight: 600 }}>
              Vardhman Gupta
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', color: '#a1a1aa', fontSize: '0.875rem', flexWrap: 'wrap' }}>
              <span>{item.subtitle}</span>
              <ArrowUpRight size={14} style={{ color: '#38bdf8', flexShrink: 0 }} />
            </span>
          </div>
        </div>
      </a>

      <style>{`
        @keyframes vgFadeSlide {
          from { opacity: 0.4; transform: scale(0.99); }
          to { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
}
