import { useEffect, useState } from "react";

export default function useTypedLines(lines, speed = 22, startDelay = 200) {
  const [rendered, setRendered] = useState([]);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion) {
      setRendered(lines);
      setDone(true);
      return;
    }

    let cancelled = false;
    let lineIndex = 0;
    let charIndex = 0;
    const output = [];

    const timer = setTimeout(function typeChar() {
      if (cancelled) return;
      if (lineIndex >= lines.length) {
        setDone(true);
        return;
      }
      const currentLine = lines[lineIndex];
      charIndex += 1;
      output[lineIndex] = currentLine.slice(0, charIndex);
      setRendered([...output]);

      if (charIndex >= currentLine.length) {
        lineIndex += 1;
        charIndex = 0;
        setTimeout(typeChar, 120);
      } else {
        setTimeout(typeChar, speed);
      }
    }, startDelay);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };

  }, []);

  return { rendered, done };
}
