import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { CONTACT_INFO, getWhatsAppUrl } from '../data/wildarion';
import { animateSplitHeading } from '../utils/scroll';

const CONTACT_TAPE = [
  'Vellore HQ',
  'Global Delivery',
  'AI & Software',
  'Mobile & Web',
  'WhatsApp Direct',
  'Let’s Talk',
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[0-9\s\-()]{7,20}$/;

type FieldKey = 'name' | 'email' | 'phone' | 'message';

export const ContactSection: React.FC = () => {
  const rootRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const splitRef = useRef<HTMLHeadingElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const planeRef = useRef<HTMLElement>(null);
  const mountTime = useRef(Date.now());

  const [values, setValues] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    botField: '',
  });
  const [touched, setTouched] = useState<Record<FieldKey, boolean>>({
    name: false,
    email: false,
    phone: false,
    message: false,
  });
  const [errors, setErrors] = useState<Record<FieldKey, string>>({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'sent'>('idle');
  const [toast, setToast] = useState<{ type: 'error' | 'success'; title: string; msg: string } | null>(
    null
  );

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      if (trackRef.current) {
        gsap.fromTo(
          trackRef.current,
          { xPercent: 0 },
          { xPercent: -50, duration: 40, ease: 'none', repeat: -1 }
        );
      }
      animateSplitHeading(splitRef.current);

      gsap.from('.contact__list li, .form > .field', {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.06,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.contact__grid', start: 'top 85%', once: true },
      });

      if (btnRef.current) {
        gsap.fromTo(
          btnRef.current,
          { y: 26, scale: 0.92, autoAlpha: 0 },
          {
            y: 0,
            scale: 1,
            autoAlpha: 1,
            duration: 0.8,
            ease: 'back.out(1.7)',
            clearProps: 'transform,opacity,visibility',
            scrollTrigger: { trigger: btnRef.current, start: 'top 95%', once: true },
          }
        );
      }
    }, root);

    return () => ctx.revert();
  }, []);

  const showToast = (type: 'error' | 'success', title: string, msg: string) => {
    setToast({ type, title, msg });
    window.setTimeout(() => setToast(null), 4500);
  };

  const validateField = (key: FieldKey, nextVals = values): string => {
    const val = nextVals[key];
    let err = '';
    if (key === 'name') {
      const t = val.trim();
      if (!t) err = 'Please enter your name.';
      else if (t.length < 2) err = 'Name must be at least 2 characters.';
    } else if (key === 'email') {
      const t = val.trim();
      if (!t) err = 'Please enter your email.';
      else if (!EMAIL_RE.test(t)) err = 'That email doesn’t look right.';
    } else if (key === 'phone') {
      const t = val.trim();
      if (t && !PHONE_RE.test(t)) err = 'Use digits, spaces, + ( ) or - (7–20 characters).';
    } else if (key === 'message') {
      const t = val.trim();
      if (!t) err = 'Please tell us about your project.';
      else if (t.length < 10) err = `A little more detail please (${10 - t.length} more characters).`;
    }
    setErrors((prev) => ({ ...prev, [key]: err }));
    return err;
  };

  const handleChange = (key: FieldKey, val: string) => {
    const next = { ...values, [key]: val };
    setValues(next);
    if (touched[key]) validateField(key, next);
  };

  const handleBlur = (key: FieldKey) => {
    setTouched((prev) => ({ ...prev, [key]: true }));
    validateField(key);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ name: true, email: true, phone: true, message: true });

    const allErrs = (['name', 'email', 'phone', 'message'] as FieldKey[]).map((k) =>
      validateField(k)
    );
    if (allErrs.some(Boolean)) {
      showToast('error', 'Check the form', 'Some fields need your attention.');
      gsap.fromTo('.form .is-error', { x: -8 }, { x: 0, duration: 0.45, ease: 'elastic.out(1, 0.3)' });
      if (btnRef.current) {
        gsap.fromTo(btnRef.current, { x: -10 }, { x: 0, duration: 0.55, ease: 'elastic.out(1, 0.25)' });
      }
      return;
    }

    if (values.botField && Date.now() - mountTime.current < 3000) return;

    const clean = (s: string, max: number) =>
      s
        .replace(/[<>]/g, '')
        .replace(/[\u0000-\u001F\u007F]/g, ' ')
        .trim()
        .slice(0, max);

    const payload = [
      '*New Project Inquiry — Wildarion Technologies*',
      `*Name:* ${clean(values.name, 80)}`,
      `*Email:* ${clean(values.email, 120)}`,
      values.phone.trim() ? `*Phone:* ${clean(values.phone, 24)}` : null,
      `*Project Details:* ${clean(values.message, 1000)}`,
    ]
      .filter(Boolean)
      .join('\n');

    const waUrl = getWhatsAppUrl(payload);
    window.open(waUrl, '_blank', 'noopener,noreferrer');

    setStatus('sent');
    if (planeRef.current) {
      gsap
        .timeline()
        .to(planeRef.current, { x: 60, y: -45, rotate: -20, opacity: 0, duration: 0.5, ease: 'power2.in' })
        .set(planeRef.current, { x: -35, y: 18, rotate: 0 })
        .to(planeRef.current, { x: 0, y: 0, opacity: 1, duration: 0.45, ease: 'power3.out' }, '+=1.1');
    }

    showToast(
      'success',
      'Opening WhatsApp',
      `Thanks ${clean(values.name, 40).split(' ')[0]}! Sending your brief to ${CONTACT_INFO.whatsapp}.`
    );

    window.setTimeout(() => setStatus('idle'), 3000);
    setValues({ name: '', email: '', phone: '', message: '', botField: '' });
    setTouched({ name: false, email: false, phone: false, message: false });
    setErrors({ name: '', email: '', phone: '', message: '' });
  };

  const fieldCls = (k: FieldKey) =>
    `field ${touched[k] && errors[k] ? 'is-error' : touched[k] && !errors[k] && values[k] ? 'is-ok' : ''}`;

  const repeatedTape = [...CONTACT_TAPE, ...CONTACT_TAPE, ...CONTACT_TAPE, ...CONTACT_TAPE];

  return (
    <section className="contact" id="contact" ref={rootRef}>
      <div className="tape tape--accent contact-tape" aria-hidden="true">
        <div className="tape__track" ref={trackRef}>
          {repeatedTape.map((item, i) => (
            <span key={i}>
              {item} <i className="fa-solid fa-arrow-right" />
            </span>
          ))}
        </div>
      </div>

      <p className="label">
        <i className="fa-solid fa-paper-plane" aria-hidden="true" /> 07 · Contact
      </p>

      <h2 className="contact__big split" ref={splitRef}>
        Let’s build
        <br />
        something <span className="accent">next.</span>
      </h2>

      <div className="contact__grid">
        <div>
          <ul className="contact__list">
            <li>
              <i className="fa-brands fa-whatsapp" aria-hidden="true" />
              <a
                href={getWhatsAppUrl('Hi Wildarion Technologies! I have a project inquiry.')}
                target="_blank"
                rel="noopener noreferrer"
              >
                {CONTACT_INFO.whatsapp} · Official WhatsApp
              </a>
            </li>
            <li>
              <i className="fa-solid fa-envelope" aria-hidden="true" />
              <a href={`mailto:${CONTACT_INFO.email}`}>{CONTACT_INFO.email}</a>
            </li>
            <li>
              <i className="fa-solid fa-location-dot" aria-hidden="true" />
              <span>{CONTACT_INFO.address}</span>
            </li>
            <li>
              <i className="fa-solid fa-id-card" aria-hidden="true" />
              <span>
                Owned by {CONTACT_INFO.parentCompany} · {CONTACT_INFO.udyamNumber}
              </span>
            </li>
            <li>
              <i className="fa-brands fa-github" aria-hidden="true" />
              <a
                href="https://github.com/Wildarion-Technologies"
                target="_blank"
                rel="noopener noreferrer"
              >
                github.com/Wildarion-Technologies
              </a>
            </li>
          </ul>

          <div className="contact__qr">
            <img src={CONTACT_INFO.qrImage} alt="Scan for Wildarion Vellore HQ location" />
            <div>
              <strong style={{ display: 'block', fontSize: '15px' }}>Scan for Vellore HQ</strong>
              <span style={{ fontSize: '13px', color: 'var(--muted)' }}>
                Velapadi, Vellore · Tamil Nadu 632001
              </span>
            </div>
          </div>
        </div>

        <form className="form" noValidate onSubmit={handleSubmit}>
          <input
            type="text"
            className="form__hp"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            value={values.botField}
            onChange={(e) => setValues((p) => ({ ...p, botField: e.target.value }))}
          />

          <div className={fieldCls('name')}>
            <label htmlFor="f-name">
              Name <b>*</b>
            </label>
            <div className="field__box">
              <i className="fa-solid fa-user" aria-hidden="true" />
              <input
                id="f-name"
                type="text"
                maxLength={60}
                autoComplete="name"
                placeholder="Your full name"
                value={values.name}
                onChange={(e) => handleChange('name', e.target.value)}
                onBlur={() => handleBlur('name')}
              />
            </div>
            {touched.name && errors.name && (
              <p className="field__err">
                <i className="fa-solid fa-circle-exclamation" aria-hidden="true" /> {errors.name}
              </p>
            )}
          </div>

          <div className={fieldCls('email')}>
            <label htmlFor="f-email">
              Email <b>*</b>
            </label>
            <div className="field__box">
              <i className="fa-solid fa-envelope" aria-hidden="true" />
              <input
                id="f-email"
                type="email"
                maxLength={120}
                autoComplete="email"
                placeholder="you@company.com"
                value={values.email}
                onChange={(e) => handleChange('email', e.target.value)}
                onBlur={() => handleBlur('email')}
              />
            </div>
            {touched.email && errors.email && (
              <p className="field__err">
                <i className="fa-solid fa-circle-exclamation" aria-hidden="true" /> {errors.email}
              </p>
            )}
          </div>

          <div className={fieldCls('phone')}>
            <label htmlFor="f-phone">
              Phone <span>(optional)</span>
            </label>
            <div className="field__box">
              <i className="fa-solid fa-phone" aria-hidden="true" />
              <input
                id="f-phone"
                type="tel"
                maxLength={24}
                autoComplete="tel"
                placeholder="+91 …"
                value={values.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                onBlur={() => handleBlur('phone')}
              />
            </div>
            {touched.phone && errors.phone && (
              <p className="field__err">
                <i className="fa-solid fa-circle-exclamation" aria-hidden="true" /> {errors.phone}
              </p>
            )}
          </div>

          <div className={fieldCls('message')}>
            <label htmlFor="f-message">
              Project Brief <b>*</b>
            </label>
            <div className="field__box field__box--area">
              <i className="fa-solid fa-comment-dots" aria-hidden="true" />
              <textarea
                id="f-message"
                rows={4}
                maxLength={1000}
                placeholder="Tell us about your AI, mobile, or web project…"
                value={values.message}
                onChange={(e) => handleChange('message', e.target.value)}
                onBlur={() => handleBlur('message')}
              />
            </div>
            <div className="field__foot">
              {touched.message && errors.message ? (
                <p className="field__err">
                  <i className="fa-solid fa-circle-exclamation" aria-hidden="true" />{' '}
                  {errors.message}
                </p>
              ) : (
                <span />
              )}
              <span className="field__count">{values.message.length}/1000</span>
            </div>
          </div>

          <button
            ref={btnRef}
            type="submit"
            className={`send-btn ${status === 'sent' ? 'is-sent' : ''}`}
          >
            <span className="send-btn__shine" aria-hidden="true" />
            <span className="send-btn__label">
              {status === 'sent' ? 'Sent to WhatsApp!' : 'Send via WhatsApp'}
            </span>
            <span className="send-btn__icon">
              <i
                ref={planeRef}
                className={status === 'sent' ? 'fa-solid fa-check' : 'fa-solid fa-paper-plane'}
                aria-hidden="true"
              />
            </span>
          </button>
        </form>
      </div>

      {toast && (
        <div className="wx-toast-stack" role="status" aria-live="polite">
          <div className={`wx-toast ${toast.type === 'success' ? 'wx-toast--success' : ''}`}>
            <span className="wx-toast__icon">
              <i
                className={
                  toast.type === 'success' ? 'fa-solid fa-check' : 'fa-solid fa-exclamation'
                }
                aria-hidden="true"
              />
            </span>
            <div>
              <div className="wx-toast__title">{toast.title}</div>
              <div className="wx-toast__msg">{toast.msg}</div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
