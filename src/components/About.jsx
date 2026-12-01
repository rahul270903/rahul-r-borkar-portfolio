import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { aboutContent, personalInfo, skillRows } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

// Load the about portrait dynamically; returns undefined if missing
const aboutImages = import.meta.glob('../assets/about/about-portrait.*', {
  eager: true,
  import: 'default',
});
const aboutPortrait = Object.values(aboutImages)[0];

const highlightSet = new Set(aboutContent.highlights.map((item) => item.toLowerCase()));

export default function About() {
  const sectionRef = useRef(null);
  const mobileHeadingRef = useRef(null);
  const desktopHeadingRef = useRef(null);
  const cardRef = useRef(null);

  const words = aboutContent.paragraph.split(/\s+/).filter(Boolean);
  const visibleSkillRows = skillRows.slice(0, 4);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const mobileHeadingEl = mobileHeadingRef.current;
    const desktopHeadingEl = desktopHeadingRef.current;
    const cardEl = cardRef.current;

    if (!sectionEl || !cardEl) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const wordEls = cardEl.querySelectorAll('[data-word]');

    if (prefersReducedMotion) {
      wordEls.forEach((el) => {
        el.style.color = el.dataset.highlight ? '#ffffff' : '#d4d4d8';
        el.style.opacity = '1';
      });
      return undefined;
    }

    const ctx = gsap.context(() => {
      // Animate both responsive headings once they enter the viewport (play-and-stay)
      [mobileHeadingEl, desktopHeadingEl].filter(Boolean).forEach((headingEl) => {
        gsap.fromTo(
          headingEl,
          { opacity: 0, y: 100 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: headingEl,
              start: 'top 85%',
              once: true,
            },
          }
        );
      });

      // Word-by-word progressive highlight tied to scroll position
      if (wordEls.length > 0) {
        gsap.fromTo(
          wordEls,
          { color: '#52525b', opacity: 0.2 },
          {
            color: (_, el) => (el.dataset.highlight ? '#ffffff' : '#d4d4d8'),
            opacity: 1,
            stagger: 0.1,
            ease: 'none',
            scrollTrigger: {
              trigger: cardEl,
              start: 'top 85%',
              end: window.innerWidth < 768 ? 'bottom 85%' : 'bottom 55%',
              scrub: true,
            },
          }
        );
      }
    }, sectionEl);

    const handleLoad = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener('load', handleLoad);
    const refreshTimerId = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 600);

    return () => {
      window.removeEventListener('load', handleLoad);
      window.clearTimeout(refreshTimerId);
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="w-full overflow-hidden bg-[#050505] text-white"
    >
      {/* Intro layout */}
      <div className="mx-auto flex min-h-screen max-w-[1280px] flex-col justify-center px-6 py-20 md:px-12 md:py-28">
        {/* Mobile Intro heading */}
        <h2
          ref={mobileHeadingRef}
          className="mb-10 select-none text-center text-[18vw] font-black uppercase leading-[0.85] tracking-tighter sm:text-[8rem] md:hidden"
          style={{ filter: 'drop-shadow(0 20px 40px rgba(0, 0, 0, 0.6))' }}
        >
          <span className="inline-block bg-gradient-to-b from-white via-[#d4d4d8] to-[#52525b] bg-clip-text text-transparent">
            {aboutContent.heading}
          </span>
        </h2>

        <div className="flex flex-col items-center md:flex-row md:items-end md:gap-12 lg:gap-16">
          {/* Left column: About portrait */}
          <div className="mx-auto mb-10 w-[190px] shrink-0 sm:w-[220px] md:mx-0 md:mb-0 md:w-[250px] lg:w-[260px]">
            {aboutPortrait ? (
              <img
                src={aboutPortrait}
                alt={`${personalInfo.name} — ${personalInfo.role}, TAP Academy student`}
                className="block h-auto w-full object-contain"
                style={{ filter: 'drop-shadow(0 30px 50px rgba(0, 0, 0, 0.7))' }}
              />
            ) : (
              <div className="rounded-2xl border border-white/15 px-6 py-12 text-center text-xs uppercase tracking-widest text-gray-500">
                About portrait placeholder
              </div>
            )}
          </div>

          {/* Right column: Desktop Intro heading + Glass About Card */}
          <div className="w-full flex-1">
            <h2
              ref={desktopHeadingRef}
              className="mb-8 hidden select-none text-[8rem] font-black uppercase leading-[0.85] tracking-tighter md:block lg:text-[11rem]"
              style={{ filter: 'drop-shadow(0 20px 40px rgba(0, 0, 0, 0.6))' }}
            >
              <span className="inline-block bg-gradient-to-b from-white via-[#d4d4d8] to-[#52525b] bg-clip-text text-transparent">
                {aboutContent.heading}
              </span>
            </h2>

            <div
              ref={cardRef}
              className="w-full rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-[0_24px_60px_rgba(0,0,0,0.65)] backdrop-blur-xl transition-colors duration-500 hover:bg-white/[0.08] md:p-10"
            >
              <p className="mb-4 text-center text-lg font-semibold text-white md:text-left md:text-2xl">
                {aboutContent.greeting}
              </p>

              <p className="text-center text-base font-light leading-relaxed md:text-left md:text-xl">
                {words.map((word, idx) => {
                  const normalized = word.replace(/^[("'“‘]+|[.,;:!?)”’"']+$/g, '').toLowerCase();
                  const isHighlight = highlightSet.has(normalized);
                  return (
                    <span
                      key={`${word}-${idx}`}
                      data-word
                      data-highlight={isHighlight ? 'true' : undefined}
                      className={isHighlight ? 'font-semibold' : undefined}
                    >
                      {word}
                      {idx < words.length - 1 ? ' ' : ''}
                    </span>
                  );
                })}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width bottom skills marquee */}
      <div className="w-full border-t border-white/5 bg-[#030303] py-6 md:py-8">
        {visibleSkillRows.map((row, rowIndex) => {
          const directionClass = rowIndex % 2 === 0 ? 'marquee-right' : 'marquee-left';
          return (
            <div key={row.label} className="relative flex items-center overflow-hidden py-3">
              {/* Pinned left label with solid backing and gradient fade */}
              <div className="pointer-events-none absolute inset-y-0 left-0 z-10 flex items-center">
                <span className="bg-[#030303] py-3 pl-6 pr-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-white md:pl-12">
                  {row.label}
                </span>
                <span className="h-full w-10 bg-gradient-to-r from-[#030303] to-transparent md:w-14" />
              </div>

              {/* Seamless two-half infinite track */}
              <div className={`flex w-max ${directionClass}`}>
                {[0, 1].map((halfIndex) => (
                  <div
                    key={halfIndex}
                    aria-hidden={halfIndex === 1 ? 'true' : undefined}
                    className="flex items-center"
                  >
                    {[0, 1, 2].map((repeatIndex) => (
                      <div key={repeatIndex} className="flex items-center">
                        {row.items.map((skill, skillIndex) => (
                          <span
                            key={`${repeatIndex}-${skill}-${skillIndex}`}
                            className="flex items-center whitespace-nowrap text-[14px] font-medium tracking-wider text-zinc-500 md:text-[18px]"
                          >
                            <span className="px-4 md:px-5">{skill}</span>
                            <span aria-hidden="true" className="text-zinc-600">
                              ·
                            </span>
                          </span>
                        ))}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
