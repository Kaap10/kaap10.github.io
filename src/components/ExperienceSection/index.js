import React from 'react';
import Link from '@docusaurus/Link';
import { 
  Briefcase, 
  GitPullRequest, 
  ArrowUpRight, 
  Download, 
  Users, 
  CheckCircle2, 
  Globe, 
  Code2, 
  Layers,
  ShieldCheck
} from 'lucide-react';
import styles from './styles.module.css';
import PointerHighlight from '@site/src/components/PointerHighlight';

export default function ExperienceSection() {
  return (
    <div className={styles.container} id="experience">
      {/* Section Header */}
      <div className={styles.header}>
        <div className={styles.titleWrap}>
          <h2 className={styles.title}>
            <span style={{ textDecoration: 'underline', textUnderlineOffset: '5px', textDecorationColor: 'rgba(255, 255, 255, 0.45)' }}>Work</span>{' '}
            <PointerHighlight>
              <span>Experience</span>
            </PointerHighlight>{' '}
            and{' '}
            <span style={{ textDecoration: 'underline', textUnderlineOffset: '5px', textDecorationColor: 'rgba(255, 255, 255, 0.45)' }}>Open Source</span>{' '}
            <PointerHighlight>
              <span>Contributions</span>
            </PointerHighlight>
          </h2>
        </div>
      </div>

      {/* Experience Timeline */}
      <div className={styles.timeline}>
        {/* 1. Apache Magpie Committer (The Apache Software Foundation) */}
        <div className={styles.item} id="experience-apache-magpie">
          <div className={styles.iconCol}>
            <div className={styles.iconCircle}>
              <img 
                src="/img/apachelogo.png" 
                alt="Apache" 
                width={17} 
                height={17} 
                style={{ objectFit: 'contain' }} 
              />
            </div>
          </div>

          <div className={styles.contentCol}>
            <div className={styles.itemHeader}>
              <h3 className={styles.itemTitle}>
                <a 
                  href="https://github.com/apache/magpie" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className={styles.itemLink}
                >
                  <span>Apache Software Foundation</span>
                  <ArrowUpRight size={13} />
                </a>
              </h3>
              <span className={styles.period}>
                <span className={styles.liveDot} aria-hidden="true" />
                <span>Nov 2026 — Present</span>
              </span>
            </div>

            <div className={styles.roleSubtitle}>
              Apache Magpie Committer · Remote
            </div>

            <p className={styles.leadDescription}>
              Elected as an official Committer for the Apache Magpie project.
            </p>
          </div>
        </div>

        {/* Item 1b: Apache Magpie (Nested Role Timeline) */}
        <div className={styles.item}>
          <div className={styles.iconCol}>
            <div className={styles.iconCircle}>
              <img 
                src="/img/magpie-logo.png" 
                alt="Apache Magpie" 
                width={17} 
                height={17} 
                style={{ objectFit: 'contain', borderRadius: 3 }} 
              />
            </div>
          </div>

          <div className={styles.contentCol}>
            <div className={styles.itemHeader}>
              <h3 className={styles.itemTitle}>
                <a 
                  href="https://github.com/apache/magpie" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className={styles.itemLink}
                >
                  <span>Apache Magpie</span>
                  <ArrowUpRight size={13} />
                </a>
              </h3>
            </div>

            <div className={styles.roleSubtitle}>
              Remote
            </div>

            {/* Nested LinkedIn-style Role Timeline */}
            <div style={{ position: 'relative', paddingLeft: '1.25rem', marginTop: '0.85rem', borderLeft: '1px solid rgba(255, 255, 255, 0.14)', display: 'flex', flexDirection: 'column', gap: '1.35rem' }}>
              {/* Role 1: Committer */}
              <div style={{ position: 'relative' }}>
                <span aria-hidden="true" style={{ position: 'absolute', left: '-1.55rem', top: '0.35rem', width: '9px', height: '9px', borderRadius: '9999px', background: '#38BDF8', border: '2px solid #000000' }} />
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <strong style={{ color: '#f5f5f7', fontSize: '0.95rem' }}>Committer</strong>
                  <span style={{ fontSize: '0.75rem', color: '#38BDF8', fontFamily: "var(--ifm-font-family-monospace, 'JetBrains Mono', monospace)" }}>
                    Nov 2026 — Present · 2 mos
                  </span>
                </div>
                <p className={styles.leadDescription} style={{ marginTop: '0.35rem' }}>
                  Official Apache Committer leading core agent tooling, security guardrails, and PR reviews.
                </p>
                <ul className={styles.bulletList}>
                  <li className={styles.bulletItem}><strong>110+ Merged PRs</strong> &amp; <strong>80+ PR Reviews</strong> across core modules.</li>
                  <li className={styles.bulletItem}>Built <strong>verify-rc</strong> live checklist UI, vote-tally mods, and head-commit CI verification.</li>
                  <li className={styles.bulletItem}>Hardened workdir execution boundaries, MCP security configs, and <strong>/magpie-mod-doctor</strong>.</li>
                </ul>
              </div>

              {/* Role 2: Contributor */}
              <div style={{ position: 'relative' }}>
                <span aria-hidden="true" style={{ position: 'absolute', left: '-1.55rem', top: '0.35rem', width: '9px', height: '9px', borderRadius: '9999px', background: '#71717A', border: '2px solid #000000' }} />
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <strong style={{ color: '#f5f5f7', fontSize: '0.95rem' }}>Contributor</strong>
                  <span style={{ fontSize: '0.75rem', color: '#a1a1aa', fontFamily: "var(--ifm-font-family-monospace, 'JetBrains Mono', monospace)" }}>
                    Sep 2026 — Nov 2026 · 3 mos
                  </span>
                </div>
                <p className={styles.leadDescription} style={{ marginTop: '0.35rem' }}>
                  Core contributor focused on LLM token optimization, security guardrails, and multi-agent harnesses.
                </p>
                <ul className={styles.bulletList}>
                  <li className={styles.bulletItem}><strong>35 Merged PRs</strong> &amp; <strong>37 PR Reviews</strong>; cut always-on skill token overhead by <strong>~50%</strong> (~350 tokens/turn).</li>
                  <li className={styles.bulletItem}>Built zero-token Claude Code CLI mods (<strong>/magpie-status</strong>, <strong>/magpie-skills</strong>) with fail-closed hooks.</li>
                  <li className={styles.bulletItem}>Shipped 5+ runtime harness adapters (Cursor, Copilot CLI, Aider, Goose, Ollama/vLLM) &amp; OSV.dev adapter.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* 1c. sqlite-graph-memory (Maintainer) */}
        <div className={styles.item}>
          <div className={styles.iconCol}>
            <div className={styles.iconCircle}>
              <img
                src="https://github.com/tonydzi.png?size=64"
                alt="sqlite-graph-memory"
                width={17}
                height={17}
                loading="lazy"
                decoding="async"
                style={{ objectFit: 'contain', borderRadius: 3 }}
              />
            </div>
          </div>

          <div className={styles.contentCol}>
            <div className={styles.itemHeader}>
              <h3 className={styles.itemTitle}>
                <a
                  href="https://github.com/tonydzi/sqlite-graph-memory"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.itemLink}
                >
                  <span>sqlite-graph-memory</span>
                  <ArrowUpRight size={13} />
                </a>
              </h3>
              <span className={styles.period}>
                <span className={styles.liveDot} aria-hidden="true" />
                <span>Sep 28, 2026 — Present</span>
              </span>
            </div>

            <div className={styles.roleSubtitle}>
              Maintainer · Remote
            </div>

            <p className={styles.leadDescription}>
              Maintainer for lightweight SQLite-backed graph memory for AI agents.
            </p>

            <ul className={styles.bulletList}>
              <li className={styles.bulletItem}>
                <strong>6 Merged PRs</strong> — Shipped MCP server runtime (#8), diagnostics (#110), and JSON-RPC validation (#32, #33).
              </li>
              <li className={styles.bulletItem}>
                Led code reviews, issue triage, and agent memory retrieval improvements.
              </li>
            </ul>
          </div>
        </div>

        {/* 1d. DynaVec (Maintainer) */}
        <div className={styles.item}>
          <div className={styles.iconCol}>
            <div className={styles.iconCircle}>
              <img
                src="https://github.com/codeforstartups.png?size=64"
                alt="DynaVec"
                width={17}
                height={17}
                loading="lazy"
                decoding="async"
                style={{ objectFit: 'contain', borderRadius: 3 }}
              />
            </div>
          </div>

          <div className={styles.contentCol}>
            <div className={styles.itemHeader}>
              <h3 className={styles.itemTitle}>
                <a
                  href="https://github.com/codeforstartups/dynavec"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.itemLink}
                >
                  <span>DynaVec</span>
                  <ArrowUpRight size={13} />
                </a>
              </h3>
              <span className={styles.period}>
                <span className={styles.liveDot} aria-hidden="true" />
                <span>Sep 20, 2026 — Present</span>
              </span>
            </div>

            <div className={styles.roleSubtitle}>
              Maintainer · Remote
            </div>

            <p className={styles.leadDescription}>
              Maintainer for the dynamic vector indexing and embedding search engine.
            </p>

            <ul className={styles.bulletList}>
              <li className={styles.bulletItem}>
                <strong>22 Merged PRs</strong> — Built ReAct &amp; Planner primitives (#319), async streaming (#329), CI evals (#351), and retry policies (#338).
              </li>
              <li className={styles.bulletItem}>
                Led code reviews, issue triage, and vector search performance optimizations.
              </li>
            </ul>
          </div>
        </div>

        {/* 2. Building @ PicadoLabs */}
        <div className={styles.item} id="experience-picadolabs">
          <div className={styles.iconCol}>
            <div className={styles.iconCircle}>
              <img 
                src="/img/picadolabs.png" 
                alt="" 
                width={17} 
                height={17} 
                style={{ borderRadius: 3, objectFit: 'contain' }} 
              />
            </div>
          </div>

          <div className={styles.contentCol}>
            <div className={styles.itemHeader}>
              <h3 className={styles.itemTitle}>
                <Link to="/opensource/picadolabs" className={styles.itemLink}>
                  <span>Building @ PicadoLabs</span>
                  <ArrowUpRight size={13} />
                </Link>
              </h3>
              <span className={styles.period}>
                <span className={styles.liveDot} aria-hidden="true" />
                <span>July'2026 — Present</span>
              </span>
            </div>

            <div className={styles.roleSubtitle}>
              Founder &amp; Maintainer
            </div>

            {/* Traction Badges */}
            <div className={styles.metricsRow}>
              <span className={`${styles.metricBadge} ${styles.metricBlue}`}>
                <Users size={12} />
                <span>76+ Contributors</span>
              </span>
              <span className={`${styles.metricBadge} ${styles.metricGreen}`}>
                <Download size={12} />
                <span>8.1k+ Downloads</span>
              </span>
              <span className={`${styles.metricBadge} ${styles.metricMatte}`}>
                <Layers size={12} />
                <span>4 Core Systems</span>
              </span>
            </div>

            <p className={styles.description}>
              Architecting deterministic, verify-first developer infrastructure and autonomous software engineering systems — including <strong>build-with-ai</strong> (1.6k+ downloads), <strong>AI Model Router</strong> (sub-3ms Pareto proxy), <strong>Terminal Agent</strong>, and <strong>AgentBench</strong>.
            </p>
          </div>
        </div>

        {/* 4. Dazu Services */}
        <div className={styles.item} id="experience-dazu">
          <div className={styles.iconCol}>
            <div className={styles.iconCircle}>
              <Briefcase size={15} style={{ color: '#A1A1AA' }} />
            </div>
          </div>

          <div className={styles.contentCol}>
            <div className={styles.itemHeader}>
              <h3 className={styles.itemTitle}>Dazu Services (Startup)</h3>
              <span className={styles.period}>Aug'2025 — Oct'2025</span>
            </div>

            <div className={styles.roleSubtitle}>
              Full Stack Developer Intern
            </div>

            <div className={styles.metricsRow}>
              <span className={`${styles.metricBadge} ${styles.metricMatte}`}>
                <span>React · TypeScript · Node.js · Supabase · Docker CI/CD</span>
              </span>
            </div>

            <p className={styles.description}>
              Engineered full-stack microservices using React, TypeScript, Node.js, and Supabase, optimizing database queries and Docker CI/CD pipelines to drive a ~35% reduction in API response latency.
            </p>
          </div>
        </div>

        {/* 5. Freelancing */}
        <div className={styles.item} id="experience-freelancing">
          <div className={styles.iconCol}>
            <div className={styles.iconCircle}>
              <Globe size={15} style={{ color: '#A1A1AA' }} />
            </div>
          </div>

          <div className={styles.contentCol}>
            <div className={styles.itemHeader}>
              <h3 className={styles.itemTitle}>Freelancing</h3>
              <span className={styles.period}>March'2025 — April'2025</span>
            </div>

            <div className={styles.metricsRow}>
              <span className={`${styles.metricBadge} ${styles.metricGreen}`}>
                <CheckCircle2 size={12} />
                <span>Delivered website to startup ($48)</span>
              </span>
            </div>

            <p className={styles.description}>
              Designed, built, and successfully delivered a production-ready web platform for an early-stage startup with custom responsive UI components, rapid turnaround, and full handover documentation.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
