import React, { useEffect, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { findCertificateById, InternCertificate } from '../data/certificates';
import { CONTACT_INFO, FAQ_ITEMS, getWhatsAppUrl } from '../data/wildarion';

export const VerifyAndFaqSection: React.FC = () => {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<InternCertificate | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const certParam = params.get('cert') || params.get('id');
    if (certParam) {
      setQuery(certParam);
      const found = findCertificateById(certParam);
      setResult(found || null);
      setNotFound(!found);
      setImgError(false);
      const el = document.getElementById('verify');
      if (el) {
        window.setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 400);
      }
    }
  }, []);

  useEffect(() => {
    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(raf);
  }, [openFaq, result, notFound]);

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    const found = findCertificateById(q);
    setResult(found || null);
    setNotFound(!found);
    setImgError(false);
  };

  const handleCopyQrLink = (certId: string) => {
    const url = `${window.location.origin}${window.location.pathname}?cert=${encodeURIComponent(
      certId
    )}#verify`;
    navigator.clipboard?.writeText(url);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="verify-faq" id="verify">
      {/* Left: Internship Certificate Verification Portal */}
      <div className="vf-card">
        <p className="label">
          <i className="fa-solid fa-shield-halved" aria-hidden="true" /> 05 · Credential Portal
        </p>
        <h2 className="vf-card__title">Verify Certificate</h2>
        <p className="vf-card__sub">
          Issued by Wildarion by {CONTACT_INFO.parentCompany} ({CONTACT_INFO.udyamNumber}). Enter an
          exact Certificate ID (e.g. <strong>WLA-INT-2612-SR</strong>).
        </p>

        <form className="vf-search" onSubmit={handleVerify}>
          <div className="field__box">
            <i className="fa-solid fa-qrcode" aria-hidden="true" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="WLA-INT-2612-SR"
              aria-label="Certificate ID"
              maxLength={32}
              style={{ textTransform: 'uppercase' }}
            />
          </div>
          <button type="submit" className="btn btn--accent">
            Verify <i className="fa-solid fa-check" aria-hidden="true" />
          </button>
        </form>

        {notFound && (
          <div className="vf-result">
            <p className="label" style={{ marginBottom: '8px' }}>
              No Matching Credential
            </p>
            <p style={{ fontSize: '14px', color: 'var(--muted)', marginBottom: '12px' }}>
              For privacy, credentials only appear when an exact valid Certificate ID (
              <strong>WLA-INT-XXXX-XX</strong>) is entered.
            </p>
            <a
              className="btn btn--ghost"
              href={getWhatsAppUrl(`Hi Wildarion Team! Please verify certificate ID: ${query}`)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fa-brands fa-whatsapp" aria-hidden="true" /> Verify via WhatsApp
            </a>
          </div>
        )}

        {result && (
          <div className="vf-result">
            <span className="vf-result__badge">
              <i className="fa-solid fa-circle-check" aria-hidden="true" /> Authentic Verified
            </span>
            <h3 style={{ fontFamily: 'var(--display)', fontSize: '30px', lineHeight: 1 }}>
              {result.name}
            </h3>
            <p style={{ fontSize: '14px', color: 'var(--muted)', marginTop: '4px' }}>
              {result.id} · {result.college}
            </p>

            <div className="vf-result__meta">
              <div>
                <span>Domain</span>
                <strong>{result.domain}</strong>
              </div>
              <div>
                <span>Duration</span>
                <strong>
                  {result.duration} · {result.mode}
                </strong>
              </div>
              <div>
                <span>Focus</span>
                <strong>{result.projectTitle}</strong>
              </div>
              <div>
                <span>Issued</span>
                <strong>{result.issueDate}</strong>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              <button
                type="button"
                className="btn btn--accent"
                onClick={() => {
                  setImgError(false);
                  setPreviewOpen(true);
                }}
              >
                <i className="fa-solid fa-eye" aria-hidden="true" /> View Certificate
              </button>
              <button
                type="button"
                className="btn btn--ghost"
                onClick={() => handleCopyQrLink(result.id)}
              >
                <i className="fa-solid fa-link" aria-hidden="true" />{' '}
                {copied ? 'Copied!' : 'Copy QR Link'}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Right: FAQ Accordion */}
      <div className="vf-card">
        <p className="label">
          <i className="fa-solid fa-circle-question" aria-hidden="true" /> 06 · FAQ
        </p>
        <h2 className="vf-card__title">Quick Answers</h2>

        <div className="faq-list">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div className="faq-item" key={item.q}>
                <button
                  type="button"
                  className="faq-btn"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                >
                  <span>{item.q}</span>
                  <i className="fa-solid fa-plus" aria-hidden="true" />
                </button>
                {isOpen && <p className="faq-ans">{item.a}</p>}
              </div>
            );
          })}
        </div>
      </div>

      {previewOpen && result && (
        <div
          className="pm"
          role="dialog"
          aria-modal="true"
          aria-label={`Certificate ${result.id}`}
          onClick={() => setPreviewOpen(false)}
          style={{ background: 'rgba(12,12,12,0.88)', backdropFilter: 'blur(10px)' }}
        >
          <div
            className="pm__panel"
            style={{ gridTemplateColumns: '1fr', maxWidth: '760px' }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="pm__close"
              aria-label="Close certificate preview"
              onClick={() => setPreviewOpen(false)}
            >
              <i className="fa-solid fa-xmark" aria-hidden="true" />
            </button>
            <p className="label" style={{ marginBottom: '6px' }}>
              Official Certificate · {result.id} ({result.name})
            </p>
            {imgError ? (
              <div style={{ padding: '28px', background: 'var(--bg-2)', borderRadius: '16px' }}>
                <p>
                  Digital credential verified for <strong>{result.name}</strong> ({result.id}).
                </p>
              </div>
            ) : (
              <img
                src={result.certificateImage}
                alt={`Internship Certificate — ${result.name}`}
                onError={() => setImgError(true)}
                style={{ width: '100%', maxHeight: '72vh', objectFit: 'contain', borderRadius: '14px' }}
              />
            )}
          </div>
        </div>
      )}
    </section>
  );
};
