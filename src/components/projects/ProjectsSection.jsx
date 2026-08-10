import { useEffect, useRef, useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ProjectCard from './ProjectCard';
import ScrollButtons from './ScrollButtons';

export default function ProjectsSection({
  projects = [],
  title = 'Featured Projects',
  subtitle = '',
  eyebrow = 'Portfolio',
  bannerImage = '',
  bannerImages = [],
  learnMoreText = 'Learn More',
  viewAllLink = '/projects',
  emptyMessage = '',
  ariaLabel = 'Projects showcase',
  className = '',
  autoScroll = true,
  interval = 5000,
}) {
  const scrollerRef = useRef(null);
  const pauseTimerRef = useRef(null);
  const [hovering, setHovering] = useState(false);
  const [autoPaused, setAutoPaused] = useState(false);
  const [bannerIndex, setBannerIndex] = useState(0);
  const [bannerHovering, setBannerHovering] = useState(false);

  const prevBanner = () => setBannerIndex(i => (i - 1 + bannerImages.length) % bannerImages.length);
  const nextBanner = () => setBannerIndex(i => (i + 1) % bannerImages.length);

  useEffect(() => {
    if (bannerImages.length <= 1) return;
    if (bannerHovering) return;
    const timer = setInterval(() => {
      setBannerIndex(i => (i + 1) % bannerImages.length);
    }, interval);
    return () => clearInterval(timer);
  }, [bannerImages, interval, bannerHovering]);

  const pauseAuto = useCallback((ms = 8000) => {
    setAutoPaused(true);
    if (pauseTimerRef.current) clearTimeout(pauseTimerRef.current);
    pauseTimerRef.current = setTimeout(() => setAutoPaused(false), ms);
  }, []);

  useEffect(() => () => { if (pauseTimerRef.current) clearTimeout(pauseTimerRef.current); }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const onWheel = (e) => {
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll <= 40 || e.deltaY === 0) return;
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (delta === 0) return;
      e.preventDefault();
      el.scrollLeft += delta;
      pauseAuto(6000);
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [pauseAuto]);

  const scrollByCard = useCallback((direction) => {
    const el = scrollerRef.current;
    if (!el) return;
    const first = el.querySelector('[data-project-card]');
    const step = (first ? first.offsetWidth + 24 : el.clientWidth * 0.9) * direction;
    el.scrollBy({ left: step, behavior: 'smooth' });
    pauseAuto(6000);
  }, [pauseAuto]);

  useEffect(() => {
    if (!autoScroll || autoPaused || hovering || projects.length <= 1) return;
    const el = scrollerRef.current;
    if (!el) return;
    let direction = 1;
    const speed = 0.8; // px per tick
    const timer = setInterval(() => {
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll <= 0) return;
      if (el.scrollLeft + speed >= maxScroll - 1) {
        direction = -1;
      } else if (el.scrollLeft <= speed) {
        direction = 1;
      }
      el.scrollLeft += direction * speed;
    }, 16);
    return () => clearInterval(timer);
  }, [autoScroll, autoPaused, hovering, projects.length]);

  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); scrollByCard(-1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); scrollByCard(1); }
  };

  return (
    <section aria-label={ariaLabel} className={className || 'py-16 bg-white'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {bannerImage || bannerImages.length > 0 ? (
          <div
            className="relative overflow-hidden rounded-2xl mb-10"
            onMouseEnter={() => setBannerHovering(true)}
            onMouseLeave={() => setBannerHovering(false)}
          >
            <img
              key={bannerIndex}
              src={bannerImage || bannerImages[bannerIndex]}
              alt={title}
              className="w-full h-72 sm:h-96 object-cover animate-fade-in"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#12263f]/95 via-[#12263f]/70 to-[#12263f]/25" />

            {bannerImages.length > 1 && (
              <>
                <button
                  onClick={prevBanner}
                  aria-label="Previous slide"
                  className="absolute left-3 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center backdrop-blur-sm transition-all"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  onClick={nextBanner}
                  aria-label="Next slide"
                  className="absolute right-3 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center backdrop-blur-sm transition-all"
                >
                  <ChevronRight size={20} />
                </button>
              </>
            )}

            <div className="absolute inset-0 flex flex-col justify-center px-6 sm:px-12">
              {eyebrow && <span className="text-orange-400 font-semibold text-sm uppercase tracking-wider">{eyebrow}</span>}
              <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">{title}</h2>
              {subtitle && <p className="text-slate-200 mt-2 max-w-2xl">{subtitle}</p>}
              <div className="mt-6 flex flex-wrap items-center gap-4">
                {viewAllLink && (
                  <Link to={viewAllLink} className="bg-orange-500 text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-orange-600 transition-all hover:scale-105">
                    {learnMoreText}
                  </Link>
                )}
                <ScrollButtons onPrev={() => scrollByCard(-1)} onNext={() => scrollByCard(1)} label={title.toLowerCase()} />
              </div>
            </div>
            {bannerImages.length > 1 && (
              <div className="absolute bottom-5 right-5 z-20 flex gap-2">
                {bannerImages.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setBannerIndex(i)}
                    aria-label={`Go to slide ${i + 1}`}
                    className={`h-2.5 rounded-full transition-all duration-300 ${i === bannerIndex ? 'w-8 bg-orange-400' : 'w-2.5 bg-white/50 hover:bg-white/80'}`}
                  />
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              {eyebrow && <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">{eyebrow}</span>}
              <h2 className="text-3xl font-bold text-gray-900 mt-2">{title}</h2>
              {subtitle && <p className="text-gray-500 mt-2 max-w-2xl">{subtitle}</p>}
            </div>
            <div className="flex items-center gap-4">
              {viewAllLink && (
                <Link to={viewAllLink} className="text-blue-600 font-semibold hover:underline text-sm hidden sm:inline">
                  View All →
                </Link>
              )}
              <ScrollButtons onPrev={() => scrollByCard(-1)} onNext={() => scrollByCard(1)} label={title.toLowerCase()} />
            </div>
          </div>
        )}

        {projects.length === 0 ? (
          <p className="text-center text-gray-400 py-12">{emptyMessage}</p>
        ) : (
          <div
            ref={scrollerRef}
            tabIndex={0}
            role="list"
            aria-label={`Scrollable ${title}`}
            onKeyDown={onKeyDown}
            onMouseEnter={() => setHovering(true)}
            onMouseLeave={() => setHovering(false)}
            onTouchStart={() => pauseAuto()}
            className="flex gap-6 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-0 -mx-4 sm:mx-0 px-4 sm:px-0 outline-none"
          >
            {projects.map((p, i) => (
              <div key={p.id} data-project-card className="shrink-0">
                <ProjectCard project={p} index={i} />
              </div>
            ))}
            <div className="w-2 shrink-0" aria-hidden="true" />
          </div>
        )}
      </div>
    </section>
  );
}
