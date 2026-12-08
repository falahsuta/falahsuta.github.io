import { useEffect, useState } from "react";
import { isMobile } from "react-device-detect";

const DEFAULT_BREAKPOINT_PX = 860;

const getIsCompact = (breakpointPx) => {
  if (isMobile) return true;
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia(`(max-width: ${breakpointPx}px)`).matches;
};

const useIsCompactLayout = (breakpointPx = DEFAULT_BREAKPOINT_PX) => {
  const [isCompact, setIsCompact] = useState(() => getIsCompact(breakpointPx));

  useEffect(() => {
    if (isMobile || typeof window === "undefined" || !window.matchMedia) {
      return;
    }

    const mediaQuery = window.matchMedia(`(max-width: ${breakpointPx}px)`);
    const handleChange = (e) => setIsCompact(e.matches);

    setIsCompact(mediaQuery.matches);

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", handleChange);
      return () => mediaQuery.removeEventListener("change", handleChange);
    }

    mediaQuery.addListener(handleChange);
    return () => mediaQuery.removeListener(handleChange);
  }, [breakpointPx]);

  return isCompact;
};

export default useIsCompactLayout;
