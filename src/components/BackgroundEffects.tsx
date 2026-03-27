import React, { useEffect, useState } from 'react';

export const Snowfall: React.FC = () => {
  const [flakes, setFlakes] = useState<{ id: number; left: number; size: number; duration: number; delay: number; symbol: string }[]>([]);

  useEffect(() => {
    const symbols = ['❄', '❅', '❆', '·', '*'];
    const newFlakes = Array.from({ length: 55 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: 8 + Math.random() * 10,
      duration: 6 + Math.random() * 14,
      delay: -Math.random() * 20,
      symbol: symbols[Math.floor(Math.random() * symbols.length)],
    }));
    setFlakes(newFlakes);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {flakes.map((flake) => (
        <span
          key={flake.id}
          className="flake absolute top-[-10px] text-white/70 select-none snow-fall"
          style={{
            left: `${flake.left}%`,
            fontSize: `${flake.size}px`,
            animationDuration: `${flake.duration}s`,
            animationDelay: `${flake.delay}s`,
            opacity: 0.3 + Math.random() * 0.4,
          }}
        >
          {flake.symbol}
        </span>
      ))}
    </div>
  );
};

export const Stars: React.FC = () => {
  const [stars, setStars] = useState<{ id: number; left: number; top: number; size: number; duration: number; delay: number }[]>([]);

  useEffect(() => {
    const newStars = Array.from({ length: 120 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: 0.8 + Math.random() * 2,
      duration: 2 + Math.random() * 4,
      delay: -Math.random() * 5,
    }));
    setStars(newStars);
  }, []);

  return (
    <div className="absolute top-0 left-0 right-0 h-[60%] z-1">
      {stars.map((star) => (
        <div
          key={star.id}
          className="star absolute bg-white rounded-full star-twinkle"
          style={{
            left: `${star.left}%`,
            top: `${star.top}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animationDuration: `${star.duration}s`,
            animationDelay: `${star.delay}s`,
          }}
        />
      ))}
    </div>
  );
};
