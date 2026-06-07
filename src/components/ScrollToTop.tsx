import { useEffect } from "react";

interface ScrollToTopProps {
  watchValue: string; // The active tab/route
}

export default function ScrollToTop({ watchValue }: ScrollToTopProps) {
  useEffect(() => {
    // When watchValue changes, scroll to top of window instantly
    window.scrollTo({
      top: 0,
      behavior: "auto" // 'auto' behaves as 'instant' in modern browsers
    });
  }, [watchValue]);

  return null;
}
