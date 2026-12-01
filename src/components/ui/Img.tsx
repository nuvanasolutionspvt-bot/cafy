import { useState, type ImgHTMLAttributes } from 'react';
import { imgSrcSet, imgUrl, type ImageAsset } from '../../data/images';

interface Props extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'alt'> {
  image: ImageAsset;
  /** Rendered width hint used for the default src */
  width?: number;
  /** `sizes` attribute for responsive loading */
  sizes?: string;
  /** Load immediately (above the fold) instead of lazily */
  priority?: boolean;
}

/**
 * Responsive, lazy-loaded image with a graceful branded fallback,
 * so a missing photo never shows a broken-image icon.
 */
export function Img({ image, width = 1000, sizes = '100vw', priority = false, className = '', ...rest }: Props) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={image.alt}
        className={`flex items-center justify-center bg-gradient-to-br from-coffee to-choco text-beige ${className}`}
      >
        <span className="px-4 text-center font-serif text-lg italic opacity-80">{image.alt}</span>
      </div>
    );
  }

  return (
    <img
      src={imgUrl(image.src, width)}
      srcSet={imgSrcSet(image.src)}
      sizes={sizes}
      alt={image.alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
      onError={() => setFailed(true)}
      className={className}
      draggable={false}
      {...rest}
    />
  );
}
