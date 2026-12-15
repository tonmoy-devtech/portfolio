import { useEffect, useState } from "react";
import useInView from "../../hooks/useInView";

// Counts up from 0 to the number in `value` (e.g. "3.5+") once it scrolls into view.
// Whole numbers tick by (1, 2, 3...) and the exact value, decimals included, lands at the end.
const CountUp = ({ value, duration = 1500, className = "" }) => {
  const match = String(value).match(/^([^\d]*)(\d+(?:\.\d+)?)(.*)$/);
  const [ref, inView] = useInView();
  const [display, setDisplay] = useState(match ? `${match[1]}0${match[3]}` : value);

  useEffect(() => {
    if (!match || !inView) return;
    const [, prefix, numStr, suffix] = match;
    const target = parseFloat(numStr);
    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion) {
      setDisplay(value);
      return;
    }

    let frame;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3); // easeOutCubic
      if (t < 1) {
        setDisplay(`${prefix}${Math.floor(eased * target)}${suffix}`);
        frame = requestAnimationFrame(tick);
      } else {
        setDisplay(`${prefix}${numStr}${suffix}`);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, value, duration]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      <span aria-hidden="true">{display}</span>
      <span className="sr-only">{value}</span>
    </span>
  );
};

export default CountUp;
