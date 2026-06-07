import React, { useState, useRef, useEffect } from "react";
import OptimizedImage from "./OptimizedImage";

interface BeforeAfterSliderProps {
  beforeImg: string;
  afterImg: string;
  title?: string;
  aspectRatio?: string; // e.g. "aspect-[16/10]"
}

export default function BeforeAfterSlider({
  beforeImg,
  afterImg,
  title,
  aspectRatio = "aspect-[16/10]"
}: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50); // 0 to 100
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const position = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(position);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    if (e.touches && e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);
    if (isDragging) {
      window.addEventListener("mouseup", handleMouseUp);
      window.addEventListener("touchend", handleMouseUp);
    }
    return () => {
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchend", handleMouseUp);
    };
  }, [isDragging]);

  return (
    <div className="flex flex-col space-y-2 w-full" id={`ba-slider-${title ? title.toLowerCase().replace(/\s+/g, "-") : "normal"}`}>
      {title && (
        <span className="text-xs font-mono text-zinc-400 select-none block uppercase tracking-wider mb-1">
          {title}
        </span>
      )}
      
      <div
        ref={containerRef}
        className={`relative ${aspectRatio} w-full rounded-xl overflow-hidden shadow-2xl border border-zinc-850 select-none cursor-ew-resize`}
        onMouseDown={() => setIsDragging(true)}
        onTouchStart={() => setIsDragging(true)}
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
      >
        {/* After State (Right/Full Background) */}
        <div className="absolute inset-0 w-full h-full pointer-events-none">
          <OptimizedImage
            src={afterImg}
            alt="Setelah"
            aspectRatioClassName="w-full h-full"
            className="w-full h-full object-cover"
          />
          {/* Label "SETELAH" */}
          <span className="absolute bottom-4 right-4 bg-orange-600/95 backdrop-blur-sm text-white font-mono px-3 py-1 rounded text-xs font-bold uppercase tracking-wider shadow-inner z-20">
            Setelah (After)
          </span>
        </div>

        {/* Before State (Left/Clipped overlay) */}
        <div
          className="absolute inset-y-0 left-0 h-full overflow-hidden border-r-2 border-white z-10 pointer-events-none shadow-[2px_0_10px_rgba(0,0,0,0.4)]"
          style={{ width: `${sliderPosition}%` }}
        >
          {/* We must keep the image size at 100% of the slider container parent so it doesn't compress or warp when we narrow the overlay wrapper */}
          <div className="absolute inset-y-0 left-0 w-[400px] md:w-[600px] lg:w-[800px] xl:w-[1200px] h-full" style={{ width: containerRef.current?.getBoundingClientRect().width || "100%" }}>
            <OptimizedImage
              src={beforeImg}
              alt="Sebelum"
              aspectRatioClassName="w-full h-full"
              className="w-full h-full object-cover"
            />
          </div>
          {/* Label "SEBELUM" */}
          <span className="absolute bottom-4 left-4 bg-zinc-900/95 backdrop-blur-sm text-zinc-300 font-mono px-3 py-1 rounded text-xs font-bold uppercase tracking-wider shadow-inner z-20">
            Sebelum (Before)
          </span>
        </div>

        {/* Sliding Indicator Handle */}
        <div
          className="absolute inset-y-0 z-30 transition-shadow duration-150 flex items-center justify-center pointer-events-none"
          style={{ left: `${sliderPosition}%` }}
        >
          {/* The handle button itself */}
          <div className={`w-10 h-10 -ml-5 rounded-full bg-orange-600 hover:bg-orange-500 shadow-[0_0_20px_rgba(0,0,0,0.6)] border-2 border-white flex items-center justify-center text-white scale-100 ${isDragging ? "ring-4 ring-orange-400/50 scale-110" : ""}`}>
            <svg
              className="w-5 h-5 animate-pulse"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M8 9l-4 4 4 4m8 0l4-4-4-4"
              />
            </svg>
          </div>
        </div>
      </div>
      <p className="text-center text-xs text-zinc-500 mt-1 select-none font-sans italic">
        * Geser atau sentuh tombol orange di atas untuk membandingkan kondisi Sebelum dan Setelah
      </p>
    </div>
  );
}
