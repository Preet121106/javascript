import React, { useEffect, useState } from 'react';
import { Sparkles as SparklesIcon } from 'lucide-react';

interface Sparkle {
  id: number;
  top: number;
  left: number;
  delay: number;
  size: number;
}

export const Sparkles: React.FC = () => {
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);

  useEffect(() => {
    const generateSparkles = () => {
      const newSparkles: Sparkle[] = [];
      for (let i = 0; i < 20; i++) {
        newSparkles.push({
          id: i,
          top: Math.random() * 100,
          left: Math.random() * 100,
          delay: Math.random() * 3,
          size: Math.random() * 0.5 + 0.3,
        });
      }
      setSparkles(newSparkles);
    };

    generateSparkles();
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-5">
      {sparkles.map((sparkle) => (
        <div
          key={sparkle.id}
          className="absolute animate-sparkle"
          style={{
            top: `${sparkle.top}%`,
            left: `${sparkle.left}%`,
            animationDelay: `${sparkle.delay}s`,
            transform: `scale(${sparkle.size})`,
          }}
        >
          <SparklesIcon
            className="text-yellow-300 opacity-40"
            size={16}
          />
        </div>
      ))}
    </div>
  );
};