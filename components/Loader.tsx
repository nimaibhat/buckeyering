"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function Loader() {
  const [isVisible, setIsVisible] = useState(true);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    // Start animation after mount
    setTimeout(() => setIsAnimating(true), 100);
    
    // Hide loader after animation completes
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 2000); // Show for 2 seconds total

    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-background transition-opacity duration-500 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div
        className={`flex flex-col items-center gap-6 transition-all duration-700 ${
          isAnimating
            ? "opacity-100 scale-100"
            : "opacity-0 scale-90"
        }`}
      >
        {/* Red ring loader */}
        <div className="relative w-32 h-32 shadow-none">
          {/* Animated ring segment */}
          <svg className="absolute inset-0 w-full h-full transform -rotate-90 shadow-none" viewBox="0 0 128 128" style={{ filter: 'none' }}>
            <circle
              cx="64"
              cy="64"
              r="56"
              fill="none"
              stroke="hsl(0, 100%, 36%)"
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray={`${isAnimating ? 352 : 0} 352`}
              className="transition-all duration-1000 ease-out"
              style={{
                transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
                filter: 'none'
              }}
            />
          </svg>
          {/* Brutus logo in center */}
          <div className="absolute inset-6 flex items-center justify-center shadow-none">
            <Image
              src="/brutus_logo.png"
              alt="Brutus Buckeye"
              width={80}
              height={80}
              className="object-contain shadow-none"
              style={{ filter: 'none' }}
              priority
            />
          </div>
        </div>
      </div>
    </div>
  );
}
