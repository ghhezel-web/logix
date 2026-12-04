import React from 'react';
import { ThemeToggle } from './ThemeToggle';
import { AccessibilityToggle } from './AccessibilityToggle';
import type { Theme, ColorTheme, Language } from '../types';
import { getTranslation } from '../services/translations';

interface HeaderProps {
    theme: Theme;
    setTheme: React.Dispatch<React.SetStateAction<Theme>>;
    isAccessibilityModeOn: boolean;
    setIsAccessibilityModeOn: React.Dispatch<React.SetStateAction<boolean>>;
    colorTheme?: ColorTheme;
    onOpenSettings: () => void;
    language?: Language;
}

const SettingsGearIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3"></circle>
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
    </svg>
);

export const Header: React.FC<HeaderProps> = ({
    theme,
    setTheme,
    isAccessibilityModeOn,
    setIsAccessibilityModeOn,
    colorTheme = 'default',
    onOpenSettings,
    language = 'en',
}) => {
    const t = getTranslation(language);

    const dotColorMap: Record<ColorTheme, string> = {
        default: 'text-orange-500',
        violet: 'text-purple-500',
        monochrome: 'text-neutral-900 dark:text-white',
        pink: 'text-pink-500',
    };

    const focusRingMap: Record<ColorTheme, string> = {
        default: 'focus:ring-orange-500',
        violet: 'focus:ring-purple-500',
        monochrome: 'focus:ring-neutral-400',
        pink: 'focus:ring-pink-400',
    };

    return (
        <header className="flex justify-between items-center">
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-800 dark:text-white flex items-baseline">
                <span>{t.appName}</span>
                <span className={`${dotColorMap[colorTheme]} transition-colors duration-300`}>.</span>
            </h1>

            <div className="flex items-center gap-2">
                {/* Settings button placed at the top and to the left of the toggle buttons */}
                <button
                    id="tour-settings"
                    onClick={onOpenSettings}
                    className={`h-8 w-9 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-300 dark:hover:bg-slate-600 transition-all duration-200 focus:outline-none focus:ring-2 ${focusRingMap[colorTheme]} shadow-sm active:scale-95 group`}
                    title={`${t.settingsToggle} (S)`}
                    aria-label={t.settingsToggle}
                >
                    <span className="transform transition-transform duration-300 group-hover:rotate-45">
                        <SettingsGearIcon />
                    </span>
                </button>

                <AccessibilityToggle 
                    isAccessibilityModeOn={isAccessibilityModeOn} 
                    setIsAccessibilityModeOn={setIsAccessibilityModeOn} 
                />
                <ThemeToggle 
                    theme={theme} 
                    setTheme={setTheme} 
                    colorTheme={colorTheme}
                    language={language}
                />
            </div>
        </header>
    );
};
