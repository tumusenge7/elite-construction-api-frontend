import { useEffect, useRef, useCallback, useState } from 'react';
import { motion } from 'framer-motion';
import ServiceCard from './ServiceCard';
import ScrollButtons from '../projects/ScrollButtons';

export default function ServicesCarousel({
  services = [],
  eyebrow = 'Our Services',
  title = 'What We Offer',
  subtitle = '',
  autoScroll = true,
  interval = 5000,
  className = '',
}) {
  const scrollerRef = useRef(null);
  const pauseTimerRef = useRef(null);
  const [hovering, setHovering] = useState(false);
  const [autoPaused, setAutoPaused] = useState(false);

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
    const first = el.querySelector('[data-service-card]');
    const step = (first ? first.offsetWidth + 24 : el.clientWidth * 0.9) * direction;
    el.scrollBy({ left: step, behavior: 'smooth' });
    pauseAuto(6000);
  }, [pauseAuto]);

  useEffect(() => {
    if (!autoScroll || autoPaused || hovering || services.length <= 1) return;
    const timer = setInterval(() => {
      const el = scrollerRef.current;
      if (!el) return;
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll <= 0) return;
      if (el.scrollLeft >= maxScroll - 4) {
        el.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        scrollByCard(1);
      }
    }, interval);
    return () => clearInterval(timer);
  }, [autoScroll, interval, autoPaused, hovering, services.length, scrollByCard]);

  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); scrollByCard(-1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); scrollByCard(1); }
  };

  return (
    <section aria-label="Services" className={className || 'py-16 bg-white'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10"
        >
          <div>
            {eyebrow && <span className="text-orange-500 font-semibold text-sm uppercase tracking-wider">{eyebrow}</span>}
            <h2 className="text-3xl font-bold text-gray-900 mt-2">{title}</h2>
            {subtitle && <p className="text-gray-500 mt-2 max-w-2xl">{subtitle}</p>}
          </div>
          <ScrollButtons onPrev={() => scrollByCard(-1)} onNext={() => scrollByCard(1)} label="services" />
        </motion.div>

        {services.length === 0 ? (
          <p className="text-center text-gray-400 py-12">No services available yet.</p>
        ) : (
          <div
            ref={scrollerRef}
            tabIndex={0}
            role="list"
            aria-label="Scrollable services"
            onKeyDown={onKeyDown}
            onMouseEnter={() => setHovering(true)}
            onMouseLeave={() => setHovering(false)}
            onTouchStart={() => pauseAuto()}
            className="flex gap-6 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-4 -mx-4 sm:mx-0 px-4 sm:px-0 outline-none"
          >
            {services.map((s, i) => (
              <div key={s.slug || s._id} data-service-card className="shrink-0">
                <ServiceCard service={s} index={i} />
              </div>
            ))}
            <div className="w-2 shrink-0" aria-hidden="true" />
          </div>
        )}
      </div>
    </section>
  );
}
