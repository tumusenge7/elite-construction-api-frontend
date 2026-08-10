import { useState, useEffect, useCallback } from 'react';
import { API_BASE_URL } from '../../config/api';
import {
  X, ChevronLeft, ChevronRight,
  MapPin, Calendar,
} from 'lucide-react';

const DEMO_PROJECTS = [
  { _id: '1', name: 'Kimanuka Residence', category: 'RESIDENTIAL', year: 2026, location: 'Kigali, Rwanda', description: 'A stunning modern residence featuring clean lines, open floor plans, and seamless indoor-outdoor living spaces designed for contemporary comfort.', coverImage: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80', images: [{ image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=80' }, { image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80' }, { image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80' }] },
  { _id: '2', name: 'Stamp Tower', category: 'COMMERCIAL', year: 2025, location: 'Nairobi, Kenya', description: 'A landmark commercial tower redefining the city skyline with innovative structural engineering and sustainable design principles.', coverImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80', images: [{ image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80' }, { image: 'https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=1200&q=80' }] },
  { _id: '3', name: 'Green Valley Estate', category: 'RESIDENTIAL', year: 2025, location: 'Kampala, Uganda', description: 'An exclusive residential estate nestled in lush greenery, combining luxury living with environmental sustainability.', coverImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80', images: [{ image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80' }, { image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80' }] },
  { _id: '4', name: 'Bridge Office Park', category: 'COMMERCIAL', year: 2024, location: 'Dar es Salaam, Tanzania', description: 'A modern office park featuring connected buildings with sky bridges, fostering collaboration and innovation.', coverImage: 'https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&q=80', images: [{ image: 'https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=1200&q=80' }] },
  { _id: '5', name: 'Sunset Villa', category: 'RESIDENTIAL', year: 2024, location: 'Mombasa, Kenya', description: 'A breathtaking coastal villa with panoramic ocean views, designed to capture the essence of tropical luxury.', coverImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80', images: [{ image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80' }, { image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=80' }] },
  { _id: '6', name: 'Heritage Mall', category: 'COMMERCIAL', year: 2026, location: 'Kigali, Rwanda', description: 'A state-of-the-art shopping destination blending modern architecture with cultural heritage elements.', coverImage: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80', images: [{ image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=80' }] },
  { _id: '7', name: 'Lakeview Apartments', category: 'RESIDENTIAL', year: 2025, location: 'Bujumbura, Burundi', description: 'Luxury lakeside apartments offering stunning waterfront views and world-class amenities.', coverImage: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80', images: [{ image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=80' }, { image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80' }] },
  { _id: '8', name: 'Tech Hub Center', category: 'INDUSTRIAL', year: 2026, location: 'Kigali, Rwanda', description: 'A cutting-edge technology campus designed to foster innovation and support the growing tech ecosystem.', coverImage: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80', images: [{ image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80' }] },
];

