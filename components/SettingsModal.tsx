import React, { useEffect } from 'react';
import type { ColorTheme, Language, TextSize } from '../types';
import { getTranslation } from '../services/translations';

interface SettingsModalProps {
    isOpen: boolean;
    onClose: () => void;
    colorTheme: ColorTheme;
    setColorTheme: (theme: ColorTheme) => void;
    language: Language;
    setLanguage: (lang: Language) => void;
    textSize: TextSize;
    setTextSize: (size: TextSize) => void;
    isLargeButtons: boolean;
    setIsLargeButtons: React.Dispatch<React.SetStateAction<boolean>>;
}

const XIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <line x1="18" y1="6" x2="6" y2="18"></line>
        <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
);

const CheckIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
);

const GearIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-orange-500">
        <circle cx="12" cy="12" r="3"></circle>
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
    </svg>
);

export const SettingsModal: React.FC<SettingsModalProps> = ({
    isOpen,
    onClose,
    colorTheme,
    setColorTheme,
    language,
    setLanguage,
    textSize,
    setTextSize,
    isLargeButtons,
    setIsLargeButtons,
}) => {
    const t = getTranslation(language);

    const textSizes: TextSize[] = ['small', 'medium', 'large', 'extra-large'];
    const textSizeLabels: Record<TextSize, string> = {
        'small': t.textSizeSmall,
        'medium': t.textSizeMedium,
        'large': t.textSizeLarge,
        'extra-large': t.textSizeExtraLarge,
    };
    const currentSizeIndex = textSizes.indexOf(textSize);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape' && isOpen) {
                onClose();
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, onClose]);

    const isRTL = language === 'ar';

    if (!isOpen) return null;

    const toggleActiveThemeMap: Record<ColorTheme, string> = {
        default: 'bg-orange-500 focus:ring-orange-500',
        violet: 'bg-purple-600 focus:ring-purple-500',
        monochrome: 'bg-neutral-900 dark:bg-white focus:ring-neutral-400',
        pink: 'bg-pink-500 focus:ring-pink-400',
    };

    const toggleKnobColorMap: Record<ColorTheme, string> = {
        default: 'bg-white',
        violet: 'bg-white',
        monochrome: 'bg-white dark:bg-neutral-950',
        pink: 'bg-white',
    };

    const themeOptions: {
        id: ColorTheme;
        name: string;
        desc: string;
        accentColor: string;
        previewColors: string[];
        badge: string;
    }[] = [
        {
            id: 'default',
            name: t.themes.default.name,
            desc: t.themes.default.desc,
            accentColor: 'border-orange-500 text-orange-500 bg-orange-500/10',
            previewColors: ['#f97316', '#334155', '#e2e8f0'],
            badge: '⚡',
        },
        {
            id: 'violet',
            name: t.themes.violet.name,
            desc: t.themes.violet.desc,
            accentColor: 'border-purple-500 text-purple-500 bg-purple-500/10',
            previewColors: ['#9333ea', '#3b1d60', '#f3e8ff'],
            badge: '💜',
        },
        {
            id: 'monochrome',
            name: t.themes.monochrome.name,
            desc: t.themes.monochrome.desc,
            accentColor: 'border-neutral-400 text-neutral-800 dark:text-neutral-200 bg-neutral-500/10',
            previewColors: ['#171717', '#737373', '#ffffff'],
            badge: '🖤',
        },
        {
            id: 'pink',
            name: t.themes.pink.name,
            desc: t.themes.pink.desc,
            accentColor: 'border-pink-500 text-pink-500 bg-pink-500/10',
            previewColors: ['#ec4899', '#4a1532', '#fce7f3'],
            badge: '🌸',
        },
    ];

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-md transition-opacity duration-200 animate-fadeIn">
            {/* Modal Box */}
            <div
                dir={isRTL ? 'rtl' : 'ltr'}
                className="relative w-full max-w-md max-h-[92vh] overflow-y-auto no-scrollbar bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-3.5 sm:p-4 transform transition-all duration-200 animate-scaleUp"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-800">
                    <div className="flex items-center gap-2">
                        <div className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                            <GearIcon />
                        </div>
                        <div>
                            <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-tight">
                                {t.settings}
                            </h2>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400">
                                {t.settingsSubtitle}
                            </p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                        aria-label={t.close}
                    >
                        <XIcon />
                    </button>
                </div>

                {/* Section 1: 4 Color Themes */}
                <div className="mt-2.5">
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                        {t.themeSectionTitle}
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                        {themeOptions.map((opt) => {
                            const isSelected = colorTheme === opt.id;
                            return (
                                <button
                                    key={opt.id}
                                    type="button"
                                    onClick={() => setColorTheme(opt.id)}
                                    className={`flex items-center justify-between p-2 rounded-xl border text-start transition-all duration-150 ${
                                        isSelected
                                            ? `border-2 ${opt.accentColor} shadow-md`
                                            : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-slate-50/60 dark:bg-slate-800/40 text-slate-700 dark:text-slate-300'
                                    }`}
                                >
                                    <div className="flex items-center gap-2">
                                        <span className="text-base">{opt.badge}</span>
                                        <div>
                                            <div className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white leading-tight">
                                                {opt.name}
                                            </div>
                                            {/* Preview Palette Dots */}
                                            <div className="flex items-center gap-1 mt-0.5">
                                                {opt.previewColors.map((color, i) => (
                                                    <span
                                                        key={i}
                                                        className="w-2 h-2 rounded-full border border-black/10 dark:border-white/10"
                                                        style={{ backgroundColor: color }}
                                                    />
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                    {isSelected && (
                                        <div className="p-0.5 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900">
                                            <CheckIcon />
                                        </div>
                                    )}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Section 2: Language Selection (English / French / Arabic) */}
                <div className="mt-2.5">
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                        {t.languageSectionTitle}
                    </label>
                    <div className="grid grid-cols-3 gap-1.5">
                        <button
                            type="button"
                            onClick={() => setLanguage('en')}
                            className={`flex items-center justify-between p-1.5 sm:p-2 rounded-xl border transition-all duration-150 ${
                                language === 'en'
                                    ? 'border-2 border-[var(--theme-accent,#f97316)] bg-[var(--theme-accent,#f97316)]/10 text-slate-900 dark:text-white font-semibold shadow-sm'
                                    : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-slate-50/60 dark:bg-slate-800/40 text-slate-700 dark:text-slate-300'
                            }`}
                        >
                            <div className="flex items-center gap-1.5">
                                <span className="text-sm sm:text-base">🇬🇧</span>
                                <span className="text-xs">{t.languages.en}</span>
                            </div>
                            {language === 'en' && (
                                <div className="p-0.5 rounded-full bg-[var(--theme-accent,#f97316)] text-white">
                                    <CheckIcon />
                                </div>
                            )}
                        </button>

                        <button
                            type="button"
                            onClick={() => setLanguage('fr')}
                            className={`flex items-center justify-between p-1.5 sm:p-2 rounded-xl border transition-all duration-150 ${
                                language === 'fr'
                                    ? 'border-2 border-[var(--theme-accent,#f97316)] bg-[var(--theme-accent,#f97316)]/10 text-slate-900 dark:text-white font-semibold shadow-sm'
                                    : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-slate-50/60 dark:bg-slate-800/40 text-slate-700 dark:text-slate-300'
                            }`}
                        >
                            <div className="flex items-center gap-1.5">
                                <span className="text-sm sm:text-base">🇫🇷</span>
                                <span className="text-xs">{t.languages.fr}</span>
                            </div>
                            {language === 'fr' && (
                                <div className="p-0.5 rounded-full bg-[var(--theme-accent,#f97316)] text-white">
                                    <CheckIcon />
                                </div>
                            )}
                        </button>

                        <button
                            type="button"
                            onClick={() => setLanguage('ar')}
                            className={`flex items-center justify-between p-1.5 sm:p-2 rounded-xl border transition-all duration-150 ${
                                language === 'ar'
                                    ? 'border-2 border-[var(--theme-accent,#f97316)] bg-[var(--theme-accent,#f97316)]/10 text-slate-900 dark:text-white font-semibold shadow-sm'
                                    : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-slate-50/60 dark:bg-slate-800/40 text-slate-700 dark:text-slate-300'
                            }`}
                        >
                            <div className="flex items-center gap-1.5">
                                <span className="text-sm sm:text-base">🇩🇿</span>
                                <span className="text-xs">{t.languages.ar}</span>
                            </div>
                            {language === 'ar' && (
                                <div className="p-0.5 rounded-full bg-[var(--theme-accent,#f97316)] text-white">
                                    <CheckIcon />
                                </div>
                            )}
                        </button>
                    </div>
                </div>

                {/* Section 3: Text Size Slider */}
                <div className="mt-2.5">
                    <div className="p-2 sm:p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40">
                        <div className="flex items-center justify-between mb-1.5">
                            <label className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                {t.textSizeTitle}
                            </label>
                            <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-200/70 dark:bg-slate-700/70 text-slate-800 dark:text-slate-200">
                                {textSizeLabels[textSize]}
                            </span>
                        </div>
                        <div className="px-1 py-0.5">
                            <input
                                type="range"
                                min="0"
                                max="3"
                                step="1"
                                value={currentSizeIndex >= 0 ? currentSizeIndex : 1}
                                onChange={(e) => {
                                    const val = parseInt(e.target.value, 10);
                                    setTextSize(textSizes[val]);
                                }}
                                aria-label={t.textSizeTitle}
                                className="w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-[var(--theme-accent,#f97316)]"
                            />
                            <div className="flex justify-between text-slate-500 dark:text-slate-400 mt-1 px-0.5">
                                {textSizes.map((size) => (
                                    <button
                                        key={size}
                                        type="button"
                                        onClick={() => setTextSize(size)}
                                        className={`transition-colors cursor-pointer text-[10px] sm:text-[11px] select-none ${
                                            textSize === size
                                                ? 'font-bold text-[var(--theme-accent,#f97316)]'
                                                : 'hover:text-slate-700 dark:hover:text-slate-200'
                                        }`}
                                    >
                                        {textSizeLabels[size]}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Section 4: Large Buttons Toggle */}
                <div className="mt-2.5">
                    <div className="flex items-center justify-between p-2 sm:p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40">
                        <div className="pe-3">
                            <div className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white leading-tight">
                                {t.largeButtonsTitle}
                            </div>
                            <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
                                {t.largeButtonsDesc}
                            </div>
                        </div>
                        <button
                            type="button"
                            role="switch"
                            aria-checked={isLargeButtons}
                            onClick={() => setIsLargeButtons(prev => !prev)}
                            className={`relative inline-flex h-5 w-10 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-1 ${
                                isLargeButtons
                                    ? toggleActiveThemeMap[colorTheme]
                                    : 'bg-slate-300 dark:bg-slate-700'
                            }`}
                        >
                            <span
                                className={`pointer-events-none inline-block h-4 w-4 transform rounded-full shadow-md ring-0 transition duration-200 ease-in-out ${
                                    isLargeButtons ? toggleKnobColorMap[colorTheme] : 'bg-white'
                                } ${
                                    isLargeButtons
                                        ? isRTL ? '-translate-x-5' : 'translate-x-5'
                                        : 'translate-x-0'
                                }`}
                            />
                        </button>
                    </div>
                </div>

                {/* Footer / Done Button */}
                <div className="mt-3 flex justify-end">
                    <button
                        type="button"
                        onClick={onClose}
                        className="px-4 py-1.5 rounded-xl font-medium text-xs sm:text-sm bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors shadow-md active:scale-95"
                    >
                        {t.done}
                    </button>
                </div>
            </div>
        </div>
    );
};
