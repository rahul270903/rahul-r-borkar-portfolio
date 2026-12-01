import { Fragment, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { projectsContent } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

// Load all project images dynamically; falls back to placeholder when missing
const projectImages = import.meta.glob('../assets/projects/*.{png,jpg,jpeg,webp,svg}', {
  eager: true,
  import: 'default',
});

function getProjectImage(projectId) {
  const matchKey = Object.keys(projectImages).find((filePath) => {
    const fileName = filePath.split('/').pop() || '';
    return fileName.startsWith(`${projectId}.`);
  });
  return matchKey ? projectImages[matchKey] : null;
}

// Render a title line, turning *wrapped* words into light italic serif gray
function renderTitleLine(line) {
  const parts = line.split(/(\*[^*]+\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return (
        <span
          key={idx}
          className="font-[family-name:var(--font-serif-accent)] font-light italic lowercase text-[#9CA3AF]"
        >
          {part.slice(1, -1)}
        </span>
      );
    }
    return <Fragment key={idx}>{part}</Fragment>;
  });
}

export default function Projects({ onCtaClick }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return undefined;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      const rows = sectionEl.querySelectorAll('[data-project-row]');

      rows.forEach((row) => {
        const imageEl = row.querySelector('[data-project-image]');
        const staggerEls = row.querySelectorAll('[data-project-stagger]');

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: row,
            start: 'top 80%',
            once: true,
          },
        });

        if (imageEl) {
          tl.fromTo(
            imageEl,
            { opacity: 0, y: 60 },
            { opacity: 1, y: 0, duration: 1, ease: 'power3.out' },
            0
          );
        }

        if (staggerEls.length > 0) {
          tl.fromTo(
            staggerEls,
            { opacity: 0, y: 60 },
            { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.1 },
            0.15
          );
        }
      });
    }, sectionEl);

    const handleLoad = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener('load', handleLoad);

    return () => {
      window.removeEventListener('load', handleLoad);
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="w-full overflow-hidden bg-[#050505] px-6 pt-20 pb-24 text-white md:px-16"
    >
      <div className="mx-auto max-w-[1400px]">
        {/* Section header: two columns on desktop, stacked on mobile */}
        <div className="mb-20 flex flex-col gap-8 border-b border-white/20 pb-12 md:mb-28 md:flex-row md:items-end md:justify-between">
          <h2 className="select-none leading-none tracking-tighter">
            <span className="inline-block bg-gradient-to-b from-white via-[#d4d4d8] to-[#52525b] bg-clip-text text-[2.5rem] font-black uppercase text-transparent sm:text-5xl md:text-[4.75rem] lg:text-[6rem]">
              {projectsContent.headingMain}
            </span>{' '}
            <span className="inline-block font-[family-name:var(--font-serif-accent)] text-[2.5rem] font-light italic lowercase text-gray-300 sm:text-5xl md:text-[4.75rem] lg:text-[6rem]">
              {projectsContent.headingAccent}
            </span>
          </h2>

          <div className="flex flex-col items-start gap-6">
            <p className="max-w-[400px] text-sm font-light leading-relaxed text-[#9CA3AF] md:text-base">
              {projectsContent.description}
            </p>

            <a
              href={projectsContent.readMore.href}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#CCFF00] bg-[#CCFF00] px-6 py-2.5 text-xs font-medium uppercase tracking-wider text-black transition-colors duration-300 hover:border-[#b8e600] hover:bg-[#b8e600]"
            >
              <span>{projectsContent.readMore.label}</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        {/* Alternating editorial project list */}
        <div className="flex flex-col gap-24 md:gap-40">
          {projectsContent.items.map((project, index) => {
            const isEven = index % 2 === 0;
            const imageSrc = getProjectImage(project.id);
            const plainTitle = project.title.map((line) => line.replace(/\*/g, '')).join(' ');

            return (
              <article
                key={project.id}
                data-project-row
                className="group grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-x-16 md:gap-y-6 lg:gap-x-20"
              >
                {/* Head block: number + title */}
                <div
                  className={
                    isEven
                      ? 'md:col-start-2 md:row-start-1 md:self-end'
                      : 'md:col-start-1 md:row-start-1 md:self-end'
                  }
                >
                  <p
                    data-project-stagger
                    className="mb-3 text-sm font-bold uppercase tracking-[0.3em] text-[#CCFF00]"
                  >
                    {project.number}
                  </p>

                  <h3
                    data-project-stagger
                    className="text-[clamp(1.9rem,6vw,4rem)] font-extrabold uppercase leading-[1.05] tracking-tight text-white"
                  >
                    {project.title.map((line, lineIdx) => (
                      <span key={lineIdx} className="block">
                        {renderTitleLine(line)}
                      </span>
                    ))}
                  </h3>
                </div>

                {/* Image block */}
                <div
                  data-project-image
                  className={`aspect-[16/10] w-full overflow-hidden rounded-[3px] bg-zinc-900 ${
                    isEven
                      ? 'md:col-start-1 md:row-span-2 md:row-start-1 md:self-center'
                      : 'md:col-start-2 md:row-span-2 md:row-start-1 md:self-center'
                  }`}
                >
                  {imageSrc ? (
                    <img
                      src={imageSrc}
                      alt={plainTitle}
                      loading="lazy"
                      className="h-full w-full object-cover opacity-90 transition-all duration-700 ease-out group-hover:scale-105 group-hover:opacity-100"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-zinc-900 via-[#0c0c0e] to-black text-xs uppercase tracking-[0.3em] text-zinc-600 opacity-90 transition-all duration-700 ease-out group-hover:scale-105 group-hover:opacity-100">
                      {project.id}
                    </div>
                  )}
                </div>

                {/* Body block: description + buttons */}
                <div
                  className={
                    isEven
                      ? 'md:col-start-2 md:row-start-2 md:self-start'
                      : 'md:col-start-1 md:row-start-2 md:self-start'
                  }
                >
                  <p
                    data-project-stagger
                    className="mb-8 max-w-[500px] text-sm font-light leading-[1.7] text-[#9CA3AF] md:text-base"
                  >
                    {project.description}
                  </p>

                  <div data-project-stagger className="flex flex-wrap items-center gap-3">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => onCtaClick?.('live', project)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#CCFF00] bg-[#CCFF00] px-6 py-2.5 text-xs font-medium uppercase tracking-wider text-black transition-colors duration-300 hover:border-[#b8e600] hover:bg-[#b8e600]"
                      >
                        <span>Live Demo</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    ) : null}

                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => onCtaClick?.('github', project)}
                        className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-transparent px-6 py-2.5 text-xs font-medium uppercase tracking-wider text-white transition-colors duration-300 hover:border-white hover:bg-white hover:text-black"
                      >
                        <svg
                          className="h-4 w-4"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          aria-hidden="true"
                        >
                          <path
                            fillRule="evenodd"
                            clipRule="evenodd"
                            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                          />
                        </svg>
                        <span>GitHub</span>
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
