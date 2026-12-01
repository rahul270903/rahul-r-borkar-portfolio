import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  contactContent,
  emailjsConfig,
  personalInfo,
  socialLinks,
} from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const SOCIAL_ITEMS = [
  {
    key: 'instagram',
    label: 'Instagram',
    url: socialLinks.instagram,
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    key: 'youtube',
    label: 'YouTube',
    url: socialLinks.youtube,
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
        <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
      </svg>
    ),
  },
  {
    key: 'linkedin',
    label: 'LinkedIn',
    url: socialLinks.linkedin,
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    key: 'github',
    label: 'GitHub',
    url: socialLinks.github,
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
        />
      </svg>
    ),
  },
];

export default function Contact() {
  const [status, setStatus] = useState('idle');
  const sectionRef = useRef(null);
  const formRef = useRef(null);
  const statusTimerRef = useRef(null);

  const activeSocials = SOCIAL_ITEMS.filter((item) => Boolean(item.url && item.url.trim()));

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return undefined;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      const headingEl = sectionEl.querySelector('[data-contact-heading]');
      const infoEls = sectionEl.querySelectorAll('[data-contact-info]');
      const socialEls = sectionEl.querySelectorAll('[data-contact-social]');
      const fieldEls = sectionEl.querySelectorAll('[data-contact-field]');
      const submitEl = sectionEl.querySelector('[data-contact-submit]');

      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: {
          trigger: sectionEl,
          start: 'top 70%',
          once: true,
        },
      });

      if (headingEl) {
        tl.fromTo(headingEl, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.8 }, 0);
      }
      if (infoEls.length > 0) {
        tl.fromTo(
          infoEls,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.12 },
          0.15
        );
      }
      if (socialEls.length > 0) {
        tl.fromTo(
          socialEls,
          { opacity: 0, scale: 0.85, y: 16 },
          { opacity: 1, scale: 1, y: 0, duration: 0.5, stagger: 0.08 },
          0.3
        );
      }
      if (fieldEls.length > 0) {
        tl.fromTo(
          fieldEls,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.08 },
          0.2
        );
      }
      if (submitEl) {
        tl.fromTo(submitEl, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5 }, 0.55);
      }
    }, sectionEl);

    const handleLoad = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener('load', handleLoad);

    return () => {
      window.removeEventListener('load', handleLoad);
      if (statusTimerRef.current) {
        window.clearTimeout(statusTimerRef.current);
      }
      ctx.revert();
    };
  }, []);

  const scheduleStatusReset = () => {
    if (statusTimerRef.current) {
      window.clearTimeout(statusTimerRef.current);
    }
    statusTimerRef.current = window.setTimeout(() => {
      setStatus('idle');
    }, 4000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formRef.current || status === 'sending') return;

    setStatus('sending');

    const { serviceId, templateId, publicKey } = emailjsConfig;
    const isConfigured =
      serviceId &&
      templateId &&
      publicKey &&
      serviceId !== 'YOUR_EMAILJS_SERVICE_ID' &&
      templateId !== 'YOUR_EMAILJS_TEMPLATE_ID' &&
      publicKey !== 'YOUR_EMAILJS_PUBLIC_KEY';

    if (!isConfigured) {
      const data = new FormData(formRef.current);
      const name = String(data.get('user_name') || '');
      const email = String(data.get('user_email') || '');
      const phone = String(data.get('user_phone') || '');
      const subject = String(data.get('subject') || `Portfolio Inquiry from ${name}`);
      const message = String(data.get('message') || '');

      const bodyLines = [
        `From: ${name}`,
        `Email: ${email}`,
        phone ? `Phone: ${phone}` : null,
        '',
        message,
      ]
        .filter((line) => line !== null)
        .join('\n');

      const mailtoUrl = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(bodyLines)}`;

      window.open(mailtoUrl, '_blank', 'noopener,noreferrer');
      setStatus('success');
      formRef.current.reset();
      scheduleStatusReset();
      return;
    }

    try {
      const emailjs = await import('@emailjs/browser');
      await emailjs.sendForm(serviceId, templateId, formRef.current, publicKey);
      setStatus('success');
      formRef.current.reset();
      scheduleStatusReset();
    } catch (error) {
      console.error('Failed to send message via EmailJS:', error);
      setStatus('error');
      scheduleStatusReset();
    }
  };

  const inputClasses =
    'w-full rounded-[10px] border border-transparent bg-[#111] px-4 py-3.5 text-sm text-white placeholder:text-zinc-600 transition-all duration-300 focus:border-white/25 focus:outline-none focus:ring-2 focus:ring-[#CCFF00]/20';

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-hidden bg-[#050505] px-6 py-24 text-white md:px-16 md:py-32"
    >
      {/* Subtle diffused neon-green horizon glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[55vh]"
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 50% 100%, rgba(120, 200, 40, 0.18) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 mx-auto grid max-w-[1400px] grid-cols-1 gap-14 md:grid-cols-[2fr_3fr] md:gap-12 lg:gap-20">
        {/* Left column: Heading, direct contact info, social icons */}
        <div className="flex flex-col justify-between gap-12">
          <div>
            <h2
              data-contact-heading
              className="mb-12 select-none text-[clamp(3rem,9vw,6.5rem)] font-black uppercase leading-[0.9] tracking-tighter"
              style={{ filter: 'drop-shadow(0 20px 40px rgba(0, 0, 0, 0.6))' }}
            >
              <span className="inline-block bg-gradient-to-b from-white via-[#d4d4d8] to-[#52525b] bg-clip-text text-transparent">
                {contactContent.heading}
              </span>
            </h2>

            <div className="space-y-8">
              <div data-contact-info>
                <p className="text-xs uppercase tracking-widest text-[#9CA3AF]">Email:</p>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="mt-1.5 inline-block break-all text-lg font-light tracking-wide text-white transition-colors duration-300 hover:text-[#CCFF00] md:text-xl"
                >
                  {personalInfo.email}
                </a>
              </div>

              {personalInfo.phone ? (
                <div data-contact-info>
                  <p className="text-xs uppercase tracking-widest text-[#9CA3AF]">Phone:</p>
                  <a
                    href={`tel:${personalInfo.phone}`}
                    className="mt-1.5 inline-block text-lg font-light tracking-wide text-white transition-colors duration-300 hover:text-[#CCFF00] md:text-xl"
                  >
                    {personalInfo.phone}
                  </a>
                </div>
              ) : null}
            </div>
          </div>

          {activeSocials.length > 0 ? (
            <div>
              <p
                data-contact-info
                className="mb-4 text-xs uppercase tracking-widest text-[#9CA3AF]"
              >
                {contactContent.followLabel}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                {activeSocials.map((social) => (
                  <a
                    key={social.key}
                    data-contact-social
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-white/25 hover:bg-white/10 hover:shadow-[0_0_20px_rgba(204,255,0,0.2)]"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          ) : null}
        </div>

        {/* Right column: Minimal dark contact form */}
        <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div data-contact-field>
              <label
                htmlFor="user_name"
                className="mb-2 block text-xs font-medium tracking-wider text-[#9CA3AF]"
              >
                Your Name
              </label>
              <input
                id="user_name"
                name="user_name"
                type="text"
                required
                placeholder="Your full name"
                className={inputClasses}
              />
            </div>

            <div data-contact-field>
              <label
                htmlFor="user_email"
                className="mb-2 block text-xs font-medium tracking-wider text-[#9CA3AF]"
              >
                Email address
              </label>
              <input
                id="user_email"
                name="user_email"
                type="email"
                required
                placeholder="Your email address"
                className={inputClasses}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div data-contact-field>
              <label
                htmlFor="user_phone"
                className="mb-2 block text-xs font-medium tracking-wider text-[#9CA3AF]"
              >
                Phone
              </label>
              <input
                id="user_phone"
                name="user_phone"
                type="tel"
                placeholder="Your phone number"
                className={inputClasses}
              />
            </div>

            <div data-contact-field>
              <label
                htmlFor="subject"
                className="mb-2 block text-xs font-medium tracking-wider text-[#9CA3AF]"
              >
                Subject
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                placeholder="Subject"
                className={inputClasses}
              />
            </div>
          </div>

          <div data-contact-field>
            <label
              htmlFor="message"
              className="mb-2 block text-xs font-medium tracking-wider text-[#9CA3AF]"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              required
              placeholder="Write something...."
              className={`${inputClasses} resize-none`}
            />
          </div>

          <div data-contact-submit>
            <button
              type="submit"
              disabled={status === 'sending'}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-[9px] bg-white px-6 py-3.5 text-sm font-semibold text-black transition-colors duration-300 hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status === 'sending' ? (
                <>
                  <svg
                    className="h-4 w-4 animate-spin"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="3"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                    />
                  </svg>
                  <span>Sending...</span>
                </>
              ) : (
                'Send Message'
              )}
            </button>

            <p
              role="status"
              aria-live="polite"
              className={`mt-3 min-h-[1.25rem] text-sm ${
                status === 'success'
                  ? 'text-emerald-400'
                  : status === 'error'
                  ? 'text-rose-400'
                  : 'text-transparent'
              }`}
            >
              {status === 'success'
                ? 'Message sent successfully!'
                : status === 'error'
                ? 'Failed to send message. Please try again.'
                : ''}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
