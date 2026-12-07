import React from 'react';
import Link from '@docusaurus/Link';
import styles from './HoverBorderGradient.module.css';

export default function HoverBorderGradient({ to, children, className = '', innerClassName = '' }) {
  return (
    <Link to={to} className={`${styles.outer} ${className}`}>
      <div className={styles.glowSpin} aria-hidden="true" />
      <div className={styles.glowHover} aria-hidden="true" />
      <div className={`${styles.inner} ${innerClassName}`}>{children}</div>
    </Link>
  );
}