function uniqueValues(arr, key) {
  return ['all', ...new Set(arr.map(item => String(item[key])).filter(Boolean))];
}

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  const [sectorFilter, setSectorFilter] = useState('all');
  const [yearFilter, setYearFilter] = useState('all');
  const [locationFilter, setLocationFilter] = useState('all');

  useEffect(() => {
    fetch(API_BASE_URL + '/api/projects?limit=100')
      .then(r => r.json())
      .then(json => {
        const data = json.data || [];
        setProjects(data.length > 0 ? data : DEMO_PROJECTS);
      })
      .catch(() => setProjects(DEMO_PROJECTS))
      .finally(() => setLoading(false));
  }, []);

  const filtered = projects.filter(p => {
    const sOk = sectorFilter === 'all' || p.category === sectorFilter;
    const yOk = yearFilter === 'all' || String(p.year) === yearFilter;
    const lOk = locationFilter === 'all' || p.location === locationFilter;
    return sOk && yOk && lOk;
  });

  const sectors = uniqueValues(projects, 'category');
  const years = uniqueValues(projects, 'year').sort((a, b) => {
    if (a === 'all' || b === 'all') return a === 'all' ? -1 : b === 'all' ? 1 : 0;
    return Number(b) - Number(a);
  });
  const locations = uniqueValues(projects, 'location');

  const selectedIndex = selected ? filtered.findIndex(p => p._id === selected._id) : -1;

  const allImages = selected
    ? [selected.coverImage, ...(selected.images || []).map(i => i.image || i)].filter(Boolean)
    : [];

  useEffect(() => {
    if (selected && selectedIndex === -1) {
      setSelected(null);
    }
  }, [selectedIndex, selected]);

  const close = useCallback(() => { setSelected(null); }, []);
  const next = useCallback(() => {
    if (filtered.length === 0) return;
    const idx = selectedIndex === -1 ? 0 : (selectedIndex + 1) % filtered.length;
    setSelected(filtered[idx]);
  }, [selectedIndex, filtered]);
  const prev = useCallback(() => {
    if (filtered.length === 0) return;
    const idx = selectedIndex === -1 ? 0 : (selectedIndex - 1 + filtered.length) % filtered.length;
    setSelected(filtered[idx]);
  }, [selectedIndex, filtered]);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [selected, close, next, prev]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex justify-end gap-2 p-4 pt-2 max-w-[95%] mx-auto">
        <select
          value={sectorFilter}
          onChange={e => setSectorFilter(e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-1 text-sm"
        >
          {sectors.map(s => <option key={s} value={s}>{s === 'all' ? 'Sector' : s}</option>)}
        </select>
        <select
          value={yearFilter}
          onChange={e => setYearFilter(e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-1 text-sm"
        >
          {years.map(y => <option key={y} value={y}>{y === 'all' ? 'Year' : y}</option>)}
        </select>
        <select
          value={locationFilter}
          onChange={e => setLocationFilter(e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-1 text-sm"
        >
          {locations.map(l => <option key={l} value={l}>{l === 'all' ? 'Location' : l}</option>)}
        </select>
      </div>

      <main>
        {loading ? (
          <div className="flex justify-center py-24">
            <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 max-w-[95%] mx-auto py-6">
            {filtered.map((p) => (
              <button
                key={p._id}
                onClick={() => { setSelected(p); setImgIndex(0); }}
                className="group relative rounded-2xl overflow-hidden hover:shadow-lg transition-shadow duration-300 cursor-pointer bg-gray-100"
              >
                <div className="aspect-[4/3] relative overflow-hidden">
                  <img
                    src={p.coverImage}
                    alt={p.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute inset-0 flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-blue-300">{p.category}</span>
                      <h3 className="text-white font-bold text-base leading-tight">{p.name}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        {p.location && <span className="text-white/70 text-[11px] flex items-center gap-0.5"><MapPin size={10} />{p.location}</span>}
                        {p.year && <span className="text-white/70 text-[11px] flex items-center gap-0.5"><Calendar size={10} />{p.year}</span>}
                      </div>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </main>

      {selected && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center"
          onClick={close}
        >
          <div
            className="relative w-full max-w-4xl mx-4"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3">
                <span className="text-white/90 text-sm font-medium bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-full">
                  {selectedIndex + 1} / {filtered.length}
                </span>
              <button
                onClick={close}
                className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white/90 hover:text-white transition-all backdrop-blur-sm"
                title="Close"
              >
                <X size={16} />
              </button>
            </div>

            <div className="relative flex items-center justify-center">
              <button
                onClick={prev}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white/90 hover:text-white transition-all backdrop-blur-sm z-10"
              >
                <ChevronLeft size={24} />
              </button>

              <img
                src={allImages[0]}
                alt={selected.name}
                className="max-w-full max-h-[80vh] object-contain select-none"
                draggable={false}
              />

              <button
                onClick={next}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white/90 hover:text-white transition-all backdrop-blur-sm z-10"
              >
                <ChevronRight size={24} />
              </button>
            </div>

            <div className="px-4 py-3">
              <h2 className="text-white font-bold text-xl">{selected.name}</h2>
              {selected.description && (
                <p className="text-white/70 mt-1 text-sm leading-relaxed line-clamp-3">{selected.description}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
