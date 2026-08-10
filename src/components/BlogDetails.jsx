import YouTubePlayer from './youtube/YouTubePlayer';

const extractYouTubeId = (url) => {
  if (!url) return null;
  const match = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|v\/|live\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  return match ? match[1] : null;
};

const SideVideo = ({ src, autoPlay, label }) => {
  const ytId = extractYouTubeId(src);
  if (ytId) {
    return (
      <div className="w-full rounded-2xl shadow-lg aspect-[16/27] overflow-hidden relative">
        <YouTubePlayer videoId={ytId} title={label} />
      </div>
    );
  }
  return (
    <video
      src={src}
      controls
      muted
      loop
      autoPlay={autoPlay}
      playsInline
      className="w-full rounded-2xl shadow-lg aspect-[16/27] object-cover"
      aria-label={label}
    />
  );
};

export default function BlogDetails({ post = {}, leftVideoUrl, rightVideoUrl, autoPlay = true }) {
  const hasLeft = Boolean(leftVideoUrl);
  const hasRight = Boolean(rightVideoUrl);

  // Adapt the grid template to whichever side videos exist so empty
  // slots collapse gracefully instead of leaving a blank 260px column.
  const gridCols =
    hasLeft && hasRight
      ? 'lg:grid-cols-[260px_1fr_260px]'
      : hasLeft
      ? 'lg:grid-cols-[260px_1fr]'
      : hasRight
      ? 'lg:grid-cols-[1fr_260px]'
      : 'lg:grid-cols-1';

  const image = post?.featuredImage || post?.image;
  const title = post?.title || 'Untitled';
  const body = post?.content || post?.excerpt || '';

  const imageClassName =
    'w-full h-[420px] sm:h-[560px] rounded-2xl object-cover shadow-md mb-6';

  const paragraphs = (body || '')
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .filter(Boolean);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className={`grid grid-cols-1 gap-8 items-start ${gridCols}`}>
        {/* Left sidebar video — renders first so mobile stacks L -> Center -> R */}
        {hasLeft && (
          <div className="lg:sticky lg:top-6">
            <SideVideo src={leftVideoUrl} autoPlay={autoPlay} label="Left sidebar video" />
          </div>
        )}

        {/* Primary blog content (center column on desktop).
            When there are no side videos, center it (capped width) instead of
            spanning the full 7xl width, so the reading column is centered. */}
        <article className={`min-w-0 ${!hasLeft && !hasRight ? 'max-w-4xl mx-auto' : ''}`}>
          {image ? (
            <img
              src={image}
              alt={title}
              className={imageClassName}
              loading="lazy"
            />
          ) : (
            /* Reserve the same space when no image exists so the body
               text never shifts up into the image slot. */
            <div className={`${imageClassName} border-2 border-dashed border-gray-200 flex items-center justify-center text-gray-400 italic`}>
              No image
            </div>
          )}
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 leading-tight">
            {title}
          </h1>
          {paragraphs.length > 0 ? (
            paragraphs.map((p, i) => (
              <p
                key={i}
                className="text-gray-700 text-base md:text-lg leading-relaxed mb-4"
              >
                {p}
              </p>
            ))
          ) : (
            <p className="text-gray-500 italic">No content available.</p>
          )}
        </article>

        {/* Right sidebar video — renders last */}
        {hasRight && (
          <div className="lg:sticky lg:top-6">
            <SideVideo src={rightVideoUrl} autoPlay={autoPlay} label="Right sidebar video" />
          </div>
        )}
      </div>
    </div>
  );
}
