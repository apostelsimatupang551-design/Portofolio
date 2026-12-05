import { useEffect, useState } from 'react';

interface ScrambleTextProps {
  text: string;
  className?: string;
  triggerKey?: string | number;
}

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&*';

export function ScrambleText({ text, className = '', triggerKey }: ScrambleTextProps) {
  const [display, setDisplay] = useState(text);

  const runScramble = () => {
    let iteration = 0;
    const interval = window.setInterval(() => {
      setDisplay(
        text
          .split('')
          .map((char, idx) => {
            if (char === ' ') return ' ';
            if (idx < iteration) return text[idx];
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join('')
      );

      iteration += 0.55;
      if (iteration >= text.length) {
        clearInterval(interval);
        setDisplay(text);
      }
    }, 24);
    return interval;
  };

  useEffect(() => {
    const id = runScramble();
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, triggerKey]);

  return (
    <span
      onMouseEnter={() => runScramble()}
      className={className}
    >
      {display}
    </span>
  );
}
