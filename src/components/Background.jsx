import React, { useEffect, useState } from 'react';

const DOODLE_TYPES = ['atom', 'wave', 'orbit', 'lightning', 'formula'];

function Doodle({ type }) {
  switch (type) {
    case 'atom':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle cx="50" cy="50" r="8" fill="none" stroke="currentColor" strokeWidth="2" />
          {[0, 60, 120].map((r) => (
            <ellipse key={r} cx="50" cy="50" rx="35" ry="15" fill="none" stroke="currentColor" strokeWidth="2" transform={`rotate(${r} 50 50)`} />
          ))}
        </svg>
      );
    case 'wave':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M10,50 Q25,30 40,50 T70,50 T100,50" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M10,40 Q25,20 40,40 T70,40 T100,40" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.6" />
        </svg>
      );
    case 'orbit':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
          <circle cx="80" cy="50" r="5" fill="currentColor" />
          <circle cx="50" cy="50" r="10" fill="currentColor" opacity="0.8" />
        </svg>
      );
    case 'lightning':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M50,10 L40,45 L55,45 L35,90 L60,50 L45,50 Z" fill="currentColor" />
        </svg>
      );
    case 'formula':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <text x="20" y="40" fontSize="24" fill="currentColor" fontFamily="serif" fontStyle="italic">E</text>
          <text x="40" y="40" fontSize="20" fill="currentColor">=</text>
          <text x="55" y="40" fontSize="24" fill="currentColor" fontFamily="serif" fontStyle="italic">mc</text>
          <text x="80" y="30" fontSize="16" fill="currentColor">2</text>
        </svg>
      );
    default:
      return null;
  }
}

export default function Background({ withDoodles = true }) {
  const [stars, setStars] = useState([]);
  const [doodles, setDoodles] = useState([]);

  useEffect(() => {
    setStars(
      Array.from({ length: 50 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: Math.random() * 2 + 1,
        delay: Math.random() * 3,
      }))
    );
    setDoodles(
      Array.from({ length: 15 }, (_, i) => ({
        id: i,
        type: DOODLE_TYPES[Math.floor(Math.random() * DOODLE_TYPES.length)],
        left: Math.random() * 100,
        top: Math.random() * 100,
        rotation: Math.random() * 360,
        scale: 0.5 + Math.random() * 0.5,
        duration: 20 + Math.random() * 20,
      }))
    );
  }, []);

  return (
    <>
      {stars.map((s) => (
        <div
          key={s.id}
          className="absolute bg-white rounded-full animate-pulse"
          style={{ left: `${s.left}%`, top: `${s.top}%`, width: `${s.size}px`, height: `${s.size}px`, animationDelay: `${s.delay}s` }}
        />
      ))}
      {withDoodles &&
        doodles.map((d) => (
          <div
            key={d.id}
            className="absolute text-white/10 pointer-events-none"
            style={{
              left: `${d.left}%`,
              top: `${d.top}%`,
              width: '80px',
              height: '80px',
              transform: `rotate(${d.rotation}deg) scale(${d.scale})`,
              animation: `float ${d.duration}s infinite ease-in-out`,
            }}
          >
            <Doodle type={d.type} />
          </div>
        ))}
    </>
  );
}
