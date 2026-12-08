import { useEffect, useState } from 'react';
import { personalInfo, siteMeta } from '../data/content';

const consentKey = 'rk_analytics_consent';
export default function PortfolioNotes() {
  const [accepted, setAccepted] = useState(() => {
    try {
      return localStorage.getItem(consentKey) === 'accepted';
    } catch {
      return false;
    }
  });
  useEffect(() => {
    if (!accepted || import.meta.env.DEV || document.querySelector('[data-vercel-analytics]'))
      return;
    const script = document.createElement('script');
    script.src = '/_vercel/insights/script.js';
    script.defer = true;
    script.dataset.vercelAnalytics = 'true';
    document.head.appendChild(script);
  }, [accepted]);
  function changeConsent(value: boolean) {
    try {
      localStorage.setItem(consentKey, value ? 'accepted' : 'declined');
    } catch {
      /* Use this page's preference. */
    }
    setAccepted(value);
    if (!value && document.querySelector('[data-vercel-analytics]')) location.reload();
  }
  return (
    <details className="site-notes">
      <summary>About this site &amp; privacy</summary>
      <p>
        <a href={siteMeta.siteUrl}>Portfolio site ↗</a> · Built with React and TypeScript.
      </p>
      <p>
        Contact details and messages are used to respond to your inquiry. Original writing and
        artwork © {personalInfo.fullName}. Linked projects use their respective repository licenses.
      </p>
      <label>
        <input
          type="checkbox"
          checked={accepted}
          onChange={(e) => changeConsent(e.target.checked)}
        />{' '}
        Allow anonymous Vercel Analytics
      </label>
      <p>Your preference is saved in this browser.</p>
    </details>
  );
}
