"use client";

import { useEffect, useState } from "react";
import { Theme, applyTheme, getStoredTheme, themeNames } from "@/lib/themes";

export default function ThemeBar() {
  const [currentTheme, setCurrentTheme] = useState<Theme>('scarlet');

  useEffect(() => {
    // Load saved theme or default to scarlet
    const savedTheme = getStoredTheme();
    setCurrentTheme(savedTheme);
    applyTheme(savedTheme);
  }, []);

  const handleThemeChange = (theme: Theme) => {
    setCurrentTheme(theme);
    applyTheme(theme);
  };

  const themeColors: Theme[] = ['scarlet', 'gray', 'classic', 'buckeye'];
  const colorMap: Record<Theme, string> = {
    scarlet: 'bg-scarlet',
    gray: 'bg-secondary',
    classic: 'bg-primary',
    buckeye: 'bg-accent',
  };

  return (
    <div className="relative flex flex-col items-center justify-center h-screen w-full">
      {/* Vertical bar - thick enough to contain circles */}
      <div className="w-16 h-screen bg-border flex flex-col items-center justify-start py-8 relative">
        {/* All colored circles stacked vertically at the top */}
        <div className="flex flex-col items-center gap-4 pt-4">
          {themeColors.map((theme) => (
            <button
              key={theme}
              onClick={() => handleThemeChange(theme)}
              className={`w-10 h-10 rounded-full border-2 transition-all ${
                currentTheme === theme
                  ? 'border-foreground scale-110 ring-2 ring-foreground ring-offset-2'
                  : 'border-background hover:scale-105'
              } ${colorMap[theme]}`}
              aria-label={`Switch to ${themeNames[theme]} theme`}
            />
          ))}
        </div>
        
        {/* Text label that appears below circles - only shows active theme, rotated 90 degrees */}
        {currentTheme && (
          <div 
            className="mt-8 flex items-center justify-center"
            style={{ 
              height: '4rem',
              width: '1.5rem',
            }}
          >
            <div
              className="text-sm font-medium uppercase tracking-wider text-foreground whitespace-nowrap"
              style={{ 
                transform: 'rotate(90deg)',
                transformOrigin: 'center',
              }}
            >
              {themeNames[currentTheme]}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
