import { API_BASE_URL } from '../../config/api';

export const HERO_IMAGES = [
  'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1600&q=80',
  'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1600&q=80',
  'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=1600&q=80',
];

export const FALLBACK_IMG = 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=80';

export const resolveUploadImage = (coverImage) => {
  if (!coverImage) return null;
  if (coverImage.startsWith('http')) return coverImage;
  return `${API_BASE_URL}${coverImage}`;
};

export const toProjectCards = (rawProjects = []) =>
  rawProjects.map((p) => ({
    id: p._id,
    category: p.category || 'General',
    title: p.name || 'Untitled Project',
    description: p.description || '',
    image: resolveUploadImage(p.coverImage),
    link: `/projects/${p.slug || p._id}`,
    year: p.year || null,
    location: p.location || '',
    status: p.status || 'planning',
  }));
