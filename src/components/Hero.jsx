import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { heroContent, personalInfo } from '../data/portfolioData';

// Load the hero cut-out portrait dynamically; returns undefined if missing
const heroImages = import.meta.glob('../assets/hero/hero-portrait.*', {
  eager: true,
  import: 'default',
});
const heroPortrait = Object.values(heroImages)[0];

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

export default function Hero() {
  const brandUpper = personalInfo.brandName.toUpperCase();
  const targetWord = heroContent.finalWord.toUpperCase();

  const [displayText, setDisplayText] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? targetWord
      : brandUpper
  );

  const titleRef = useRef(null);
  const imageRef = useRef(null);
  const subtitleRef = useRef(null);
  const controlsRef = useRef(null);

  // Split role at the first space: first word bold, remainder light italic
  const firstSpace = personalInfo.role.indexOf(' ');
  const roleFirst = firstSpace === -1 ? personalInfo.role : personalInfo.role.slice(0, firstSpace);
  const roleRest = firstSpace === -1 ? '' : personalInfo.role.slice(firstSpace + 1);

  useEffect(() => {
    const titleEl = titleRef.current;
    const imageEl = imageRef.current;
    const subtitleEl = subtitleRef.current;
    const controlsEl = controlsRef.current;

    if (!titleEl || !subtitleEl || !controlsEl) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const targetTop = window.innerWidth < 768 ? '20%' : '45%';

    // Skip animation and show final state immediately for reduced-motion preference
    if (prefersReducedMotion) {
      gsap.set(titleEl, { top: targetTop });
      if (imageEl) gsap.set(imageEl, { y: 0 });
      gsap.set([subtitleEl, controlsEl], { opacity: 1, y: 0 });
      document.documentElement.style.overflow = '';
      document.body.style.overflow = 'auto';
      return () => {
        document.documentElement.style.overflow = '';
        document.body.style.overflow = 'auto';
      };
    }

    let cancelled = false;
    let initialDelayId = null;
    let scrambleIntervalId = null;
    let pauseDelayId = null;
    let ctx = null;

    // Initial hidden / locked state before the reveal sequence starts
    const preventScroll = (e) => e.preventDefault();
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    window.addEventListener('wheel', preventScroll, { passive: false });
    window.addEventListener('touchmove', preventScroll, { passive: false });
    gsap.set(titleEl, { top: '50%' });
    if (imageEl) gsap.set(imageEl, { y: '100vh' });
    gsap.set([subtitleEl, controlsEl], { opacity: 0, y: 50 });

    const unlockScroll = () => {
      window.removeEventListener('wheel', preventScroll);
      window.removeEventListener('touchmove', preventScroll);
      document.documentElement.style.overflow = '';
      document.body.style.overflow = 'auto';
    };

    const startSequence = () => {
      if (cancelled) return;

      // 2. Wait ~1 second after image load
      initialDelayId = window.setTimeout(() => {
        if (cancelled) return;

        // 3. Scramble from brand name to PORTFOLIO (~50ms ticks, 1 letter locked every ~100ms)
        let tick = 0;
        scrambleIntervalId = window.setInterval(() => {
          if (cancelled) return;
          tick += 1;
          const lockedCount = Math.floor(tick / 2);

          if (lockedCount >= targetWord.length) {
            window.clearInterval(scrambleIntervalId);
            scrambleIntervalId = null;
            setDisplayText(targetWord);

            // 4. Pause briefly (~0.4s) when it reads PORTFOLIO
            pauseDelayId = window.setTimeout(() => {
              if (cancelled) return;

              // 5. Run the reveal timeline
              ctx = gsap.context(() => {
                const tl = gsap.timeline({
                  onComplete: unlockScroll,
                });

                tl.to(
                  titleEl,
                  {
                    top: targetTop,
                    duration: 1.5,
                    ease: 'power3.inOut',
                  },
                  0
                );

                if (imageEl) {
                  tl.to(
                    imageEl,
                    {
                      y: 0,
                      duration: 1.5,
                      ease: 'power3.out',
                    },
                    0
                  );
                }

                tl.to(
                  [subtitleEl, controlsEl],
                  {
                    opacity: 1,
                    y: 0,
                    duration: 1.2,
                    ease: 'power3.out',
                    stagger: 0.2,
                  },
                  0.15
                );
              });
            }, 400);
            return;
          }

          let nextText = '';
          for (let i = 0; i < targetWord.length; i += 1) {
            if (i < lockedCount) {
              nextText += targetWord[i];
            } else {
              nextText += LETTERS[Math.floor(Math.random() * LETTERS.length)];
            }
          }
          setDisplayText(nextText);
        }, 50);
      }, 1000);
    };

    // 1. Preload hero image before starting the sequence
    if (heroPortrait) {
      const preload = new Image();
      preload.onload = startSequence;
      preload.onerror = startSequence;
      preload.src = heroPortrait;
      if (preload.complete) {
        preload.onload = null;
        preload.onerror = null;
        startSequence();
      }
    } else {
      startSequence();
    }

    return () => {
      cancelled = true;
      if (initialDelayId !== null) window.clearTimeout(initialDelayId);
      if (scrambleIntervalId !== null) window.clearInterval(scrambleIntervalId);
      if (pauseDelayId !== null) window.clearTimeout(pauseDelayId);
      if (ctx) ctx.revert();
      gsap.killTweensOf([titleEl, imageEl, subtitleEl, controlsEl].filter(Boolean));
      unlockScroll();
    };
  }, [targetWord]);

  return (
    <header
      id="home"
      className="relative min-h-screen w-full overflow-hidden"
      style={{
        background: 'radial-gradient(circle at center, #1c1c1f 0%, #050505 70%, #000000 100%)',
      }}
    >
      {/* Subtle dark backdrop blur overlay */}
      <div
        className="pointer-events-none absolute inset-0 bg-black/10 backdrop-blur-[2px]"
        aria-hidden="true"
      />

      {/* Huge metallic background typography */}
      <h1
        ref={titleRef}
        aria-label={`${personalInfo.brandName} ${heroContent.finalWord}`}
        className="absolute left-1/2 top-1/2 z-10 w-full -translate-x-1/2 -translate-y-1/2 select-none text-center text-[16vw] font-black uppercase leading-none tracking-tighter md:text-[10rem] 2xl:text-[14rem]"
        style={{ filter: 'drop-shadow(0 20px 40px rgba(0, 0, 0, 0.6))' }}
      >
        <span
          aria-hidden="true"
          className="inline-block bg-gradient-to-b from-white via-[#d4d4d8] to-[#52525b] bg-clip-text text-transparent"
        >
          {displayText}
        </span>
      </h1>

      {/* Hero cut-out portrait overlapping the typography */}
      <div className="pointer-events-none absolute bottom-0 left-1/2 z-20 -translate-x-1/2">
        <div ref={imageRef}>
          {heroPortrait ? (
            <img
              src={heroPortrait}
              alt={`${personalInfo.name} portrait`}
              className="block h-auto w-auto max-h-[88vh] max-w-[72vw] object-contain md:max-w-[500px] xl:max-w-[650px]"
              style={{ filter: 'drop-shadow(0 24px 48px rgba(0, 0, 0, 0.75))' }}
            />
          ) : (
            <p className="px-4 py-8 text-xs uppercase tracking-widest text-gray-500">
              Hero portrait placeholder
            </p>
          )}
        </div>
      </div>

      {/* Subtitle and contact controls in front of everything */}
      <div className="absolute inset-x-0 bottom-0 z-30 flex flex-col items-center gap-5 px-6 pb-10 text-center md:flex-row md:items-end md:justify-between md:px-[8%] md:pb-[8%] md:text-left">
        <p
          ref={subtitleRef}
          className="text-base leading-tight text-white/90 md:text-[2.5rem] xl:text-[3.25rem]"
          style={{ textShadow: '0 4px 20px rgba(0, 0, 0, 0.8)' }}
        >
          <span className="font-bold">{roleFirst}</span>
          {roleRest ? (
            <>
              {' '}
              <span className="font-light italic text-gray-300">{roleRest}</span>
            </>
          ) : null}
        </p>

        <div ref={controlsRef} className="flex items-center gap-3">
          <a
            href="#contact"
            aria-label={heroContent.ctaLabel}
            className="group flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-black/30 text-white backdrop-blur-md transition-all duration-300 hover:border-white/50 hover:bg-black/50"
          >
            <svg
              className="h-5 w-5 transition-transform duration-300 group-hover:rotate-45"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M7 17L17 7M9 7h8v8" />
            </svg>
          </a>

          <a
            href="#contact"
            className="rounded-full border border-white/20 bg-black/40 px-8 py-3 text-sm font-medium tracking-wide text-white backdrop-blur-md transition-all duration-300 hover:border-white/50 hover:bg-white/10"
          >
            {heroContent.ctaLabel}
          </a>
        </div>
      </div>
    </header>
  );
}
