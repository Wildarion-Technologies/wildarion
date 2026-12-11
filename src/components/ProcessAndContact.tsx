import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CONTACT_INFO, FAQ_ITEMS, getWhatsAppUrl, PROCESS_STEPS } from '../data/wildarion';
import { ArrowRightIcon, BITWIP_EASE, MagneticButton, Reveal } from './MotionPrimitives';
import { useLiveClock } from './Navbar';

export const ProcessAndContact: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [contactMode, setContactMode] = useState<'whatsapp' | 'email' | 'calendly'>('whatsapp');
  const [submitted, setSubmitted] = useState(false);
  const [lastWaUrl, setLastWaUrl] = useState('');
  const [formError, setFormError] = useState('');
  const [lastSubmitAt, setLastSubmitAt] = useState(0);
  const [form, setForm] = useState({ name: '', email: '', phone: '', details: '' });
  const velloreTime = useLiveClock('Asia/Kolkata');

  const sanitize = (val: string, maxLen: number) =>
    val
      .replace(/[<>]/g, '')
      .replace(/[\u0000-\u001F\u007F]/g, ' ')
      .trim()
      .slice(0, maxLen);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    const now = Date.now();
    if (now - lastSubmitAt < 15000) {
      setFormError('Please wait a few seconds before sending another request.');
      return;
    }

    const name = sanitize(form.name, 80);
    const email = sanitize(form.email, 120);
    const phone = sanitize(form.phone, 24);
    const details = sanitize(form.details, 1000);

    if (name.length < 2) {
      setFormError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (phone && !/^[+\d\s()-]{7,24}$/.test(phone)) {
      setFormError('Please enter a valid phone number.');
      return;
    }
    if (details.length < 5) {
      setFormError('Please share a brief summary of your project.');
      return;
    }

    if (contactMode === 'email') {
      const subject = `Project Inquiry from ${name} — Wildarion Technologies`;
      const body = [
        `Name: ${name}`,
        `Email: ${email}`,
        phone ? `Phone: ${phone}` : null,
        ``,
        `Project Details:`,
        details,
      ]
        .filter((v) => v !== null)
        .join('\n');
      const mailtoUrl = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`;
      setLastSubmitAt(now);
      setLastWaUrl(mailtoUrl);
      setSubmitted(true);
      window.location.href = mailtoUrl;
      return;
    }

    const message = [
      `*New Project Request — Wildarion Technologies*`,
      `*Name:* ${name}`,
      `*Email:* ${email}`,
      phone ? `*Phone:* ${phone}` : null,
      `*Project Details:* ${details}`,
    ]
      .filter(Boolean)
      .join('\n');

    const waUrl = getWhatsAppUrl(message);
    setLastSubmitAt(now);
    setLastWaUrl(waUrl);
    setSubmitted(true);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      {/* 05 Process & Vellore HQ (Dark) */}
      <section className="sec noir-top" id="process" aria-labelledby="t-process">
        <div className="wrap">
          <header className="head">
            <p className="head__k label">
              <span className="head__n">05</span> Process &amp; Vellore HQ
            </p>
            <Reveal>
              <h2 className="head__t" id="t-process">
                From idea to <span className="baila">impact</span>
                <span className="etoile" aria-hidden="true" />
              </h2>
            </Reveal>
          </header>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: '20px',
              marginBottom: 'clamp(56px, 7vw, 96px)',
            }}
          >
            {PROCESS_STEPS.map((s, idx) => (
              <Reveal key={s.step} delay={idx * 0.06}>
                <article
                  style={{
                    height: '100%',
                    padding: '28px',
                    borderRadius: 'var(--r)',
                    background: 'var(--ink)',
                    border: '1px solid var(--line)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '18px',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}
                  >
                    <span className="label" style={{ color: 'var(--papaye)' }}>
                      Step {s.step}
                    </span>
                    <span className={`forme ${s.shape}`} style={{ width: '20px', height: '20px' }} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: 'var(--t-h4)', fontWeight: 800, marginBottom: '10px' }}>
                      {s.title}
                    </h3>
                    <p style={{ color: 'var(--txt-2)', fontSize: '0.95rem' }}>{s.description}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Vellore HQ Card */}
          <Reveal>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '32px',
                alignItems: 'center',
                padding: 'clamp(24px, 4vw, 48px)',
                borderRadius: 'var(--r)',
                background: 'var(--ink-2)',
                border: '1px solid var(--line)',
              }}
            >
              <div>
                <p className="label" style={{ color: 'var(--papaye)', marginBottom: '12px' }}>
                  Rooted in Vellore · Local Time {velloreTime} IST
                </p>
                <h3 style={{ fontSize: 'var(--t-h3)', fontWeight: 800, marginBottom: '8px' }}>
                  {CONTACT_INFO.brand}
                </h3>
                <p className="label" style={{ color: 'var(--vert)', marginBottom: '14px' }}>
                  Owned by {CONTACT_INFO.parentCompany} · {CONTACT_INFO.udyamNumber}
                </p>
                <p style={{ color: 'var(--txt-2)', maxWidth: '48ch', marginBottom: '20px' }}>
                  Registered B2B Services &amp; Software Enterprise ({CONTACT_INFO.enterpriseCategory})
                  combining local engineering talent in Vellore with global delivery.
                </p>
                <p className="label" style={{ color: 'var(--txt-3)', lineHeight: 1.6 }}>
                  {CONTACT_INFO.address}
                </p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '24px', justifySelf: 'end' }}>
                <div
                  style={{
                    width: '132px',
                    height: '132px',
                    padding: '10px',
                    borderRadius: '18px',
                    background: '#ffffff',
                    flexShrink: 0,
                  }}
                >
                  <img
                    src={CONTACT_INFO.qrImage}
                    alt="Wildarion Technologies Vellore Location QR"
                    style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                  />
                </div>
                <div>
                  <p style={{ fontWeight: 700, marginBottom: '6px' }}>Scan for Location</p>
                  <p style={{ fontSize: '0.85rem', color: 'var(--txt-3)' }}>
                    Velapadi, Vellore
                    <br />
                    Tamil Nadu, India
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 08 FAQ (Paper) */}
      <section
        className="sec papier feuille-top"
        id="faq"
        aria-labelledby="t-faq"
      >
        <div className="wrap">
          <header className="head">
            <p className="head__k label">
              <span className="head__n">08</span> FAQ
            </p>
            <Reveal>
              <h2 className="head__t" id="t-faq">
                Frequently asked <span className="baila">questions</span>
                <span className="etoile" aria-hidden="true" />
              </h2>
            </Reveal>
          </header>

          <div className="faq__list">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div className="faq__item" key={item.q}>
                  <button
                    type="button"
                    className="faq__q"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    <span>{item.q}</span>
                    <span
                      style={{
                        fontSize: '1.5rem',
                        transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                        transition: 'transform 0.35s var(--ease)',
                        color: 'var(--papaye-ink)',
                      }}
                    >
                      +
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: BITWIP_EASE }}
                        style={{ overflow: 'hidden' }}
                      >
                        <p className="faq__a">{item.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 09 CTA & WhatsApp Request Form (Dark) */}
      <section className="sec noir-top" id="contact" aria-labelledby="t-cta">
        <div className="wrap">
          <header className="head">
            <p className="head__k label">
              <span className="head__n">09</span> Let’s Talk on WhatsApp
            </p>
            <Reveal>
              <h2 className="head__t" id="t-cta">
                What will we <span className="baila">build</span> together?
                <span className="etoile" aria-hidden="true" />
              </h2>
            </Reveal>
          </header>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: 'clamp(32px, 5vw, 72px)',
              alignItems: 'start',
            }}
          >
            {/* Contact Info */}
            <div style={{ display: 'grid', gap: '28px' }}>
              <p style={{ fontSize: 'var(--t-lead)', color: 'var(--txt-2)', maxWidth: '42ch' }}>
                All project requests and messages go directly to our official WhatsApp line (
                <strong>{CONTACT_INFO.whatsapp}</strong>) for instant response from our Vellore team.
              </p>

              <div
                style={{
                  display: 'grid',
                  gap: '18px',
                  paddingTop: '12px',
                  borderTop: '1px solid var(--line)',
                }}
              >
                <div>
                  <span
                    className="label"
                    style={{ color: 'var(--txt-3)', display: 'block', marginBottom: '6px' }}
                  >
                    Official WhatsApp &amp; Direct Line
                  </span>
                  <a
                    className="lnk"
                    href={getWhatsAppUrl('Hi Wildarion Team! I would like to discuss a project.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-verbe="WhatsApp"
                    style={{ color: 'var(--vert)', fontSize: '1.15rem' }}
                  >
                    {CONTACT_INFO.whatsapp} (Message on WhatsApp)
                    <ArrowRightIcon />
                  </a>
                </div>

                <div>
                  <span
                    className="label"
                    style={{ color: 'var(--txt-3)', display: 'block', marginBottom: '4px' }}
                  >
                    Email
                  </span>
                  <a className="lnk" href={`mailto:${CONTACT_INFO.email}`} data-verbe="Email us">
                    {CONTACT_INFO.email}
                    <ArrowRightIcon />
                  </a>
                </div>

                <div>
                  <span
                    className="label"
                    style={{ color: 'var(--txt-3)', display: 'block', marginBottom: '4px' }}
                  >
                    Calendly · Discovery Call
                  </span>
                  <a
                    className="lnk"
                    href={CONTACT_INFO.calendly}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-verbe="Book call"
                    style={{ color: 'var(--papaye)' }}
                  >
                    Schedule a 30-min call on Calendly
                    <ArrowRightIcon />
                  </a>
                </div>

                <div>
                  <span
                    className="label"
                    style={{ color: 'var(--txt-3)', display: 'block', marginBottom: '4px' }}
                  >
                    Visit Us
                  </span>
                  <p style={{ color: 'var(--txt-2)' }}>{CONTACT_INFO.address}</p>
                </div>
              </div>
            </div>

            {/* Form / Email / Calendly Switcher in Bitwip Theme */}
            <div
              style={{
                padding: 'clamp(24px, 3.5vw, 40px)',
                borderRadius: 'var(--r)',
                background: 'var(--ink)',
                border: '1px solid var(--line)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '8px',
                  marginBottom: '22px',
                }}
                role="tablist"
                aria-label="Contact channel"
              >
                {[
                  { id: 'whatsapp', label: 'WhatsApp' },
                  { id: 'email', label: 'Email' },
                  { id: 'calendly', label: 'Calendly Call' },
                ].map((tab) => {
                  const active = contactMode === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => {
                        setContactMode(tab.id as 'whatsapp' | 'email' | 'calendly');
                        setSubmitted(false);
                        setFormError('');
                      }}
                      style={{
                        padding: '8px 16px',
                        borderRadius: 'var(--pill)',
                        fontSize: '0.8125rem',
                        fontWeight: 700,
                        background: active ? 'var(--papaye)' : 'transparent',
                        color: active ? 'var(--encre)' : 'var(--txt-2)',
                        border: active ? '1px solid var(--papaye)' : '1px solid var(--line-2)',
                        transition: 'all 0.25s var(--ease)',
                      }}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {contactMode === 'calendly' ? (
                <div style={{ display: 'grid', gap: '18px' }}>
                  <p className="label" style={{ color: 'var(--papaye)' }}>
                    Calendly · 30-Minute Discovery Session
                  </p>
                  <h3 style={{ fontSize: 'var(--t-h3)', fontWeight: 800 }}>
                    Pick a time with Wildarion Technologies
                  </h3>
                  <p style={{ color: 'var(--txt-2)', lineHeight: 1.6 }}>
                    Meet directly with our founder &amp; engineering leads in Vellore to scope your
                    AI platform, web application, or mobile app.
                  </p>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                      gap: '10px',
                    }}
                  >
                    {[
                      { label: 'Duration', val: '30 Minutes' },
                      { label: 'Format', val: 'Google Meet / Call' },
                      { label: 'Availability', val: 'Mon – Sat · IST' },
                    ].map((b) => (
                      <div
                        key={b.label}
                        style={{
                          padding: '12px 14px',
                          borderRadius: '12px',
                          background: 'var(--ink-2)',
                          border: '1px solid var(--line)',
                        }}
                      >
                        <span
                          className="label"
                          style={{ display: 'block', color: 'var(--txt-3)', marginBottom: '4px' }}
                        >
                          {b.label}
                        </span>
                        <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>{b.val}</span>
                      </div>
                    ))}
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '6px' }}>
                    <a href={CONTACT_INFO.calendly} target="_blank" rel="noopener noreferrer">
                      <MagneticButton variant="papaye" verbe="Calendly">
                        Book on Calendly
                      </MagneticButton>
                    </a>
                    <a href={`mailto:${CONTACT_INFO.email}`}>
                      <MagneticButton variant="ligne" size="sm" verbe="Email">
                        Email Instead
                      </MagneticButton>
                    </a>
                  </div>
                </div>
              ) : submitted ? (
                <div style={{ display: 'grid', gap: '16px' }}>
                  <p className="label" style={{ color: 'var(--vert)' }}>
                    {contactMode === 'email'
                      ? `✓ Email Draft Ready (${CONTACT_INFO.email})`
                      : '✓ Ready in WhatsApp (+91 94459 30434)'}
                  </p>
                  <h3 style={{ fontSize: 'var(--t-h3)', fontWeight: 800 }}>
                    {contactMode === 'email'
                      ? 'Your email inquiry has been prepared.'
                      : 'Your request has been prepared for WhatsApp.'}
                  </h3>
                  <p style={{ color: 'var(--txt-2)' }}>
                    {contactMode === 'email'
                      ? `If your mail app did not open automatically, click below to email ${CONTACT_INFO.email}.`
                      : `If WhatsApp did not open automatically, click below to send your brief directly to ${CONTACT_INFO.whatsapp}.`}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                    <a href={lastWaUrl} target="_blank" rel="noopener noreferrer">
                      <MagneticButton variant="papaye" size="sm" verbe="Open">
                        {contactMode === 'email' ? 'Open Mail App' : 'Open in WhatsApp'}
                      </MagneticButton>
                    </a>
                    <MagneticButton
                      variant="ligne"
                      size="sm"
                      onClick={() => {
                        setSubmitted(false);
                        setForm({ name: '', email: '', phone: '', details: '' });
                      }}
                    >
                      Send Another Request
                    </MagneticButton>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '16px' }}>
                  {[
                    { key: 'name', label: 'Your Name *', type: 'text', required: true },
                    { key: 'email', label: 'Email Address *', type: 'email', required: true },
                    { key: 'phone', label: 'Phone / WhatsApp Number', type: 'tel', required: false },
                  ].map((f) => (
                    <label key={f.key} style={{ display: 'grid', gap: '6px' }}>
                      <span className="label" style={{ color: 'var(--txt-3)' }}>
                        {f.label}
                      </span>
                      <input
                        type={f.type}
                        required={f.required}
                        value={form[f.key as keyof typeof form]}
                        onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                        style={{
                          padding: '14px 16px',
                          borderRadius: '12px',
                          background: 'var(--ink-2)',
                          border: '1px solid var(--line)',
                          color: '#ffffff',
                          font: 'inherit',
                        }}
                      />
                    </label>
                  ))}

                  <label style={{ display: 'grid', gap: '6px' }}>
                    <span className="label" style={{ color: 'var(--txt-3)' }}>
                      Project Details *
                    </span>
                    <textarea
                      required
                      rows={4}
                      value={form.details}
                      onChange={(e) => setForm({ ...form, details: e.target.value })}
                      style={{
                        padding: '14px 16px',
                        borderRadius: '12px',
                        background: 'var(--ink-2)',
                        border: '1px solid var(--line)',
                        color: '#ffffff',
                        font: 'inherit',
                        resize: 'vertical',
                      }}
                    />
                  </label>

                  {formError && (
                    <p
                      role="alert"
                      style={{ color: 'var(--papaye)', fontSize: '0.875rem', fontWeight: 600 }}
                    >
                      {formError}
                    </p>
                  )}

                  <div style={{ marginTop: '8px' }}>
                    <MagneticButton
                      type="submit"
                      variant="papaye"
                      verbe={contactMode === 'email' ? 'Email' : 'WhatsApp'}
                    >
                      {contactMode === 'email'
                        ? 'Send Request via Email'
                        : 'Send Request via WhatsApp'}
                    </MagneticButton>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="pied">
        <div className="wrap">
          <div className="pied__grid">
            <div>
              <a className="nav__logo" href="#hh" style={{ marginBottom: '16px' }}>
                <img
                  src="./assets/images/logo.png"
                  alt="Wildarion Technologies"
                  width={36}
                  height={36}
                />
                <span style={{ fontSize: '1.25rem' }}>
                  WILDARION
                  <span className="etoile" style={{ width: '0.5em', height: '0.5em' }} />
                </span>
              </a>
              <p style={{ color: 'var(--txt-2)', maxWidth: '34ch', fontSize: '0.95rem', marginBottom: '20px' }}>
                Engineering Intelligence. Building What’s Next. AI, Software &amp; Digital
                Experiences from Vellore, Tamil Nadu.
              </p>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '8px 14px 8px 8px',
                  borderRadius: '14px',
                  background: '#ffffff',
                  color: 'var(--encre)',
                }}
              >
                <img
                  src="./assets/images/msme-badge.jpg"
                  alt="MSME Registered — Ministry of Micro, Small & Medium Enterprises, Government of India"
                  width={54}
                  height={40}
                  style={{ borderRadius: '8px', objectFit: 'contain' }}
                  loading="lazy"
                />
                <div style={{ lineHeight: 1.25 }}>
                  <span
                    className="label"
                    style={{ display: 'block', fontSize: '0.625rem', color: 'var(--papaye-ink)' }}
                  >
                    Owned by {CONTACT_INFO.parentCompany}
                  </span>
                  <span style={{ fontWeight: 800, fontSize: '0.8125rem', display: 'block' }}>
                    MSME Registered · Govt. of India
                  </span>
                  <span style={{ fontSize: '0.7rem', color: 'rgba(18,18,18,0.68)', fontWeight: 600 }}>
                    {CONTACT_INFO.udyamNumber}
                  </span>
                </div>
              </div>
            </div>

            <div>
              <p className="label" style={{ color: 'var(--txt-3)', marginBottom: '16px' }}>
                Company
              </p>
              <ul style={{ display: 'grid', gap: '10px', fontSize: '0.95rem' }}>
                <li>
                  <a href="#agence">About</a>
                </li>
                <li>
                  <a href="#expertises">Services</a>
                </li>
                <li>
                  <a href="#realisations">Selected Work</a>
                </li>
                <li>
                  <a href="#equipe">Leadership &amp; Team</a>
                </li>
                <li>
                  <a href="#careers">Careers &amp; Internships</a>
                </li>
                <li>
                  <a href="#verify">Verify Certificate</a>
                </li>
              </ul>
            </div>

            <div>
              <p className="label" style={{ color: 'var(--txt-3)', marginBottom: '16px' }}>
                Featured Apps &amp; Sites
              </p>
              <ul style={{ display: 'grid', gap: '10px', fontSize: '0.95rem' }}>
                <li>
                  <a href="https://ceptronteam.netlify.app/" target="_blank" rel="noopener noreferrer">
                    CEPTRON AI
                  </a>
                </li>
                <li>
                  <a href="https://fonsiteam.netlify.app/" target="_blank" rel="noopener noreferrer">
                    FONSI OS
                  </a>
                </li>
                <li>
                  <a
                    href="https://play.google.com/store/apps/details?id=com.parkspace.parkspace"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    PlatzZonr (Google Play)
                  </a>
                </li>
                <li>
                  <a href="https://maxspeed-lift.netlify.app/" target="_blank" rel="noopener noreferrer">
                    MaxSpeed Lift
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="label" style={{ color: 'var(--txt-3)', marginBottom: '16px' }}>
                WhatsApp &amp; Contact
              </p>
              <ul style={{ display: 'grid', gap: '10px', fontSize: '0.95rem', color: 'var(--txt-2)' }}>
                <li>
                  <a
                    href={getWhatsAppUrl('Hi Wildarion Team! I have a project inquiry.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: 'var(--papaye)', fontWeight: 700 }}
                  >
                    WhatsApp: {CONTACT_INFO.whatsapp}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${CONTACT_INFO.email}`}>{CONTACT_INFO.email}</a>
                </li>
                <li>
                  <a
                    href="https://github.com/Wildarion-Technologies"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub · Wildarion-Technologies
                  </a>
                </li>
                <li>
                  <a
                    href="https://wildarion-technologies.github.io/visting-card/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Digital Contact Card
                  </a>
                </li>
                <li>Velapadi, Vellore, TN</li>
              </ul>
            </div>
          </div>

          <div className="pied__bottom">
            <span>
              © {new Date().getFullYear()} Wildarion Technologies · Owned &amp; Operated by{' '}
              <strong>{CONTACT_INFO.parentCompany}</strong> ({CONTACT_INFO.udyamNumber})
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
              <span className="forme forme--sceau forme--lavande" />
              <span className="forme forme--fleur forme--papaye" />
              <span className="forme forme--etoile-huit forme--citron" />
              <span className="forme forme--trefle forme--vert" />
            </span>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Direct Pill -> 94459 30434 */}
      <a
        href={getWhatsAppUrl('Hi Wildarion Technologies! I would like to connect.')}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp +91 94459 30434"
        data-verbe="WhatsApp"
        style={{
          position: 'fixed',
          right: '24px',
          bottom: '24px',
          zIndex: 90,
          display: 'inline-flex',
          alignItems: 'center',
          gap: '10px',
          padding: '12px 18px',
          borderRadius: 'var(--pill)',
          background: 'var(--papaye)',
          color: 'var(--encre)',
          fontWeight: 800,
          fontSize: '0.85rem',
          boxShadow: '0 14px 36px rgba(0,0,0,0.35)',
        }}
      >
        <span>WhatsApp · 94459 30434</span>
      </a>
    </>
  );
};
