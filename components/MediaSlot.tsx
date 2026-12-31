type MediaSlotProps = {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
};

const existingImages = new Set([
  '/images/education-placeholder.png',
  '/images/education.jpg',
  '/images/environment.jpeg',
  '/images/health-placeholder.png',
  '/images/hero-water-conservation.png',
  '/images/natural-farming.jpg',
  '/images/prerna-foundation-logo.webp',
  '/images/president.jpg',
  '/images/program-1.jpg',
  '/images/program-2.jpg',
  '/images/skill-development.jpg',
  '/images/water-conservation-feature.JPG',
  '/images/water-conservation.jpeg',
]);

export function ImagePlaceholder({
  src,
  alt,
  className = '',
}: MediaSlotProps) {
  return (
    <div
      className={`image-placeholder ${className}`.trim()}
      role="img"
      aria-label={`${alt}. Image placeholder for ${src}`}
      data-image-placeholder={src}
    >
      <span className="image-placeholder-mark" aria-hidden="true">▧</span>
      <span>Image placeholder</span>
      <small>{src.split('/').pop()}</small>
    </div>
  );
}

export function ImageSlot({ src, alt, className, loading = 'lazy' }: MediaSlotProps) {
  if (!existingImages.has(src)) {
    return <ImagePlaceholder src={src} alt={alt} className={className} />;
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={loading}
      decoding="async"
    />
  );
}
