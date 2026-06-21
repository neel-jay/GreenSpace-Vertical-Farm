import type { ImgHTMLAttributes } from 'react';

interface OptimizedImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
}

/**
 * Renders a <picture> element with WebP source + JPG fallback.
 * Detects WebP path by replacing .jpg extension with .webp.
 * Includes loading="lazy" by default.
 */
export function OptimizedImage({ src, alt, className, loading = 'lazy', ...rest }: OptimizedImageProps) {
  // If src is relative and a .jpg, derive WebP path
  const webpSrc = src.endsWith('.jpg') ? src.replace(/\.jpg$/, '.webp') : src;
  const fallbackSrc = src;

  return (
    <picture>
      <source srcSet={webpSrc} type="image/webp" />
      <img
        src={fallbackSrc}
        alt={alt}
        loading={loading}
        className={className}
        {...rest}
      />
    </picture>
  );
}
