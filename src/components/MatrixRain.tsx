import { useEffect, useRef } from 'react';

interface MatrixRainProps {
  boosted?: boolean;
}

export function MatrixRain({ boosted = false }: MatrixRainProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId = 0;
    const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノ{}[]<>/\\=+-*$#@%';
    const fontSize = 14;
    let columns = 0;
    let drops: number[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      columns = Math.floor(canvas.width / fontSize);
      drops = Array.from({ length: columns }, () => Math.random() * -40);
    };

    resize();
    window.addEventListener('resize', resize);

    let lastTime = 0;
    const interval = boosted ? 34 : 62;

    const draw = (time: number) => {
      animationId = requestAnimationFrame(draw);
      if (time - lastTime < interval) return;
      lastTime = time;

      ctx.fillStyle = boosted ? 'rgba(6, 8, 13, 0.09)' : 'rgba(6, 8, 13, 0.16)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.font = `${fontSize}px "JetBrains Mono", monospace`;

      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        const isBright = Math.random() > 0.96;
        ctx.fillStyle = isBright
          ? '#a5f3fc'
          : boosted
            ? 'rgba(16, 185, 129, 0.65)'
            : 'rgba(0, 240, 255, 0.18)';

        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i] += boosted ? 1.15 : 0.75;
      }
    };

    animationId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, [boosted]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`fixed inset-0 z-0 pointer-events-none transition-opacity duration-500 ${
        boosted ? 'opacity-65' : 'opacity-35'
      }`}
    />
  );
}
