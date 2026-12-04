import React from 'react';
import type { ColorTheme, Language, AngleMode, TextSize } from '../types';
import { getTranslation } from '../services/translations';

interface DisplayProps {
    expression: string;
    result: string;
    preview?: string;
    isError: boolean;
    memoryActive: boolean;
    colorTheme?: ColorTheme;
    isHistoryOpen?: boolean;
    onToggleHistory?: () => void;
    language?: Language;
    angleMode?: AngleMode;
    onToggleAngleMode?: () => void;
    textSize?: TextSize;
}

const expressionSizeMap: Record<TextSize, string> = {
    'small': 'text-xl sm:text-2xl min-h-[1.75rem]',
    'medium': 'text-2xl sm:text-3xl min-h-[2.25rem]',
    'large': 'text-3xl sm:text-4xl min-h-[2.75rem]',
    'extra-large': 'text-4xl sm:text-5xl min-h-[3.25rem]',
};

const resultSizeMap: Record<TextSize, string> = {
    'small': 'text-3xl sm:text-4xl min-h-[2.5rem]',
    'medium': 'text-4xl sm:text-5xl min-h-[3rem]',
    'large': 'text-5xl sm:text-6xl min-h-[3.75rem]',
    'extra-large': 'text-6xl sm:text-7xl min-h-[4.5rem]',
};

const previewSizeMap: Record<TextSize, string> = {
    'small': 'text-lg sm:text-xl',
    'medium': 'text-xl sm:text-2xl',
    'large': 'text-2xl sm:text-3xl',
    'extra-large': 'text-3xl sm:text-4xl',
};

const ClockIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <circle cx="12" cy="12" r="10"></circle>
        <polyline points="12 6 12 12 16 14"></polyline>
    </svg>
);

const XIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <line x1="18" y1="6" x2="6" y2="18"></line>
        <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
);

