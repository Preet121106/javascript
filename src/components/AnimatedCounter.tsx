import React, { useEffect, useState } from 'react';

interface AnimatedCounterProps {
  target?: number;
  word?: string;
  duration: number;
  suffix?: string;
  prefix?: string;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  target = 0,
  word,
  duration,
  suffix = '',
  prefix = '',
}) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime = 0;
    let animationId: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      setCount(Math.floor(progress * target));

      if (progress < 1) {
        animationId = requestAnimationFrame(animate);
      }
    };

    animationId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationId);
    };
  }, [target, duration]);

  return (
    <span className="font-bold text-pink-600">
      {prefix}{count}{suffix} {word}
    </span>
  );
};
