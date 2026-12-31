import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import HoverBorderGradient from '../components/HoverBorderGradient';
import MagneticButton from '../components/MagneticButton';
import GitHubHeatmap from '../components/GitHubHeatmap';
import CanvasText from '../components/CanvasText';
import EncryptedText from '../components/EncryptedText';
import LiveClock from '../components/LiveClock';
import LayoutTextFlip from '../components/LayoutTextFlip';
import RecentActivityCarousel, { HIGHLIGHTS, TECHNICAL_BLOGS } from '../components/RecentActivityCarousel';
import LinkPreview from '../components/LinkPreview';
import { 
  ArrowRight, 
  ArrowUpRight, 
  Layers, 
  BookOpen, 
  Terminal, 
  Code2,
  Clock,
  GitPullRequest
} from 'lucide-react';
import styles from './portfolio.module.css';
import ExperienceSection from '@site/src/components/ExperienceSection';

export default function PortfolioPage() {
  return (
    <Layout
      title="Portfolio"
      description="Portfolio of Vardhman Gupta — I build AI agents and developer tools, work on LLM security, and actively contribute to OSS."
      noFooter
    >
      <Head>
        <link rel="preload" as="image" href="/img/banner.png" fetchPriority="high" />
        <link rel="canonical" href="https://kaap10.github.io/portfolio" />
        <meta
          name="keywords"
          content="Vardhman Gupta, Kaap10, AI Agents, LLM Security, Developer Tools, Open Source, Apache Magpie, Picado Labs, Software Engineer Portfolio"
        />
        <meta property="og:type" content="profile" />
        <meta property="og:title" content="Vardhman Gupta (Kap10) — AI Agents, LLM Security & Open Source" />
        <meta
          property="og:description"
          content="Apache Magpie Committer, Picado Labs builder (8.1k+ downloads), and 190+ merged OSS PRs across AI agents, developer tools, and LLM security."
        />
        <meta property="og:url" content="https://kaap10.github.io/portfolio" />
        <meta property="og:image" content="https://kaap10.github.io/img/avatar.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Vardhman Gupta (Kap10) — AI Agents & Open Source" />
        <meta
          name="twitter:description"
          content="Apache Magpie Committer, Picado Labs builder, and 190+ merged OSS PRs."
        />
        <meta name="twitter:image" content="https://kaap10.github.io/img/avatar.jpg" />
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'ProfilePage',
                '@id': 'https://kaap10.github.io/portfolio#profilepage',
                url: 'https://kaap10.github.io/portfolio',
                name: 'Vardhman Gupta (Kap10) — Portfolio',
                mainEntity: { '@id': 'https://kaap10.github.io/portfolio#person' },
              },
              {
                '@type': 'Person',
                '@id': 'https://kaap10.github.io/portfolio#person',
                name: 'Vardhman Gupta',
                alternateName: 'Kaap10',
                url: 'https://kaap10.github.io/portfolio',
                image: 'https://kaap10.github.io/img/avatar.jpg',
                jobTitle: 'AI Engineer & Open Source Committer',
                description:
                  'Builds AI agents and developer tools, works on LLM security, Apache Magpie Committer, and Picado Labs maintainer with 190+ merged OSS PRs.',
                knowsAbout: [
                  'AI Agents',
                  'LLM Security',
                  'Developer Tools',
                  'Open Source Software',
                  'Model Routing',
                  'TypeScript',
                  'Python',
                ],
                sameAs: [
                  'https://github.com/Kaap10',
                  'https://www.linkedin.com/in/vardhmangupta2004/',
                  'https://leetcode.com/u/Kaap10/',
                  'https://kap10.hashnode.dev/',
                ],
              },
              {
                '@type': 'FAQPage',
                mainEntity: [
                  {
                    '@type': 'Question',
                    name: 'Who is Vardhman Gupta (Kaap10)?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'Vardhman Gupta (Kaap10) is an AI engineer and open-source contributor who builds AI agents and developer tools, works on LLM security, serves as an Apache Magpie Committer, and maintains Picado Labs (8.1k+ downloads, 42+ contributors) with 190+ merged PRs across OSS.',
                    },
                  },
                  {
                    '@type': 'Question',
                    name: 'What open source projects has Vardhman Gupta contributed to?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'Vardhman Gupta has 190+ merged pull requests across open-source projects including Apache Magpie (Committer), Picado Labs (Founder & Maintainer), Microsoft PyRIT, Apache Airflow, vLLM Semantic Router, and Layer5.',
                    },
                  },
                ],
              },
            ],
          })}
        </script>
      </Head>
      <main className={styles.pageContainer}>
        {/* Subtle Matte Technical Grid Backdrop */}
        <div className={styles.bgCanvasWrapper} aria-hidden="true">
          <div className={styles.gridOverlay} />
        </div>

        <div className={styles.contentWrapper}>
          {/* Hero Section — Profile Header */}
          <section className={styles.heroSection}>
            <p style={{ margin: '0 0 0.9rem 0', fontSize: '0.95rem', fontWeight: 500, letterSpacing: '0.01em', minHeight: '1.25rem' }}>
              <LiveClock />
            </p>
            <div className={styles.profileBanner} aria-hidden="true" />

            <div className={styles.profileBody}>
              <div className={styles.avatarOverlapWrap}>
                <img
                  src="/img/avatar.jpg"
                  alt="Vardhman Gupta"
                  width={96}
                  height={96}
                  decoding="async"
                  fetchPriority="high"
                  className={styles.heroAvatar}
                />
              </div>

              <div className={styles.profileNameRow}>
                <h1 className={styles.heroTitle}>
                  <CanvasText text="Vardhman Gupta" lineGap={4} animationDuration={20} />
                </h1>
                <span className={styles.profileHandle}>(Kap10)</span>
              </div>

              <LayoutTextFlip
                text="> "
                words={[
                  'I build AI Agents',
                  'I build Developer Tools',
                  'I work on LLM security',
                  'I actively contribute to OSS',
                ]}
              />

              <ul className={styles.profileBullets}>
                <li>
                  <LinkPreview url="https://magpie.apache.org/" className={styles.inlineLink}>Apache Magpie</LinkPreview> Committer.
                </li>
                <li>
                  Maintainer <a href="https://github.com/codeforstartups/dynavec" target="_blank" rel="noopener noreferrer" className={styles.inlineLink}>@dynavec</a> and <a href="https://github.com/tonydzi/sqlite-graph-memory" target="_blank" rel="noopener noreferrer" className={styles.inlineLink}>@sqlite-graph-memory</a>.
                </li>
                <li>
                  <Link to="/opensource" className={styles.inlineLink} style={{ color: '#FFFFFF', fontWeight: 700 }}>250+</Link> merged PRs &amp; <strong style={{ color: '#FFFFFF' }}>463+</strong> PRs reviewed across OSS.
                </li>
                <li>
                  Currently building <LinkPreview url="https://picadolabs.me" className={styles.inlineLink}>PicadoLabs</LinkPreview> (<strong style={{ color: '#FFFFFF' }}>8.1k+</strong> downloads, <strong style={{ color: '#FFFFFF' }}>76+</strong> contributors).
                </li>
              </ul>

              <div className={styles.socialTextRow}>
                <a href="https://github.com/Kaap10" target="_blank" rel="noopener noreferrer" className={styles.socialTextLink}>GitHub</a>
                <a href="https://linkedin.com/in/vardhman-gupta" target="_blank" rel="noopener noreferrer" className={styles.socialTextLink}>LinkedIn</a>
                <a href="https://leetcode.com/u/kap10/" target="_blank" rel="noopener noreferrer" className={styles.socialTextLink}>LeetCode</a>
                <a href="mailto:vardhmangupta2004@gmail.com" className={styles.socialTextLink}>Email</a>
                <a
                  href="#technical-blogs"
                  className={styles.socialTextLink}
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('technical-blogs')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                >
                  Technical Blogs
                </a>
              </div>
            </div>

            {/* Action Buttons */}
            <div className={styles.heroActionsContainer}>
              {/* Row 1: Picado Labs */}
              <div className={styles.heroActionRow}>
                <HoverBorderGradient to="https://github.com/PicadoLabs">
                  <div className={styles.picadoLogoWrap}>
                    <img 
                      src="/img/picadolabs.png" 
                      alt="" 
                      width={17} 
                      height={17} 
                      style={{ borderRadius: 3, objectFit: 'contain' }} 
                    />
                  </div>
                  <span className={styles.picadoText}>Picado Labs</span>
                  <span className={styles.picadoBadge}>8.1k+</span>
                  <ArrowRight size={14} className={styles.picadoArrow} />
                </HoverBorderGradient>
              </div>

              {/* Row 2: Open Source | Projects | Resume */}
              <div className={styles.heroActionRow}>
                <MagneticButton>
                  <Link to="/opensource" className={styles.heroLink}>
                    <GitPullRequest size={15} style={{ color: 'var(--vg-accent, #FF4D4F)' }} />
                    <span>Open Source</span>
                    <ArrowRight size={14} />
                  </Link>
                </MagneticButton>

                <MagneticButton>
                  <Link to="/projects" className={styles.heroLink}>
                    <Code2 size={15} style={{ color: '#38BDF8' }} />
                    <span>Projects</span>
                    <ArrowRight size={14} />
                  </Link>
                </MagneticButton>

                <MagneticButton>
                  <a
                    href="https://drive.google.com/file/d/1lbOLjj3cEoc9ur072oTnNF0e_OV-jR4m/view?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.heroLink}
                  >
                    <BookOpen size={15} style={{ color: 'var(--vg-accent, #FF4D4F)' }} />
                    <span>Resume</span>
                    <ArrowUpRight size={14} />
                  </a>
                </MagneticButton>
              </div>
            </div>

            {/* Section Quick-Jump Links */}
            <div className={styles.socialTextRow} style={{ marginTop: '1.25rem', marginBottom: 0 }}>
              {[
                { label: 'Experience', id: 'experience' },
                { label: 'Highlights', id: 'highlights' },
                { label: 'GitHub Heatmap', id: 'github-heatmap' },
              ].map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={styles.socialTextLink}
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                >
                  {item.label}
                </a>
              ))}
            </div>

            {/* Command Palette Exploration Hint */}
            <div 
              className={styles.paletteHintRow}
              onClick={() => {
                if (typeof window !== 'undefined') {
                  window.dispatchEvent(new CustomEvent('commandPalette:open'));
                }
              }}
              title="Open Command Palette (Ctrl+K)"
            >
              <span>Finding difficult to explore? Hit </span>
              <kbd className={styles.hintKbd}>Ctrl+K</kbd>
            </div>
          </section>

          {/* Work Experience Section */}
          <section id="experience" className={styles.githubSection}>
            <ExperienceSection />
          </section>

          {/* Highlights Section */}
          <section id="highlights" className={styles.githubSection} style={{ paddingTop: '1.5rem' }}>
            <RecentActivityCarousel title="Highlights" items={HIGHLIGHTS} />
          </section>

          {/* GitHub Contributions Heatmap (Last 4 Months, Auto-Updated) */}
          <section id="github-heatmap" className={styles.githubSection}>
            <GitHubHeatmap username="Kaap10" months={4} />
          </section>

          {/* Technical Blogs Section */}
          <section id="technical-blogs" className={styles.githubSection} style={{ paddingTop: '1.5rem' }}>
            <RecentActivityCarousel title="Technical Blogs" items={TECHNICAL_BLOGS} />
          </section>

          {/* Typographic Footer Branding */}
          <footer className={styles.footerBranding}>
            {/* Option 1: Vardhman (Active) */}
            <div className={styles.wordmarkContainer}>
              <span className={styles.outlineText}>Vardh</span>
              <span className={styles.solidTextWrap}>
                <span className={styles.accentTriangle} aria-hidden="true" />
                <span className={styles.solidText}>man</span>
              </span>
            </div>

            {/* Option 2: Kap10 (Commented out for comparison)
            <div className={styles.wordmarkContainer}>
              <span className={styles.outlineText}>Kap</span>
              <span className={styles.solidTextWrap}>
                <span className={styles.accentTriangle} aria-hidden="true" />
                <span className={styles.solidText}>10</span>
              </span>
            </div>
            */}
          </footer>
        </div>
      </main>
    </Layout>
  );
}