export const Display: React.FC<DisplayProps> = ({
    expression,
    result,
    preview = '',
    isError,
    memoryActive,
    colorTheme = 'default',
    isHistoryOpen = false,
    onToggleHistory,
    language = 'en',
    angleMode = 'DEG',
    onToggleAngleMode,
    textSize = 'medium',
}) => {
    const t = getTranslation(language);

    const containerThemeMap: Record<ColorTheme, string> = {
        default: 'bg-slate-100 dark:bg-slate-900 border-slate-200 dark:border-slate-800',
        violet: 'bg-purple-50/80 dark:bg-[#180e2b] border-purple-200/60 dark:border-purple-900/50',
        monochrome: 'bg-neutral-100 dark:bg-neutral-950 border-neutral-300 dark:border-neutral-800',
        pink: 'bg-pink-50/80 dark:bg-[#200c1b] border-pink-200/60 dark:border-pink-900/50',
    };

    const memoryThemeMap: Record<ColorTheme, string> = {
        default: 'bg-orange-200 dark:bg-orange-900/60 text-orange-600 dark:text-orange-300',
        violet: 'bg-purple-200 dark:bg-purple-900/60 text-purple-700 dark:text-purple-300',
        monochrome: 'bg-neutral-300 dark:bg-neutral-800 text-neutral-950 dark:text-neutral-100 font-bold',
        pink: 'bg-pink-200 dark:bg-pink-900/60 text-pink-700 dark:text-pink-300',
    };

    const clockActiveThemeMap: Record<ColorTheme, string> = {
        default: 'text-orange-500 bg-orange-500/15 hover:bg-orange-500/25 focus:ring-orange-500',
        violet: 'text-purple-500 bg-purple-500/15 hover:bg-purple-500/25 focus:ring-purple-500',
        monochrome: 'text-neutral-900 dark:text-white bg-neutral-400/20 hover:bg-neutral-400/30 focus:ring-neutral-400',
        pink: 'text-pink-500 bg-pink-500/15 hover:bg-pink-500/25 focus:ring-pink-400',
    };

    const angleModeThemeMap: Record<ColorTheme, string> = {
        default: 'bg-orange-500/15 hover:bg-orange-500/25 text-orange-600 dark:text-orange-400 border border-orange-500/30 focus:ring-orange-500',
        violet: 'bg-purple-500/15 hover:bg-purple-500/25 text-purple-600 dark:text-purple-300 border border-purple-500/30 focus:ring-purple-500',
        monochrome: 'bg-neutral-200 dark:bg-neutral-800 hover:bg-neutral-300 dark:hover:bg-neutral-700 text-neutral-900 dark:text-neutral-100 border border-neutral-300 dark:border-neutral-700 focus:ring-neutral-400 font-bold',
        pink: 'bg-pink-500/15 hover:bg-pink-500/25 text-pink-600 dark:text-pink-300 border border-pink-500/30 focus:ring-pink-400',
    };

    return (
        <div id="tour-display" className={`rounded-xl p-4 mb-4 text-right break-words shadow-inner border transition-colors duration-300 ${containerThemeMap[colorTheme]}`}>
            <div dir="ltr" className="min-h-[30px] text-xs text-slate-500 dark:text-slate-400 flex justify-between items-center mb-1">
                <div className="flex items-center gap-2">
                    {/* Clock / X History Button in the top-left corner */}
                    {onToggleHistory && (
                        <button
                            id="tour-history"
                            type="button"
                            onClick={onToggleHistory}
                            className={`p-1.5 rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 flex items-center justify-center ${
                                isHistoryOpen
                                    ? clockActiveThemeMap[colorTheme]
                                    : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-slate-800/60'
                            }`}
                            title={`${t.history} (H)`}
                            aria-label={t.history}
                        >
                            {isHistoryOpen ? <XIcon /> : <ClockIcon />}
                        </button>
                    )}
                    {memoryActive && (
                        <span className={`font-mono rounded px-2 py-0.5 text-xs font-semibold tracking-wider ${memoryThemeMap[colorTheme]}`}>
                            M
                        </span>
                    )}
                </div>
                {/* Small angle mode label / toggle button on display */}
                <div className="flex items-center gap-2">
                    {onToggleAngleMode ? (
                        <button
                            type="button"
                            onClick={onToggleAngleMode}
                            className={`font-mono rounded px-2.5 py-0.5 text-xs font-bold tracking-wider transition-all duration-200 focus:outline-none focus:ring-2 cursor-pointer shadow-sm select-none ${angleModeThemeMap[colorTheme]}`}
                            title={t.toggleAngleMode}
                            aria-label={t.toggleAngleMode}
                        >
                            {angleMode === 'RAD' ? t.rad : t.deg}
                        </button>
                    ) : (
                        <span className={`font-mono rounded px-2 py-0.5 text-xs font-semibold tracking-wider ${angleModeThemeMap[colorTheme]}`}>
                            {angleMode === 'RAD' ? t.rad : t.deg}
                        </span>
                    )}
                </div>
            </div>
            <div dir="ltr" className={`text-slate-500 dark:text-slate-400 overflow-x-auto overflow-y-hidden text-right leading-snug transition-all duration-150 ${expressionSizeMap[textSize]}`}>
                {expression || '0'}
            </div>
            <div dir="ltr" className={`font-semibold overflow-x-auto overflow-y-hidden text-right leading-none transition-all duration-150 ${resultSizeMap[textSize]} ${isError ? 'text-red-500' : 'text-slate-800 dark:text-slate-100'}`}>
                {result ? (
                    result
                ) : preview && !isError ? (
                    <span className={`opacity-35 text-slate-400 dark:text-slate-500 font-normal transition-opacity duration-150 ${previewSizeMap[textSize]}`}>
                        {preview}
                    </span>
                ) : (
                    ''
                )}
            </div>
        </div>
    );
};
