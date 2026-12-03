import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  findCertificate,
  INTERN_CERTIFICATES,
  InternCertificate,
} from '../data/certificates';
import { CONTACT_INFO, getWhatsAppUrl } from '../data/wildarion';
import { BITWIP_EASE, MagneticButton, Reveal } from './MotionPrimitives';

export const CertificateVerification: React.FC = () => {
  const [query, setQuery] = useState('WA/INT/2026/0147');
  const [result, setResult] = useState<InternCertificate | null>(INTERN_CERTIFICATES[0]);
  const [notFound, setNotFound] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const certParam = params.get('cert') || params.get('id');
    if (certParam) {
      setQuery(certParam);
      const found = findCertificate(certParam);
      if (found) {
        setResult(found);
        setNotFound(false);
      } else {
        setResult(null);
        setNotFound(true);
      }
      const el = document.getElementById('verify');
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 300);
      }
    }
  }, []);

  const handleVerify = (e?: React.FormEvent, overrideQuery?: string) => {
    if (e) e.preventDefault();
    const q = (overrideQuery ?? query).trim();
    if (!q) return;
    const found = findCertificate(q);
    if (found) {
      setResult(found);
      setNotFound(false);
    } else {
      setResult(null);
      setNotFound(true);
    }
  };

  const handleCopyQrLink = (certId: string) => {
    const url = `${window.location.origin}${window.location.pathname}?cert=${encodeURIComponent(
      certId
    )}#verify`;
    navigator.clipboard?.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="sec noir-top" id="verify" aria-labelledby="t-verify">
      <div className="wrap">
        <header className="head">
          <p className="head__k label">
            <span className="head__n">07</span> Certificate Verification · QR Portal
          </p>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: '24px',
            }}
          >
            <Reveal>
              <h2 className="head__t" id="t-verify">
                Verify internship <span className="baila">credentials</span>
                <span className="etoile" aria-hidden="true" />
              </h2>
            </Reveal>
            <p style={{ maxWidth: '42ch', color: 'var(--txt-2)' }}>
              Issued by <strong>Wildarion by {CONTACT_INFO.parentCompany}</strong> (
              {CONTACT_INFO.udyamNumber}). Enter a Certificate ID, intern name, or scan the
              certificate QR code.
            </p>
          </div>
        </header>

        {/* Search + Quick IDs */}
        <div
          style={{
            padding: 'clamp(20px, 3vw, 32px)',
            borderRadius: 'var(--r)',
            background: 'var(--ink)',
            border: '1px solid var(--line)',
            marginBottom: '28px',
          }}
        >
          <form
            onSubmit={handleVerify}
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '12px',
              alignItems: 'center',
              marginBottom: '16px',
            }}
          >
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Enter Certificate ID (e.g. WA/INT/2026/0147), Name, or Email"
              aria-label="Certificate ID, Name, or Email"
              style={{
                flex: '1 1 280px',
                padding: '14px 18px',
                borderRadius: 'var(--pill)',
                background: 'var(--ink-2)',
                border: '1px solid var(--line-2)',
                color: '#ffffff',
                font: 'inherit',
              }}
            />
            <MagneticButton type="submit" variant="papaye" size="sm" verbe="Verify">
              Verify Certificate
            </MagneticButton>
          </form>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
            <span className="label" style={{ color: 'var(--txt-3)', marginRight: '6px' }}>
              Issued Records:
            </span>
            {INTERN_CERTIFICATES.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setQuery(c.id);
                  handleVerify(undefined, c.id);
                }}
                style={{
                  padding: '6px 14px',
                  borderRadius: 'var(--pill)',
                  border:
                    result?.id === c.id
                      ? '1px solid var(--papaye)'
                      : '1px solid var(--line)',
                  background:
                    result?.id === c.id ? 'rgba(252, 98, 42, 0.14)' : 'transparent',
                  color: result?.id === c.id ? 'var(--papaye)' : 'var(--txt-2)',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                }}
              >
                {c.id} · {c.name}
              </button>
            ))}
          </div>
        </div>

        {/* Result Card */}
        <AnimatePresence mode="wait">
          {notFound && (
            <motion.div
              key="not-found"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: BITWIP_EASE }}
              style={{
                padding: '32px',
                borderRadius: 'var(--r)',
                background: 'var(--ink)',
                border: '1px solid rgba(252, 98, 42, 0.45)',
              }}
            >
              <p className="label" style={{ color: 'var(--papaye)', marginBottom: '8px' }}>
                No Matching Credential Found
              </p>
              <p style={{ color: 'var(--txt-2)', marginBottom: '18px' }}>
                We could not find a certificate matching “{query}”. Please check the Certificate ID
                (e.g. <strong>WA/INT/2026/0147</strong>) or contact our team on WhatsApp.
              </p>
              <a
                href={getWhatsAppUrl(
                  `Hi Wildarion Team! I need help verifying certificate ID: ${query}`
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MagneticButton variant="ligne" size="sm">
                  Verify via WhatsApp
                </MagneticButton>
              </a>
            </motion.div>
          )}

          {result && (
            <motion.article
              key={result.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: BITWIP_EASE }}
              style={{
                padding: 'clamp(24px, 4vw, 44px)',
                borderRadius: 'var(--r)',
                background: 'var(--papier)',
                color: 'var(--encre)',
                display: 'grid',
                gap: '28px',
              }}
            >
              {/* Top Verified Header */}
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '16px',
                  paddingBottom: '20px',
                  borderBottom: '1px solid rgba(18,18,18,0.14)',
                }}
              >
                <div>
                  <span
                    className="label"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '6px 14px',
                      borderRadius: 'var(--pill)',
                      background: '#166534',
                      color: '#ffffff',
                      marginBottom: '10px',
                    }}
                  >
                    ✓ Authentic Verified Internship Certificate
                  </span>
                  <h3 style={{ fontSize: 'var(--t-h3)', fontWeight: 900, letterSpacing: '-0.02em' }}>
                    {result.name}
                  </h3>
                  <p style={{ color: 'rgba(18,18,18,0.72)', fontWeight: 600 }}>
                    {result.email} · {result.college}
                  </p>
                </div>

                <div style={{ textAlign: 'right' }}>
                  <span
                    className="label"
                    style={{ display: 'block', color: 'var(--papaye-ink)', marginBottom: '4px' }}
                  >
                    Certificate ID
                  </span>
                  <strong className="tnum" style={{ fontSize: '1.25rem' }}>
                    {result.id}
                  </strong>
                  <p style={{ fontSize: '0.8rem', color: 'rgba(18,18,18,0.68)', marginTop: '4px' }}>
                    Issued {result.issueDate}
                  </p>
                </div>
              </div>

              {/* Key Dates & Metadata Grid */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                  gap: '16px',
                }}
              >
                {[
                  { label: 'Internship Domain', value: result.domain },
                  { label: 'Project Title', value: result.projectTitle },
                  { label: 'Starting Date', value: result.startDate },
                  { label: 'Ending Date', value: result.endDate },
                  { label: 'Total Duration', value: result.duration },
                  { label: 'Authorised Signatory', value: result.signatory },
                ].map((item) => (
                  <div
                    key={item.label}
                    style={{
                      padding: '14px 16px',
                      borderRadius: '14px',
                      background: 'var(--blanc)',
                      border: '1px solid rgba(18,18,18,0.08)',
                    }}
                  >
                    <span
                      className="label"
                      style={{
                        display: 'block',
                        fontSize: '0.6875rem',
                        color: 'rgba(18,18,18,0.58)',
                        marginBottom: '6px',
                      }}
                    >
                      {item.label}
                    </span>
                    <span style={{ fontWeight: 700, fontSize: '0.95rem' }}>{item.value}</span>
                  </div>
                ))}
              </div>

              {/* What They Built During the Internship */}
              <div
                style={{
                  padding: '22px 24px',
                  borderRadius: '18px',
                  background: 'var(--blanc)',
                  border: '1px solid rgba(18,18,18,0.08)',
                }}
              >
                <p
                  className="label"
                  style={{ color: 'var(--papaye-ink)', marginBottom: '12px' }}
                >
                  Work Completed During Internship
                </p>
                <ul style={{ display: 'grid', gap: '10px', marginBottom: '18px' }}>
                  {result.workDone.map((line) => (
                    <li
                      key={line}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '10px',
                        fontSize: '0.95rem',
                        color: 'rgba(18,18,18,0.85)',
                      }}
                    >
                      <span style={{ color: 'var(--papaye-ink)', fontWeight: 900 }}>→</span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {result.skills.map((s) => (
                    <span
                      key={s}
                      style={{
                        padding: '5px 12px',
                        borderRadius: 'var(--pill)',
                        background: 'var(--papier-2)',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                      }}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {/* QR Link Copy + Issuer Footer */}
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '16px',
                }}
              >
                <p style={{ fontSize: '0.85rem', color: 'rgba(18,18,18,0.72)' }}>
                  Verified by <strong>Wildarion by {CONTACT_INFO.parentCompany}</strong> ·{' '}
                  {CONTACT_INFO.udyamNumber}
                </p>

                <button
                  type="button"
                  onClick={() => handleCopyQrLink(result.id)}
                  className="btn btn--papaye btn--sm"
                >
                  <span>{copied ? '✓ QR Link Copied' : 'Copy QR Verification Link'}</span>
                </button>
              </div>
            </motion.article>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
