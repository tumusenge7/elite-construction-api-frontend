import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Maximize2, ZoomIn, Share2, Camera } from 'lucide-react';

export default function ImageGallery({
  images = [],
  title = 'Project',
  companyName = 'ELITE CONSTRUCTION',
  columns = 3,
  className = '',
}) {
  const [lightbox, setLightbox] = useState(null);
  const total = images.length;

  const next = useCallback(() => {
    if (lightbox === null) return;
    setLightbox((lightbox + 1) % total);
  }, [lightbox, total]);

  const prev = useCallback(() => {
    if (lightbox === null) return;
    setLightbox((lightbox - 1 + total) % total);
  }, [lightbox, total]);

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightbox(null);
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [lightbox, next, prev]);

  if (total === 0) {
    return (
      <div className={`bg-gray-100 rounded-2xl flex items-center justify-center ${className}`} style={{ minHeight: 400 }}>
        <div className="text-center text-gray-400">
          <Camera size={48} className="mx-auto mb-3 opacity-50" />
          <p className="text-sm font-medium">No images available</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative ${className}`}>
      {/* Mosaic Grid */}
      <div
        className={`grid gap-3 transition-all duration-300 ${
          lightbox !== null ? 'blur-sm brightness-50' : ''
        }`}
        style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
      >
        {images.map((img, i) => {
          const src = typeof img === 'string' ? img : img.src;
          const spans = typeof img === 'object' ? img.span : null;
          return (
            <button
              key={i}
              onClick={() => setLightbox(i)}
              className={`group relative overflow-hidden rounded-xl bg-gray-100 ${
                spans?.row === 2 ? 'row-span-2' : ''
              } ${spans?.col === 2 ? 'col-span-2' : ''}`}
              style={{ aspectRatio: spans?.row === 2 ? '1/2' : spans?.col === 2 ? '2/1' : '4/3' }}
            >
              <img
                src={src}
                alt={`${title} ${i + 1}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
                draggable={false}
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="bg-white/90 backdrop-blur-sm text-gray-900 w-10 h-10 rounded-full flex items-center justify-center shadow-lg">
                  <Maximize2 size={18} />
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[70] bg-black/90 backdrop-blur-sm flex flex-col"
            onClick={() => setLightbox(null)}
          >
            {/* Top Control Bar */}
            <div className="flex items-center justify-between px-6 py-4 shrink-0">
              <div className="flex items-center gap-3">
                <span className="text-white/80 text-sm font-medium bg-white/10 px-3 py-1.5 rounded-full">
                  {lightbox + 1} / {total}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    const el = document.documentElement;
                    if (el.requestFullscreen) el.requestFullscreen();
                  }}
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/80 hover:text-white transition-all"
                  title="Fullscreen"
                >
                  <Maximize2 size={16} />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    const el = document.querySelector('[data-lightbox-image]');
                    if (el) {
                      const url = el.src;
                      if (navigator.share) navigator.share({ title, url });
                    }
                  }}
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/80 hover:text-white transition-all"
                  title="Share"
                >
                  <Share2 size={16} />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightbox(null);
                  }}
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/80 hover:text-white transition-all"
                  title="Close"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Image Area */}
            <div className="flex-1 flex items-center justify-center relative px-4 sm:px-16 pb-4" onClick={(e) => e.stopPropagation()}>
              {/* Left Arrow */}
              {total > 1 && (
                <button
                  onClick={prev}
                  className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/80 hover:text-white transition-all"
                >
                  <ChevronLeft size={22} />
                </button>
              )}

              {/* Image */}
              <AnimatePresence mode="wait">
                <motion.img
                  key={lightbox}
                  data-lightbox-image
                  src={typeof images[lightbox] === 'string' ? images[lightbox] : images[lightbox]?.src}
                  alt={`${title} ${lightbox + 1}`}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="max-w-full max-h-[80vh] object-contain rounded-lg select-none"
                  draggable={false}
                />
              </AnimatePresence>

              {/* Right Arrow */}
              {total > 1 && (
                <button
                  onClick={next}
                  className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/80 hover:text-white transition-all"
                >
                  <ChevronRight size={22} />
                </button>
              )}
            </div>

            {/* Bottom Thumbnail Strip */}
            {total > 1 && (
              <div className="shrink-px pb-5 overflow-x-auto">
                <div className="flex justify-center gap-2 px-4">
                  {images.map((img, i) => {
                    const src = typeof img === 'string' ? img : img.src;
                    return (
                      <button
                        key={i}
                        onClick={(e) => { e.stopPropagation(); setLightbox(i); }}
                        className={`shrink-0 w-16 h-11 rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                          lightbox === i
                            ? 'border-white shadow-lg scale-105'
                            : 'border-transparent opacity-50 hover:opacity-80'
                        }`}
                      >
                        <img src={src} alt="" className="w-full h-full object-cover" loading="lazy" />
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
