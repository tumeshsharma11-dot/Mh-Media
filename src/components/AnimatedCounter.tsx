import { useEffect, useState, useRef } from 'react';

interface AnimatedCounterProps {
  value: string;
}

export default function AnimatedCounter({ value }: AnimatedCounterProps) {
  const [displayValue, setDisplayValue] = useState('0');
  const numericValue = parseInt(value.replace(/[^0-9]/g, ''));
  const suffix = value.replace(/[0-9]/g, '');
  const elementRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let started = false;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started) {
          started = true;
          let start = 0;
          const end = numericValue;
          if (isNaN(end)) {
            setDisplayValue(value);
            return;
          }
          const duration = 1500; // ms
          const stepTime = Math.abs(Math.floor(duration / end));
          const timer = setInterval(() => {
            start += Math.ceil(end / 40); // larger step for smoothness
            if (start >= end) {
              clearInterval(timer);
              setDisplayValue(value);
            } else {
              setDisplayValue(start + suffix);
            }
          }, Math.max(stepTime, 20));
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [value, numericValue, suffix]);

  return <span ref={elementRef}>{displayValue}</span>;
}
