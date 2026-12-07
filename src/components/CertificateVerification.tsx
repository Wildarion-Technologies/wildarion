import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { findCertificateById, InternCertificate } from '../data/certificates';
import { CONTACT_INFO, getWhatsAppUrl } from '../data/wildarion';
import { BITWIP_EASE, MagneticButton, Reveal } from './MotionPrimitives';

export const CertificateVerification: React.FC = () => {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<InternCertificate | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [copied, setCopied] = useState(false);
  const [viewCertOpen, setViewCertOpen] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const certParam = params.get('cert') || params.get('id');
    if (certParam) {
      setQuery(certParam);
      const found = findCertificateById(certParam);
      if (found) {
        setResult(found);
        setNotFound(false);
        setImgError(false);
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

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    const found = findCertificateById(q);
    if (found) {
      setResult(found);
      setNotFound(false);
      setImgError(false);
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
            <p style={{ maxWidth: '44ch', color: 'var(--txt-2)' }}>
              Issued by <strong>Wildarion by {CONTACT_INFO.parentCompany}</strong> (
              {CONTACT_INFO.udyamNumber}). Enter your exact Certificate ID (e.g.{' '}
              <strong>WLA-INT-2612-SR</strong>) or scan the QR code on your certificate.
            </p>
          </div>
        </header>

        {/* Exact-ID Search Bar (Private: no public list of other interns) */}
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
            }}
          >
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Enter exact Certificate ID (e.g. WLA-INT-2612-SR)"
              aria-label="Certificate ID"
              maxLength={32}
              style={{
                flex: '1 1 260px',
                padding: '14px 18px',
                borderRadius: 'var(--pill)',
                background: 'var(--ink-2)',
                border: '1px solid var(--line-2)',
                color: '#ffffff',
                font: 'inherit',
                textTransform: 'uppercase',
              }}
            />
            <MagneticButton type="submit" variant="papaye" size="sm" verbe="Verify">
              Verify Certificate
            </MagneticButton>
          </form>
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
                For privacy and security, credentials are only displayed when an exact valid
                Certificate ID is entered (format: <strong>WLA-INT-XXXX-XX</strong>).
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
                  { label: 'Project Focus', value: result.projectTitle },
                  { label: 'Starting Date', value: result.startDate },
                  { label: 'Ending Date', value: result.endDate },
                  { label: 'Total Duration', value: `${result.duration} · ${result.mode}` },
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

              {/* Work Completed During Internship */}
              <div
                style={{
                  padding: '22px 24px',
                  borderRadius: '18px',
                  background: 'var(--blanc)',
                  border: '1px solid rgba(18,18,18,0.08)',
                }}
              >
                <p className="label" style={{ color: 'var(--papaye-ink)', marginBottom: '12px' }}>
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

              {/* Action Buttons: View Certificate + Copy QR Verification Link */}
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

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                  <button
                    type="button"
                    onClick={() => {
                      setImgError(false);
                      setViewCertOpen(true);
                    }}
                    className="btn btn--papaye btn--sm"
                  >
                    <span>View Certificate</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCopyQrLink(result.id)}
                    className="btn btn--ligne btn--sm"
                    style={{ color: 'var(--encre)', borderColor: 'rgba(18,18,18,0.28)' }}
                  >
                    <span>{copied ? '✓ QR Link Copied' : 'Copy QR Link'}</span>
                  </button>
                </div>
              </div>
            </motion.article>
          )}
        </AnimatePresence>
      </div>

      {/* View Certificate Lightbox Modal */}
      <AnimatePresence>
        {viewCertOpen && result && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setViewCertOpen(false)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 260,
              background: 'rgba(18, 20, 20, 0.88)',
              backdropFilter: 'blur(12px)',
              display: 'grid',
              placeItems: 'center',
              padding: 'var(--m)',
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease: BITWIP_EASE }}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: 'min(880px, 100%)',
                borderRadius: 'var(--r)',
                background: 'var(--ink)',
                border: '1px solid var(--line-2)',
                padding: 'clamp(16px, 3vw, 28px)',
                color: '#ffffff',
                display: 'grid',
                gap: '16px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="label" style={{ color: 'var(--papaye)' }}>
                  Official Certificate · {result.id} ({result.name})
                </span>
                <button
                  type="button"
                  onClick={() => setViewCertOpen(false)}
                  aria-label="Close certificate view"
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    border: '1px solid var(--line-2)',
                    display: 'grid',
                    placeItems: 'center',
                  }}
                >
                  ✕
                </button>
              </div>

              {imgError ? (
                <div
                  style={{
                    padding: '40px 24px',
                    borderRadius: '14px',
                    background: 'var(--ink-2)',
                    textAlign: 'center',
                    display: 'grid',
                    gap: '10px',
                  }}
                >
                  <p className="label" style={{ color: 'var(--papaye)' }}>
                    Digital Record Verified ({result.id})
                  </p>
                  <p style={{ color: 'var(--txt-2)', fontSize: '0.95rem' }}>
                    The certificate scan for <strong>{result.name}</strong> has not been uploaded
                    to <code>public/assets/certificates/{result.id}.jpg</code> yet.
                  </p>
                </div>
              ) : (
                <div style={{ borderRadius: '12px', overflow: 'hidden', background: '#ffffff' }}>
                  <img
                    src={result.certificateImage}
                    alt={`Internship Certificate — ${result.name} (${result.id})`}
                    onError={() => setImgError(true)}
                    style={{ width: '100%', height: 'auto', maxHeight: '72vh', objectFit: 'contain' }}
                  />
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
