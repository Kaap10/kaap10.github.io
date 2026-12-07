import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import HoverBorderGradient from '../components/HoverBorderGradient';
import MagneticButton from '../components/MagneticButton';
import GitHubHeatmap from '../components/GitHubHeatmap';
import CanvasText from '../components/CanvasText';
import EncryptedText from '../components/EncryptedText';
import LayoutTextFlip from '../components/LayoutTextFlip';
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
      <main className={styles.pageContainer}>
        {/* Subtle Matte Technical Grid Backdrop */}
        <div className={styles.bgCanvasWrapper} aria-hidden="true">
          <div className={styles.gridOverlay} />
        </div>

        <div className={styles.contentWrapper}>
          {/* Hero Section — Profile Header */}
          <section className={styles.heroSection}>
            <p style={{ margin: '0 0 0.9rem 0', fontSize: '0.95rem', fontWeight: 500, letterSpacing: '0.01em' }}>
              <EncryptedText text="Welcome to Portfolio :)" revealDelayMs={50} />
            </p>
            <div className={styles.profileBanner} aria-hidden="true" />

            <div className={styles.profileBody}>
              <div className={styles.avatarOverlapWrap}>
                <img
                  src="/img/avatar.jpg"
                  alt="Vardhman Gupta"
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
                text="> I "
                words={[
                  'build AI Agents',
                  'build Developer Tools',
                  'work on LLM security',
                  'actively contribute to OSS',
                ]}
              />

              <ul className={styles.profileBullets}>
                <li>
                  <a href="https://github.com/apache/magpie" target="_blank" rel="noopener noreferrer" className={styles.inlineLink}>Apache Magpie</a> Committer.
                </li>
                <li>
                  <Link to="/contribution" className={styles.inlineLink} style={{ color: '#FFFFFF', fontWeight: 700 }}>190+</Link> merged PRs across OSS.
                </li>
                <li>
                  Currently building <Link to="/opensource/picadolabs" className={styles.inlineLink}>PicadoLabs</Link> (<strong style={{ color: '#FFFFFF' }}>7.2k+</strong> downloads, <strong style={{ color: '#FFFFFF' }}>42+</strong> contributors).
                </li>
              </ul>

              <div className={styles.socialTextRow}>
                <a href="https://github.com/Kaap10" target="_blank" rel="noopener noreferrer" className={styles.socialTextLink}>GitHub</a>
                <a href="https://linkedin.com/in/vardhman-gupta" target="_blank" rel="noopener noreferrer" className={styles.socialTextLink}>LinkedIn</a>
                <a href="https://leetcode.com/u/kap10/" target="_blank" rel="noopener noreferrer" className={styles.socialTextLink}>LeetCode</a>
                <a href="mailto:vardhmangupta2004@gmail.com" className={styles.socialTextLink}>Email</a>
              </div>
            </div>

            {/* Action Buttons */}
            <div className={styles.heroActionsContainer}>
              {/* Row 1: Picado Labs */}
              <div className={styles.heroActionRow}>
                <HoverBorderGradient to="/opensource/picadolabs">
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
                  <span className={styles.picadoBadge}>7.2k+</span>
                  <ArrowRight size={14} className={styles.picadoArrow} />
                </HoverBorderGradient>
              </div>

              {/* Row 2: Open Source | Projects | Technical blogs */}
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
                    href="https://kap10.hashnode.dev/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.heroLink}
                  >
                    <BookOpen size={15} style={{ color: '#3B82F6' }} />
                    <span>Technical blogs</span>
                    <ArrowUpRight size={14} />
                  </a>
                </MagneticButton>
              </div>

              {/* Row 3: Resume | Terminal */}
              <div className={styles.heroActionRow}>
                <MagneticButton>
                  <Link to="/resume" className={styles.heroLink}>
                    <BookOpen size={15} style={{ color: 'var(--vg-accent, #FF4D4F)' }} />
                    <span>Resume</span>
                    <ArrowRight size={14} />
                  </Link>
                </MagneticButton>

                <MagneticButton>
                  <Link to="/" className={styles.heroLink}>
                    <Terminal size={15} style={{ color: '#22C55E' }} />
                    <span>Terminal</span>
                    <ArrowRight size={14} />
                  </Link>
                </MagneticButton>
              </div>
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
          <section className={styles.githubSection}>
            <ExperienceSection />
          </section>

          {/* GitHub Contributions Heatmap (Last 4 Months, Auto-Updated) */}
          <section className={styles.githubSection}>
            <GitHubHeatmap username="Kaap10" months={4} />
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
