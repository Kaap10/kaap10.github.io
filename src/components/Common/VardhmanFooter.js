import React from 'react';
import styles from './VardhmanFooter.module.css';

export default function VardhmanFooter() {
  return (
    <footer className={styles.footerBranding}>
      <div className={styles.wordmarkContainer}>
        <span className={styles.outlineText}>Vardh</span>
        <span className={styles.solidTextWrap}>
          <span className={styles.accentTriangle} aria-hidden="true" />
          <span className={styles.solidText}>man</span>
        </span>
      </div>
    </footer>
  );
}
