import React from 'react';
import type { Language, ColorTheme } from '../types';
import { getTranslation } from '../services/translations';

interface HelpProps {
    language?: Language;
    colorTheme?: ColorTheme;
    onReplayTour?: () => void;
}

const CompassIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon>
    </svg>
);

export const Help: React.FC<HelpProps> = ({ language = 'en', colorTheme = 'default', onReplayTour }) => {
    const t = getTranslation(language);

    const replayThemeMap: Record<ColorTheme, string> = {
        default: 'bg-orange-500 hover:bg-orange-600 text-white focus:ring-orange-500',
        violet: 'bg-purple-600 hover:bg-purple-700 text-white focus:ring-purple-500',
        monochrome: 'bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 hover:bg-neutral-800 dark:hover:bg-neutral-100 focus:ring-neutral-400 font-bold',
        pink: 'bg-pink-500 hover:bg-pink-600 text-white focus:ring-pink-400',
    };

    return (
        <div className="prose prose-sm prose-slate dark:prose-invert max-w-none text-slate-700 dark:text-slate-300">
            <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">{t.helpTitle}</h2>
            <p>{t.helpIntro}</p>

            {onReplayTour && (
                <div className="not-prose my-4">
                    <button
                        type="button"
                        onClick={onReplayTour}
                        className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 shadow-sm focus:outline-none focus:ring-2 active:scale-95 cursor-pointer ${replayThemeMap[colorTheme]}`}
                    >
                        <CompassIcon />
                        <span>{t.replayTour}</span>
                    </button>
                </div>
            )}

            <h3 className="text-lg font-semibold mt-4 text-slate-800 dark:text-slate-100">{t.helpCalculatorTitle}</h3>
            <p>{t.helpCalculatorDesc}</p>
            <ul className="list-disc list-inside space-y-2">
                <li>{t.helpBasicOps}</li>
                <li>
                    <strong>{t.helpScientificFunctions}</strong>
                    <ul className="list-['-_'] list-inside ml-4 mt-1 space-y-1">
                        <li>{t.helpTrig}</li>
                        <li>{t.helpInvTrig}</li>
                        <li>{t.helpLog}</li>
                        <li>{t.helpSqrt}</li>
                        <li>{t.helpYroot}</li>
                        <li>{t.helpPower}</li>
                        <li>{t.helpFactorial}</li>
                        <li>{t.helpPercent}</li>
                    </ul>
                </li>
                <li>{t.helpConstants}</li>
                <li>
                    <strong>{t.helpMemory}</strong>
                    <ul className="list-['-_'] list-inside ml-4 mt-1 space-y-1">
                        <li>{t.helpMC}</li>
                        <li>{t.helpMR}</li>
                        <li>{t.helpMPlus}</li>
                        <li>{t.helpMMinus}</li>
                    </ul>
                </li>
                <li>
                    <strong>{t.helpControls}</strong>
                    <ul className="list-['-_'] list-inside ml-4 mt-1 space-y-1">
                        <li>{t.helpAC}</li>
                        <li>{t.helpC}</li>
                    </ul>
                </li>
            </ul>

            <h3 className="text-lg font-semibold mt-6 text-slate-800 dark:text-slate-100">{t.helpGraphingTitle}</h3>
            <p>{t.helpGraphingDesc}</p>

            <h3 className="text-lg font-semibold mt-6 text-slate-800 dark:text-slate-100">{t.helpShortcutsTitle}</h3>
            <p className="mb-3">{t.helpShortcutsDesc}</p>

            <div className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-2 my-3">
                <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-100/90 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 text-xs sm:text-sm">
                    <kbd className="px-2 py-1 rounded-md bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 font-mono font-bold text-slate-800 dark:text-slate-100 shadow-sm min-w-[28px] text-center">A</kbd>
                    <span className="text-slate-700 dark:text-slate-300 font-medium">{t.shortcutA}</span>
                </div>
                <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-100/90 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 text-xs sm:text-sm">
                    <kbd className="px-2 py-1 rounded-md bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 font-mono font-bold text-slate-800 dark:text-slate-100 shadow-sm min-w-[28px] text-center">S</kbd>
                    <span className="text-slate-700 dark:text-slate-300 font-medium">{t.shortcutS}</span>
                </div>
                <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-100/90 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 text-xs sm:text-sm">
                    <kbd className="px-2 py-1 rounded-md bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 font-mono font-bold text-slate-800 dark:text-slate-100 shadow-sm min-w-[28px] text-center">G</kbd>
                    <span className="text-slate-700 dark:text-slate-300 font-medium">{t.shortcutG}</span>
                </div>
                <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-100/90 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 text-xs sm:text-sm">
                    <kbd className="px-2 py-1 rounded-md bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 font-mono font-bold text-slate-800 dark:text-slate-100 shadow-sm min-w-[28px] text-center">C</kbd>
                    <span className="text-slate-700 dark:text-slate-300 font-medium">{t.shortcutC}</span>
                </div>
                <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-100/90 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 text-xs sm:text-sm">
                    <div className="flex items-center gap-1 shrink-0">
                        <kbd className="px-1.5 py-1 rounded-md bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 font-mono font-bold text-slate-800 dark:text-slate-100 shadow-sm text-center min-w-[22px]">/</kbd>
                        <span className="text-slate-400 text-xs">{language === 'ar' ? 'أو' : (language === 'fr' ? 'ou' : 'or')}</span>
                        <kbd className="px-1.5 py-1 rounded-md bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 font-mono font-bold text-slate-800 dark:text-slate-100 shadow-sm text-center min-w-[22px]">?</kbd>
                    </div>
                    <span className="text-slate-700 dark:text-slate-300 font-medium">{t.shortcutHelp}</span>
                </div>
                <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-100/90 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 text-xs sm:text-sm">
                    <kbd className="px-2 py-1 rounded-md bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 font-mono font-bold text-slate-800 dark:text-slate-100 shadow-sm min-w-[28px] text-center">H</kbd>
                    <span className="text-slate-700 dark:text-slate-300 font-medium">{t.shortcutH}</span>
                </div>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">{t.helpCalculatorShortcuts}</p>

            <h3 className="text-lg font-semibold mt-6 text-slate-800 dark:text-slate-100">{t.helpAccessibilityTitle}</h3>
            <p>{t.helpAccessibilityDesc}</p>

            <h3 className="text-lg font-semibold mt-6 text-slate-800 dark:text-slate-100">{t.helpThemeTitle}</h3>
            <p>{t.helpThemeDesc}</p>
        </div>
    );
};