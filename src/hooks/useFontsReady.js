import { useEffect, useState } from "react";

const DEFAULT_FONTS = [
  '500 1em "Recursive"',
  '600 1em "Recursive"',
  '700 1em "Recursive"',
  '800 1em "Recursive"',
  '500 1em "Fira Sans Condensed"',
  '1em "remixicon"',
];

const useFontsReady = (timeoutMs = 3000, fonts = DEFAULT_FONTS) => {
  const [fontsReady, setFontsReady] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const markReady = () => {
      if (!cancelled) {
        setFontsReady(true);
      }
    };

    const timeoutId = setTimeout(markReady, timeoutMs);

    if (typeof document !== "undefined" && document.fonts) {
      const fontLoads = [
        ...fonts.map((font) => document.fonts.load(font)),
        document.fonts.ready,
      ];

      Promise.all(fontLoads.map((p) => p.catch(() => null))).then(() => {
        clearTimeout(timeoutId);
        markReady();
      });
    } else {
      clearTimeout(timeoutId);
      markReady();
    }

    return () => {
      cancelled = true;
      clearTimeout(timeoutId);
    };
  }, [timeoutMs, fonts]);

  return fontsReady;
};

export default useFontsReady;
