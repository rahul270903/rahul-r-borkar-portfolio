import { Fragment } from 'react';
import {
  academy,
  footerContent,
  personalInfo,
  socialLinks,
} from '../data/portfolioData';

// Load the footer background image dynamically; falls back to CSS glow if missing
const footerImages = import.meta.glob('../assets/footer/footer-bg.*', {
  eager: true,
  import: 'default',
});
const footerBg = Object.values(footerImages)[0];

const SOCIAL_ITEMS = [
  { label: 'Instagram', url: socialLinks.instagram },
  { label: 'YouTube', url: socialLinks.youtube },
  { label: 'LinkedIn', url: socialLinks.linkedin },
  { label: 'GitHub', url: socialLinks.github },
];

const currentYear = new Date().getFullYear();

export default function Footer() {
  const activeSocials = SOCIAL_ITEMS.filter((item) => Boolean(item.url && item.url.trim()));

  const backgroundStyle = footerBg
    ? {
        backgroundImage: `url("${footerBg}")`,
        backgroundPosition: 'center bottom',
        backgroundSize: '160%',
        backgroundRepeat: 'no-repeat',
      }
    : {
        backgroundImage:
          'radial-gradient(ellipse 70% 55% at 50% 100%, rgba(120, 220, 40, 0.35) 0%, transparent 70%)',
        backgroundPosition: 'center bottom',
        backgroundRepeat: 'no-repeat',
      };

  return (
    <footer
      style={backgroundStyle}
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-black px-6 pt-24 pb-10 text-white md:px-16 md:pt-32 md:pb-12"
    >
      {/* Black gradient overlay keeping upper area dark and bottom text readable */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black via-black/70 to-black/55"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-between gap-16">
        {/* Top two-column content */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:items-start">
          {/* Left: Connect label, email, navigation links */}
          <div>
            <p className="mb-3 text-xs uppercase tracking-widest text-[#9CA3AF]">
              {footerContent.connectLabel}
            </p>
            <a
              href={`mailto:${personalInfo.email}`}
              className="inline-block break-words text-[clamp(1.1rem,4.5vw,3rem)] font-semibold leading-tight tracking-tight text-gray-200 transition-colors duration-300 hover:text-[#CCFF00]"
            >
              {personalInfo.email}
            </a>

            <nav
              aria-label="Footer navigation"
              className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-[#9CA3AF]"
            >
              {footerContent.navLinks.map((link, idx) => (
                <Fragment key={link.href}>
                  {idx > 0 ? (
                    <span aria-hidden="true" className="text-zinc-600">
                      ·
                    </span>
                  ) : null}
                  <a
                    href={link.href}
                    className="transition-colors duration-300 hover:text-white"
                  >
                    {link.label}
                  </a>
                </Fragment>
              ))}
            </nav>
          </div>

          {/* Right: CTA heading, description, pill button */}
          <div className="flex flex-col items-start md:items-end md:text-right">
            <h2 className="text-2xl font-semibold tracking-tight text-white md:text-4xl">
              {footerContent.ctaHeading}
            </h2>
            <p className="mt-3 max-w-md text-sm font-light leading-relaxed text-[#9CA3AF] md:text-base">
              {footerContent.ctaText}
            </p>
            <a
              href="#contact"
              className="mt-6 inline-flex items-center justify-center rounded-full bg-white px-7 py-3 text-sm font-medium text-black transition-all duration-300 hover:scale-[1.03] hover:bg-zinc-200"
            >
              {footerContent.ctaLabel}
            </a>
          </div>
        </div>

        {/* Social links row */}
        {activeSocials.length > 0 ? (
          <div className="flex flex-wrap items-center justify-between gap-6 border-t border-white/10 pt-8">
            {activeSocials.map((social) => (
              <a
                key={social.label}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium uppercase tracking-widest text-gray-300 transition-colors duration-300 hover:text-white md:text-base"
              >
                {social.label}
              </a>
            ))}
          </div>
        ) : null}

        {/* Huge brand typography focal point */}
        <div className="py-4 text-center md:py-8">
          <p className="select-none text-[clamp(2.25rem,10.2vw,12rem)] font-bold uppercase leading-[0.9] tracking-tighter text-white md:whitespace-nowrap">
            {personalInfo.brandName.toUpperCase()}
          </p>
        </div>

        {/* Minimal bottom row */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#9CA3AF] sm:flex-row sm:items-center">
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>
              © {currentYear} {personalInfo.name}. All Rights Reserved.
            </span>
            <span aria-hidden="true" className="text-zinc-700">
              ·
            </span>
            <span>
              Trained at{' '}
              <a
                href={academy.url}
                target="_blank"
                rel="noopener"
                className="underline decoration-white/30 underline-offset-4 transition-colors duration-300 hover:text-white"
              >
                {academy.name}
              </a>
            </span>
          </p>

          <div className="flex items-center gap-6">
            <a href="#home" className="transition-colors duration-300 hover:text-white">
              Privacy policy
            </a>
            <a href="#home" className="transition-colors duration-300 hover:text-white">
              Terms and conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
