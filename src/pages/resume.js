import React, { useEffect } from 'react';
import Head from '@docusaurus/Head';

export default function ResumePage() {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.location.replace('/resume.pdf');
    }
  }, []);

  return (
    <>
      <Head>
        <title>Resume | Vardhman Gupta</title>
        <meta httpEquiv="refresh" content="0; url=/resume.pdf" />
      </Head>
      <main
        style={{
          minHeight: '100vh',
          backgroundColor: '#000000',
          color: '#F5F5F7',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: "var(--ifm-font-family-monospace, 'JetBrains Mono', monospace)",
          gap: '0.75rem',
          padding: '1.5rem',
          textAlign: 'center',
        }}
      >
        <p style={{ margin: 0, fontSize: '0.9rem', color: '#A0A0AA' }}>
          Opening resume.pdf...
        </p>
        <a
          href="/resume.pdf"
          style={{
            color: '#38BDF8',
            fontSize: '0.85rem',
            textDecoration: 'underline',
          }}
        >
          Click here if the PDF does not open automatically
        </a>
      </main>
    </>
  );
}
