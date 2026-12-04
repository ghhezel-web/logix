
import React from 'react';
import type { Theme, ColorTheme, Language } from '../types';

interface ThemeToggleProps {
    theme: Theme;
    setTheme: React.Dispatch<React.SetStateAction<Theme>>;
    colorTheme?: ColorTheme;
    language?: Language;
}

const SunIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-yellow-400">
        <circle cx="12" cy="12" r="5"></circle>
        <line x1="12" y1="1" x2="12" y2="3"></line>
        <line x1="12" y1="21" x2="12" y2="23"></line>
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
        <line x1="1" y1="12" x2="3" y2="12"></line>
        <line x1="21" y1="12" x2="23" y2="12"></line>
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
    </svg>
);

const MoonIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-400">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
    </svg>
);

export const ThemeToggle: React.FC<ThemeToggleProps> = ({
    theme,
    setTheme,
    colorTheme = 'default',
    language = 'en',
}) => {
    const isRTL = language === 'ar';

    const toggleTheme = () => {
        setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
    };

    const focusRingMap: Record<ColorTheme, string> = {
        default: 'focus:ring-orange-500',
        violet: 'focus:ring-purple-500',
        monochrome: 'focus:ring-neutral-400',
        pink: 'focus:ring-pink-400',
    };

    const transformStyle = theme === 'dark'
        ? (isRTL ? 'translateX(-1.5rem)' : 'translateX(1.5rem)')
        : 'translateX(0)';

    return (
        <button
            onClick={toggleTheme}
            className={`relative w-14 h-8 shrink-0 rounded-full bg-slate-200 dark:bg-slate-700 transition-colors duration-300 focus:outline-none focus:ring-2 ${focusRingMap[colorTheme]}`}
            aria-label="Toggle theme"
        >
            <div
                className="absolute top-1 start-1 w-6 h-6 rounded-full bg-white flex items-center justify-center shadow-sm"
                style={{
                    transform: transformStyle,
                    transition: 'transform 250ms cubic-bezier(0.4, 0, 0.2, 1)',
                }}
            >
                {theme === 'dark' ? <MoonIcon /> : <SunIcon />}
            </div>
        </button>
    );
};
