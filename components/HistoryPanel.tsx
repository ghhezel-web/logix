import React, { useEffect, useState } from 'react';
import type { ColorTheme, Language } from '../types';
import type { HistoryItem } from '../services/historyService';
import { getTranslation } from '../services/translations';

interface HistoryPanelProps {
    isOpen: boolean;
    onClose: () => void;
    history: HistoryItem[];
    onSelectEntry: (result: string) => void;
    onClearHistory: () => void;
    colorTheme: ColorTheme;
    language: Language;
}

const ClockOutlineIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="opacity-40 mb-2">
        <circle cx="12" cy="12" r="10"></circle>
        <polyline points="12 6 12 12 16 14"></polyline>
    </svg>
);

const TrashIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="3 6 5 6 21 6"></polyline>
        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
    </svg>
);

export const HistoryPanel: React.FC<HistoryPanelProps> = ({
    isOpen,
    onClose,
    history,
    onSelectEntry,
    onClearHistory,
    colorTheme,
    language,
}) => {
    const [isConfirmingClear, setIsConfirmingClear] = useState<boolean>(false);
    const t = getTranslation(language);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape' && isOpen) {
                onClose();
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, onClose]);

    useEffect(() => {
        if (!isOpen) {
            setIsConfirmingClear(false);
        }
    }, [isOpen]);

    const themeStyles: Record<ColorTheme, {
        surface: string;
        border: string;
        itemHover: string;
        primaryText: string;
        mutedText: string;
        divider: string;
        clearBtn: string;
        accentText: string;
    }> = {
        default: {
            surface: 'bg-slate-100 dark:bg-slate-900',
            border: 'border-slate-300 dark:border-slate-700',
            itemHover: 'hover:bg-slate-200/80 dark:hover:bg-slate-800/80',
            primaryText: 'text-slate-900 dark:text-slate-100',
            mutedText: 'text-slate-500 dark:text-slate-400',
            divider: 'border-slate-200 dark:border-slate-800',
            clearBtn: 'bg-orange-500 hover:bg-orange-600 text-white shadow-orange-500/25 focus:ring-orange-500',
            accentText: 'text-orange-500',
        },
        violet: {
            surface: 'bg-[#f7f2fd] dark:bg-[#180e2b]',
            border: 'border-purple-200 dark:border-purple-900/60',
            itemHover: 'hover:bg-purple-100/80 dark:hover:bg-purple-950/60',
            primaryText: 'text-purple-950 dark:text-purple-100',
            mutedText: 'text-purple-700/70 dark:text-purple-300/70',
            divider: 'border-purple-200/60 dark:border-purple-900/50',
            clearBtn: 'bg-purple-600 hover:bg-purple-700 text-white shadow-purple-600/25 focus:ring-purple-500',
            accentText: 'text-purple-500',
        },
        monochrome: {
            surface: 'bg-zinc-100 dark:bg-zinc-950',
            border: 'border-zinc-300 dark:border-zinc-800',
            itemHover: 'hover:bg-zinc-200/80 dark:hover:bg-zinc-900/80',
            primaryText: 'text-neutral-900 dark:text-white',
            mutedText: 'text-neutral-500 dark:text-neutral-400',
            divider: 'border-zinc-200 dark:border-zinc-800',
            clearBtn: 'bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 hover:bg-black dark:hover:bg-neutral-200 border border-neutral-700 dark:border-neutral-300 focus:ring-neutral-400',
            accentText: 'text-neutral-900 dark:text-white',
        },
        pink: {
            surface: 'bg-[#fff1f6] dark:bg-[#220d1c]',
            border: 'border-pink-200 dark:border-pink-900/60',
            itemHover: 'hover:bg-pink-100/80 dark:hover:bg-pink-950/60',
            primaryText: 'text-pink-950 dark:text-pink-100',
            mutedText: 'text-pink-700/70 dark:text-pink-300/70',
            divider: 'border-pink-200/60 dark:border-pink-900/50',
            clearBtn: 'bg-pink-500 hover:bg-pink-600 text-white shadow-pink-500/25 focus:ring-pink-400',
            accentText: 'text-pink-500',
        },
    };

    const style = themeStyles[colorTheme];

    const isRTL = language === 'ar';

    return (
        <div
            dir={isRTL ? 'rtl' : 'ltr'}
            className={`absolute inset-0 z-30 flex flex-col rounded-b-2xl border-x border-b border-t-0 shadow-2xl transition-all duration-250 ease-out select-none ${
                style.surface
            } ${style.border} ${
                isOpen
                    ? 'translate-y-0 opacity-100 pointer-events-auto'
                    : '-translate-y-full opacity-0 pointer-events-none'
            }`}
            style={{ transitionDuration: '250ms', transitionTimingFunction: 'cubic-bezier(0, 0, 0.2, 1)' }}
        >
            {/* Header bar */}
            <div className={`flex items-center justify-between px-4 py-2 border-b shrink-0 ${style.divider}`}>
                <div className="flex items-center gap-2">
                    <span className={`text-xs font-bold uppercase tracking-wider ${style.accentText}`}>
                        {t.history}
                    </span>
                    <span className="text-xs text-slate-400 dark:text-slate-500">
                        ({history.length})
                    </span>
                </div>
            </div>

            {/* Scrollable list */}
            <div className="flex-1 min-h-0 overflow-y-auto p-3 space-y-2">
                {history.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center py-10 text-center">
                        <ClockOutlineIcon />
                        <p className={`text-sm font-medium ${style.mutedText}`}>
                            {t.noHistory}
                        </p>
                    </div>
                ) : (
                    history.map((item, idx) => (
                        <button
                            key={`${item.timestamp}-${idx}`}
                            type="button"
                            onClick={() => onSelectEntry(item.result)}
                            className={`w-full text-right p-3 rounded-xl border transition-all duration-150 ${
                                style.border
                            } ${style.itemHover} bg-white/60 dark:bg-black/30 focus:outline-none focus:ring-2`}
                        >
                            <div className={`text-xs font-mono truncate mb-1 ${style.mutedText}`}>
                                {item.expression} =
                            </div>
                            <div className={`text-lg sm:text-xl font-bold tracking-tight ${style.primaryText}`}>
                                {item.result}
                            </div>
                        </button>
                    ))
                )}
            </div>

            {/* Pinned Bottom Clear Button / Confirmation with Yes & No */}
            <div className={`p-3 border-t shrink-0 ${style.divider}`}>
                {!isConfirmingClear ? (
                    <button
                        type="button"
                        onClick={() => setIsConfirmingClear(true)}
                        disabled={history.length === 0}
                        className={`w-full py-2.5 px-4 rounded-xl text-sm font-semibold transition-all duration-150 flex items-center justify-center gap-2 focus:outline-none focus:ring-2 shadow-md active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed disabled:pointer-events-none ${
                            style.clearBtn
                        }`}
                    >
                        <TrashIcon />
                        {t.clearHistory}
                    </button>
                ) : (
                    <div className="flex flex-col space-y-2 animate-fadeIn">
                        <p className={`text-xs sm:text-sm font-semibold text-center ${style.primaryText}`}>
                            {t.confirmClearHistory}
                        </p>
                        <div className="grid grid-cols-2 gap-2">
                            <button
                                type="button"
                                onClick={() => {
                                    onClearHistory();
                                    setIsConfirmingClear(false);
                                }}
                                className="py-2 px-3 rounded-xl text-xs sm:text-sm font-bold bg-red-600 hover:bg-red-700 text-white shadow-md active:scale-95 transition-all focus:outline-none focus:ring-2 focus:ring-red-400 flex items-center justify-center"
                            >
                                {t.yes}
                            </button>
                            <button
                                type="button"
                                onClick={() => setIsConfirmingClear(false)}
                                className="py-2 px-3 rounded-xl text-xs sm:text-sm font-medium bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 active:scale-95 transition-all focus:outline-none focus:ring-2 focus:ring-slate-400 flex items-center justify-center"
                            >
                                {t.no}
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
