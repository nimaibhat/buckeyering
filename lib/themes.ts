export type Theme = 'scarlet' | 'gray' | 'classic' | 'buckeye';

export interface ThemeColors {
  background: string;
  foreground: string;
  primary: string;
  primaryForeground: string;
  secondary: string;
  secondaryForeground: string;
  muted: string;
  mutedForeground: string;
  accent: string;
  card: string;
  border: string;
  scarlet: string;
  scarletDark: string;
  cream: string;
}

export const themes: Record<Theme, ThemeColors> = {
  // Theme 1: Scarlet (Default) - Classic Ohio State with warm cream and scarlet
  scarlet: {
    background: '40 30% 97%',
    foreground: '0 0% 15%',
    primary: '0 100% 36%',
    primaryForeground: '0 0% 100%',
    secondary: '0 0% 30%',
    secondaryForeground: '0 0% 100%',
    muted: '40 15% 92%',
    mutedForeground: '0 0% 40%',
    accent: '40 40% 94%',
    card: '0 0% 100%',
    border: '40 20% 85%',
    scarlet: '0 100% 36%',
    scarletDark: '0 100% 28%',
    cream: '40 40% 96%',
  },
  // Theme 2: Gray - Sophisticated gray with scarlet accents
  gray: {
    background: '0 0% 96%',
    foreground: '0 0% 15%',
    primary: '0 100% 36%',
    primaryForeground: '0 0% 100%',
    secondary: '0 0% 35%',
    secondaryForeground: '0 0% 100%',
    muted: '0 0% 92%',
    mutedForeground: '0 0% 45%',
    accent: '0 0% 94%',
    card: '0 0% 100%',
    border: '0 0% 85%',
    scarlet: '0 100% 36%',
    scarletDark: '0 100% 28%',
    cream: '0 0% 95%',
  },
  // Theme 3: Classic - Traditional Ohio State colors with deeper tones
  classic: {
    background: '30 25% 95%',
    foreground: '0 0% 12%',
    primary: '0 100% 32%',
    primaryForeground: '0 0% 100%',
    secondary: '0 0% 28%',
    secondaryForeground: '0 0% 100%',
    muted: '30 15% 90%',
    mutedForeground: '0 0% 38%',
    accent: '30 30% 92%',
    card: '0 0% 100%',
    border: '30 20% 83%',
    scarlet: '0 100% 32%',
    scarletDark: '0 100% 24%',
    cream: '30 30% 94%',
  },
  // Theme 4: Buckeye - Rich scarlet with warm beige
  buckeye: {
    background: '35 35% 96%',
    foreground: '0 0% 14%',
    primary: '0 100% 38%',
    primaryForeground: '0 0% 100%',
    secondary: '0 0% 32%',
    secondaryForeground: '0 0% 100%',
    muted: '35 20% 93%',
    mutedForeground: '0 0% 42%',
    accent: '35 40% 95%',
    card: '0 0% 100%',
    border: '35 25% 87%',
    scarlet: '0 100% 38%',
    scarletDark: '0 100% 30%',
    cream: '35 40% 97%',
  },
};

export function applyTheme(theme: Theme) {
  // Validate theme and fallback to default if invalid
  if (!theme || !themes[theme]) {
    theme = 'scarlet';
  }
  
  const colors = themes[theme];
  if (!colors) {
    console.error(`Theme "${theme}" not found, using default`);
    return;
  }
  
  const root = document.documentElement;
  
  // Map camelCase keys to kebab-case CSS variables
  const cssVarMap: Record<string, string> = {
    background: '--background',
    foreground: '--foreground',
    primary: '--primary',
    primaryForeground: '--primary-foreground',
    secondary: '--secondary',
    secondaryForeground: '--secondary-foreground',
    muted: '--muted',
    mutedForeground: '--muted-foreground',
    accent: '--accent',
    card: '--card',
    border: '--border',
    scarlet: '--scarlet',
    scarletDark: '--scarlet-dark',
    cream: '--cream',
  };
  
  Object.entries(colors).forEach(([key, value]) => {
    const cssVar = cssVarMap[key] || `--${key}`;
    root.style.setProperty(cssVar, value);
  });
  
  // Store theme in localStorage
  if (typeof window !== 'undefined') {
    localStorage.setItem('theme', theme);
  }
}

export function getStoredTheme(): Theme {
  if (typeof window === 'undefined') return 'scarlet';
  const stored = localStorage.getItem('theme') as Theme;
  // Validate that the stored theme is valid
  if (stored && themes[stored]) {
    return stored;
  }
  return 'scarlet';
}

export const themeNames: Record<Theme, string> = {
  scarlet: 'scarlet',
  gray: 'gray',
  classic: 'classic',
  buckeye: 'buckeye',
};

