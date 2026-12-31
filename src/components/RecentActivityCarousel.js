import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import MagneticButton from './MagneticButton';
import ContainerTextFlip from './ContainerTextFlip';

export const HIGHLIGHTS = [
  {
    title: 'GitHub Maintainers Community',
    subtitle: 'Dec 20, 2026 — Invited by @ashleywolf to collaborate on community/maintainers',
    url: 'https://github.com/community/maintainers',
    image: '/img/highlight-community-maintainers.png',
  },
  {
    title: 'build-with-ai Selected for PBWoC',
    subtitle: 'Dec 14, 2026 — build-with-ai selected for Point Blank Winter of Code (PBWoC)',
    url: 'https://github.com/PicadoLabs/build-with-ai',
    image: '/img/highlight-pbwoc.png',
  },
  {
    title: 'Apache Organization Invitation',
    subtitle: 'Nov 11, 2026 — Invited to join the Apache organization',
    url: 'https://github.com/apache',
    image: '/img/highlight-apache-org.png',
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
    title: 'How We Built Magpie Wrapped 2026',
    subtitle: 'Dec 24, 2026 — How We Built Magpie Wrapped 2026',
    url: 'https://medium.com/apache-magpie/how-we-built-magpie-wrapped-2026-eaaaad94bfac',
    image: '/img/blog-magpie-wrapped-2026.jpg',
  },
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
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    if (paused || showAll || items.length <= 1) return undefined;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length);
    }, autoPlayMs);
    return () => clearInterval(timer);
  }, [paused, showAll, autoPlayMs, items.length]);

  useEffect(() => {
    if (!showAll) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setShowAll(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showAll]);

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
          flexWrap: 'wrap',
          gap: '0.65rem',
          marginBottom: '0.85rem',
        }}
      >
        <h3 style={{ margin: 0 }}>
          <ContainerTextFlip text={title} />
        </h3>

        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
          <MagneticButton>
              <button
              type="button"
              onClick={() => setShowAll(true)}
              style={{
                fontSize: '0.75rem',
                fontWeight: 600,
                color: '#FFFFFF',
                background: 'linear-gradient(to bottom, #3b82f6, #1d4ed8)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.2), 0 0 0 1px rgba(59, 130, 246, 0.45)',
                borderRadius: '0.5rem',
                padding: '0.32rem 0.78rem',
                cursor: 'pointer',
                marginRight: '0.25rem',
                whiteSpace: 'nowrap',
              }}
            >
              View All
            </button>
          </MagneticButton>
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

      {showAll && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`All ${title}`}
          onClick={() => setShowAll(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            background: 'rgba(0, 0, 0, 0.82)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.5rem',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '920px',
              maxHeight: '85vh',
              overflowY: 'auto',
              background: '#0a0a0e',
              border: '1px solid rgba(255, 255, 255, 0.14)',
              borderRadius: '16px',
              padding: '1.5rem',
              boxSizing: 'border-box',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
              <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 600, color: '#f5f5f7' }}>
                {title} ({items.length})
              </h3>
              <button
                type="button"
                onClick={() => setShowAll(false)}
                aria-label="Close modal"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '32px',
                  height: '32px',
                  borderRadius: '9999px',
                  background: '#141418',
                  border: '1px solid rgba(255, 255, 255, 0.14)',
                  color: '#e4e4e7',
                  cursor: 'pointer',
                }}
              >
                <X size={16} />
              </button>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
                gap: '1.25rem',
              }}
            >
              {items.map((entry) => (
                <a
                  key={entry.title}
                  href={entry.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    textDecoration: 'none',
                    borderRadius: '12px',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    background: '#000000',
                    overflow: 'hidden',
                  }}
                >
                  <div style={{ aspectRatio: '16 / 9', background: '#0a0a0e', overflow: 'hidden' }}>
                    <img
                      src={entry.image}
                      alt={entry.title}
                      loading="lazy"
                      decoding="async"
                      style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}
                    />
                  </div>
                  <div style={{ padding: '0.75rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                    <span style={{ color: '#f5f5f7', fontSize: '0.88rem', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                      <span>{entry.title}</span>
                      <ArrowUpRight size={13} style={{ color: '#38bdf8', flexShrink: 0 }} />
                    </span>
                    <span style={{ color: '#a1a1aa', fontSize: '0.78rem', lineHeight: 1.4 }}>
                      {entry.subtitle}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
