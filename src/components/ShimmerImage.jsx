import { useState, useEffect, useRef } from "react";

/**
 * Image component that displays a live shimmer skeleton until the image finishes loading.
 * Works cleanly for both fixed-size (h-full / aspect-*) and intrinsic-height (h-auto) images.
 */
export default function ShimmerImage({
  src,
  alt = "",
  className = "",
  wrapperClassName = "",
  skeletonClassName = "",
  loadingMinHeightClass = "",
  bare = false,
  ...rest
}) {
  const imgRef = useRef(null);
  const [loadedSrc, setLoadedSrc] = useState(null);

  const isLoaded = loadedSrc === src;

  useEffect(() => {
    const img = imgRef.current;
    if (!img || !img.complete || img.naturalWidth === 0) return;
    let active = true;
    queueMicrotask(() => {
      if (active) setLoadedSrc(src);
    });
    return () => {
      active = false;
    };
  }, [src]);

  const handleLoad = () => setLoadedSrc(src);
  const handleError = () => setLoadedSrc(src);

  const imgEl = (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      onLoad={handleLoad}
      onError={handleError}
      className={`${className} transition-[opacity,transform] duration-500 ${
        isLoaded ? "opacity-100" : "opacity-0"
      }`}
      {...rest}
    />
  );

  // `bare` mode: caller controls positioning wrapper (must be `relative`)
  if (bare) {
    return (
      <>
        {!isLoaded && (
          <div
            aria-hidden="true"
            className={`img-skeleton absolute inset-0 pointer-events-none ${skeletonClassName}`}
          />
        )}
        {imgEl}
      </>
    );
  }

  return (
    <div
      className={`relative ${
        !isLoaded && loadingMinHeightClass ? loadingMinHeightClass : ""
      } ${wrapperClassName}`}
    >
      {!isLoaded && (
        <div
          aria-hidden="true"
          className={`img-skeleton absolute inset-0 pointer-events-none ${skeletonClassName}`}
        />
      )}
      {imgEl}
    </div>
  );
}
