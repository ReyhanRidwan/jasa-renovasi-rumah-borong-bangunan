import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface OptimizedImageProps {
  src: string;
  alt: string;
  className?: string;
  wrapperClassName?: string;
  aspectRatioClassName?: string; // e.g. "aspect-video", "aspect-square", "aspect-[4/3]", etc.
}

export default function OptimizedImage({
  src,
  alt,
  className = "w-full h-full object-cover",
  wrapperClassName = "",
  aspectRatioClassName = "aspect-[16/10]" // default aspect ratio to prevent CLS
}: OptimizedImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isError, setIsError] = useState(false);

  const handleLoad = () => {
    setIsLoaded(true);
  };

  const handleError = () => {
    setIsError(true);
  };

  // Fallback styling / SVG placeholder when image fails to load
  const fallbackSvg = (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-zinc-900 border border-zinc-850 p-4 text-center">
      <svg
        className="w-10 h-10 text-zinc-500 mb-2"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
        />
      </svg>
      <span className="text-xs text-zinc-500 font-mono">Gambar tidak tersedia</span>
    </div>
  );

  return (
    <div
      className={`relative overflow-hidden bg-zinc-800 ${aspectRatioClassName} ${wrapperClassName}`}
      id={`opt-img-wrap-${alt.toLowerCase().replace(/[^a-z0-h]/g, "-")}`}
    >
      {/* Skeleton screen overlay while loading */}
      {!isLoaded && !isError && (
        <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-zinc-800 via-zinc-700 to-zinc-800" />
      )}

      {isError ? (
        fallbackSvg
      ) : (
        <motion.img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onLoad={handleLoad}
          onError={handleError}
          referrerPolicy="no-referrer"
          className={`${className} ${isLoaded ? "opacity-100" : "opacity-0"}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: isLoaded ? 1 : 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
      )}
    </div>
  );
}
