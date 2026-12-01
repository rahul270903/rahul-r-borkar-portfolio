import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { servicesContent } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function Services() {
  const [openIndex, setOpenIndex] = useState(null);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  const sectionRef = useRef(null);
  const headingRef = useRef(null);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const headingEl = headingRef.current;
    if (!sectionEl || !headingEl) return undefined;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        headingEl,
        { y: -100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: headingEl,
            start: 'top 85%',
            once: true,
          },
        }
      );
    }, sectionEl);

    return () => {
      ctx.revert();
    };
  }, []);

  const toggleRow = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      className="w-full overflow-hidden bg-[#050505] px-6 py-24 text-white md:px-12 md:py-32"
    >
      {/* Top-right giant editorial heading */}
      <h2
        ref={headingRef}
        className="mb-16 ml-auto select-none text-right text-4xl font-black uppercase leading-[0.88] tracking-tighter sm:text-6xl md:mb-24 md:text-[7rem] lg:text-[8rem]"
        style={{ filter: 'drop-shadow(0 20px 40px rgba(0, 0, 0, 0.6))' }}
      >
        {servicesContent.headingLines.map((line) => (
          <span
            key={line}
            className="block bg-gradient-to-b from-white via-[#d4d4d8] to-[#52525b] bg-clip-text text-transparent"
          >
            {line}
          </span>
        ))}
      </h2>

      {/* Full-width accordion rows */}
      <div className="-mx-6 border-t border-white/20 md:-mx-12">
        {servicesContent.items.map((item, index) => {
          const isOpen = openIndex === index;
          const rowNumber = String(index + 1).padStart(2, '0');
          const hoverRowClasses = !isMobile ? 'md:hover:bg-[#CCFF00] md:hover:text-black' : '';
          const hoverArrowClasses = !isMobile ? 'md:group-hover:text-black' : '';
          const hoverBulletClasses = !isMobile ? 'md:group-hover:bg-black' : '';

          return (
            <div
              key={item.title}
              className={`group border-b border-white/20 transition-colors duration-300 ${
                isOpen ? 'bg-[#CCFF00] text-black' : `bg-[#050505] text-white ${hoverRowClasses}`
              }`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => toggleRow(index)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-7 text-left md:px-12 md:py-10"
              >
                <div className="flex min-w-0 flex-1 items-center gap-4 md:gap-8">
                  <span className="w-8 shrink-0 text-xs font-medium tracking-widest opacity-60 md:w-12 md:text-sm">
                    {rowNumber}
                  </span>
                  <span className="min-w-0 truncate text-[1.1rem] font-light uppercase tracking-tight md:text-[3rem] md:leading-none">
                    {item.title}
                  </span>
                </div>

                <svg
                  className={`h-6 w-6 shrink-0 transition-all duration-300 md:h-10 md:w-10 ${
                    isOpen ? '-rotate-45 text-black' : `rotate-45 text-[#CCFF00] ${hoverArrowClasses}`
                  }`}
                  viewBox="0 0 46 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M2 12h42M34 3l10 9-10 9" />
                </svg>
              </button>

              {/* Smooth 500ms height + opacity accordion body */}
              <div
                className={`grid transition-all duration-500 ease-out ${
                  isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  <div className="px-6 pb-8 pt-2 md:px-12 md:pb-12 md:pt-4">
                    <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between md:gap-12 md:pl-20">
                      {/* Left: Capability list */}
                      <ul className="space-y-3 md:w-1/2">
                        {item.capabilities.map((capability) => (
                          <li
                            key={capability}
                            className="flex items-start gap-3 text-sm font-light leading-relaxed md:text-base"
                          >
                            <span
                              aria-hidden="true"
                              className={`mt-2 h-2 w-2 shrink-0 transition-colors duration-300 ${
                                isOpen ? 'bg-black' : `bg-[#CCFF00] ${hoverBulletClasses}`
                              }`}
                            />
                            <span>{capability}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Right: Description and optional CTA button */}
                      <div className="flex flex-col items-start gap-6 md:w-1/2">
                        <p className="max-w-xl text-sm font-light leading-relaxed md:text-lg">
                          {item.description}
                        </p>

                        {item.cta ? (
                          <a
                            href={item.cta.href}
                            className="relative inline-flex items-center justify-center bg-black px-10 py-3 text-xs font-bold uppercase tracking-widest text-[#CCFF00] transition-transform duration-300 hover:scale-[1.02]"
                          >
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute -left-1 -top-1 h-2 w-2 border-l border-t border-black"
                            />
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute -right-1 -top-1 h-2 w-2 border-r border-t border-black"
                            />
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute -bottom-1 -left-1 h-2 w-2 border-b border-l border-black"
                            />
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute -bottom-1 -right-1 h-2 w-2 border-b border-r border-black"
                            />
                            {item.cta.label}
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
