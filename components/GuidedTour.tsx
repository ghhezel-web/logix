import React, { useState, useEffect, useCallback, useMemo } from 'react';
import type { ColorTheme, Language, Tab } from '../types';
import { getTranslation } from '../services/translations';

interface GuidedTourProps {
    isOpen: boolean;
    onClose: () => void;
    colorTheme?: ColorTheme;
    language?: Language;
    isHistoryOpen: boolean;
    isAccessibilityModeOn: boolean;
    activeTab: Tab;
}

interface TargetRect {
    x: number;
    y: number;
    width: number;
    height: number;
}

export const GuidedTour: React.FC<GuidedTourProps> = ({
    isOpen,
    onClose,
    colorTheme = 'default',
    language = 'en',
    isHistoryOpen,
    isAccessibilityModeOn,
    activeTab,
}) => {
    // 0 to 5 represents the 6 steps
    const [currentStep, setCurrentStep] = useState<number>(0);
    const [targetRect, setTargetRect] = useState<TargetRect | null>(null);
    const [historyOpenedOnce, setHistoryOpenedOnce] = useState<boolean>(false);
    const [graphingSeq, setGraphingSeq] = useState<number>(0);
    const [lnHovered, setLnHovered] = useState<boolean>(false);

    const t = getTranslation(language);
    const isRTL = language === 'ar';
    const totalSteps = 6;

    // Reset internal state when tour is opened or closed
    useEffect(() => {
        if (!isOpen) {
            setCurrentStep(0);
            setHistoryOpenedOnce(false);
            setGraphingSeq(0);
            setLnHovered(false);
            setTargetRect(null);
        }
    }, [isOpen]);

    // Handle History step progression (Step 2: index 1)
    useEffect(() => {
        if (currentStep === 1) {
            if (isHistoryOpen) {
                setHistoryOpenedOnce(true);
            } else if (historyOpenedOnce) {
                // User opened history and then closed it with the X button -> advance to Step 3
                const timer = setTimeout(() => {
                    setCurrentStep(2);
                }, 250);
                return () => clearTimeout(timer);
            }
        }
    }, [currentStep, isHistoryOpen, historyOpenedOnce]);

    // Handle hover and click detection on 'ln' button during Step 4 (index 3)
    useEffect(() => {
        if (currentStep === 3 && isAccessibilityModeOn) {
            const lnEl = document.getElementById('tour-btn-ln');
            if (!lnEl) return;
            const handleInteract = () => setLnHovered(true);
            lnEl.addEventListener('mouseenter', handleInteract);
            lnEl.addEventListener('click', handleInteract);
            return () => {
                lnEl.removeEventListener('mouseenter', handleInteract);
                lnEl.removeEventListener('click', handleInteract);
            };
        }
    }, [currentStep, isAccessibilityModeOn]);

    // Determine current step configuration based on state
    const currentStepConfig = useMemo(() => {
        switch (currentStep) {
            case 0:
                // Step 1: Display (Keep as is)
                return {
                    targetId: 'tour-display',
                    title: t.tourStep1Title,
                    description: t.tourStep1Desc,
                    note: null,
                    isInteractive: false,
                    canAdvance: true,
                };

            case 1:
                // Step 2: History
                if (!isHistoryOpen && !historyOpenedOnce) {
                    return {
                        targetId: 'tour-history',
                        title: t.tourStep2Title,
                        description: t.tourStep2ClickPrompt,
                        note: null,
                        isInteractive: true,
                        canAdvance: false,
                    };
                } else if (isHistoryOpen) {
                    return {
                        targetId: 'tour-history',
                        title: t.tourStep2Title,
                        description: t.tourStep2OpenDesc,
                        note: null,
                        isInteractive: true,
                        canAdvance: false,
                    };
                } else {
                    return {
                        targetId: 'tour-history',
                        title: t.tourStep2Title,
                        description: t.tourStep2OpenDesc,
                        note: null,
                        isInteractive: false,
                        canAdvance: true,
                    };
                }

            case 2:
                // Step 3: Keypad (All buttons at once)
                return {
                    targetId: 'tour-keypad',
                    title: t.tourStep3Title,
                    description: t.tourStep3Desc,
                    note: null,
                    isInteractive: false,
                    canAdvance: true,
                };

            case 3:
                // Step 4: Accessibility mode
                if (!isAccessibilityModeOn) {
                    return {
                        targetId: 'tour-accessibility',
                        title: t.tourStep4Title,
                        description: t.tourStep4TogglePrompt,
                        note: null,
                        isInteractive: true,
                        canAdvance: false,
                    };
                } else {
                    return {
                        targetId: 'tour-btn-ln',
                        title: t.tourStep4Title,
                        description: t.tourStep4HoverPrompt,
                        note: t.tourStep4SoundNote,
                        isInteractive: true,
                        canAdvance: true, // Allow user to continue anyway even if sound is off
                    };
                }

            case 4:
                // Step 5: Graphing
                if (activeTab !== 'graphing') {
                    return {
                        targetId: 'tour-tab-graphing',
                        title: t.tourStep5Title,
                        description: t.tourStep5TabPrompt,
                        note: null,
                        isInteractive: true,
                        canAdvance: false,
                    };
                } else {
                    if (graphingSeq === 0) {
                        return {
                            targetId: 'tour-graph-input',
                            title: t.tourStep5Title,
                            description: t.tourStep5InputDesc,
                            note: null,
                            isInteractive: true,
                            canAdvance: true,
                        };
                    } else if (graphingSeq === 1) {
                        return {
                            targetId: 'tour-graph-add',
                            title: t.tourStep5Title,
                            description: t.tourStep5AddDesc,
                            note: null,
                            isInteractive: true,
                            canAdvance: true,
                        };
                    } else {
                        return {
                            targetId: 'tour-graph-controls',
                            title: t.tourStep5Title,
                            description: t.tourStep5ControlsDesc,
                            note: null,
                            isInteractive: true,
                            canAdvance: true,
                        };
                    }
                }

            case 5:
            default:
                // Step 6: Settings
                return {
                    targetId: 'tour-settings',
                    title: t.tourStep6Title,
                    description: t.tourStep6Desc,
                    note: null,
                    isInteractive: false,
                    canAdvance: true,
                };
        }
    }, [currentStep, isHistoryOpen, historyOpenedOnce, isAccessibilityModeOn, activeTab, graphingSeq, t]);

    // Update target element bounding rectangle
    const updateRect = useCallback(() => {
        if (!isOpen) return;
        const targetId = currentStepConfig.targetId;
        const el = document.getElementById(targetId);
        if (el) {
            const r = el.getBoundingClientRect();
            const padding = ['tour-history', 'tour-settings', 'tour-accessibility'].includes(targetId) ? 4 : 6;
            setTargetRect({
                x: Math.max(0, r.left - padding),
                y: Math.max(0, r.top - padding),
                width: r.width + padding * 2,
                height: r.height + padding * 2,
            });
        } else {
            setTargetRect(null);
        }
    }, [isOpen, currentStepConfig.targetId]);

    // Recalculate target rect on step change, resize, scroll, and history panel animation
    useEffect(() => {
        if (!isOpen) return;

        const targetId = currentStepConfig.targetId;
        const el = document.getElementById(targetId);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }

        updateRect();

        // Run updates during panel/tab transitions
        const t1 = setTimeout(updateRect, 50);
        const t2 = setTimeout(updateRect, 150);
        const t3 = setTimeout(updateRect, 300);
        const t4 = setTimeout(updateRect, 450);

        window.addEventListener('resize', updateRect);
        window.addEventListener('scroll', updateRect, true);

        return () => {
            clearTimeout(t1);
            clearTimeout(t2);
            clearTimeout(t3);
            clearTimeout(t4);
            window.removeEventListener('resize', updateRect);
            window.removeEventListener('scroll', updateRect, true);
        };
    }, [isOpen, currentStepConfig.targetId, isHistoryOpen, activeTab, updateRect]);

    // Elevate target element and its immediate stacking container above overlay only for interactive steps
    useEffect(() => {
        if (!isOpen || !currentStepConfig.isInteractive) return;
        const targetId = currentStepConfig.targetId;
        const el = document.getElementById(targetId);
        if (el) {
            const prevPosition = el.style.position;
            const prevZIndex = el.style.zIndex;
            const prevPointerEvents = el.style.pointerEvents;

            el.style.position = 'relative';
            el.style.zIndex = '45';
            el.style.pointerEvents = 'auto';

            const headerEl = el.closest('header');
            if (headerEl) {
                headerEl.style.position = 'relative';
                headerEl.style.zIndex = '45';
            }
            const tabsBar = el.closest('.border-b');
            if (tabsBar) {
                (tabsBar as HTMLElement).style.position = 'relative';
                (tabsBar as HTMLElement).style.zIndex = '45';
            }

            return () => {
                el.style.position = prevPosition;
                el.style.zIndex = prevZIndex;
                el.style.pointerEvents = prevPointerEvents;
                if (headerEl) {
                    headerEl.style.position = '';
                    headerEl.style.zIndex = '';
                }
                if (tabsBar) {
                    (tabsBar as HTMLElement).style.position = '';
                    (tabsBar as HTMLElement).style.zIndex = '';
                }
            };
        }
    }, [isOpen, currentStepConfig.targetId, currentStepConfig.isInteractive]);

    const handleNext = () => {
        if (!currentStepConfig.canAdvance) return;

        if (currentStep === 4 && activeTab === 'graphing' && graphingSeq < 2) {
            setGraphingSeq(prev => prev + 1);
            return;
        }

        if (currentStep < totalSteps - 1) {
            setCurrentStep(prev => prev + 1);
        } else {
            onClose();
        }
    };

    const handlePrev = () => {
        if (currentStep === 4 && graphingSeq > 0) {
            setGraphingSeq(prev => prev - 1);
            return;
        }

        if (currentStep > 0) {
            setCurrentStep(prev => prev - 1);
        }
    };

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (!isOpen) return;
            if (e.key === 'Escape') {
                onClose();
            } else if ((e.key === 'ArrowRight' || e.key === 'Enter') && currentStepConfig.canAdvance) {
                handleNext();
            } else if (e.key === 'ArrowLeft') {
                handlePrev();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, currentStepConfig.canAdvance, currentStep, graphingSeq]);

    if (!isOpen) return null;

    const isLastStep = currentStep === totalSteps - 1;

    const highlightRingMap: Record<ColorTheme, string> = {
        default: 'ring-orange-500 shadow-[0_0_25px_rgba(249,115,22,0.55)]',
        violet: 'ring-purple-500 shadow-[0_0_25px_rgba(168,85,247,0.55)]',
        monochrome: 'ring-white shadow-[0_0_25px_rgba(255,255,255,0.5)]',
        pink: 'ring-pink-500 shadow-[0_0_25px_rgba(236,72,153,0.55)]',
    };

    const nextBtnThemeMap: Record<ColorTheme, string> = {
        default: 'bg-orange-500 hover:bg-orange-600 text-white focus:ring-orange-500 disabled:opacity-40 disabled:cursor-not-allowed',
        violet: 'bg-purple-600 hover:bg-purple-700 text-white focus:ring-purple-500 disabled:opacity-40 disabled:cursor-not-allowed',
        monochrome: 'bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 hover:bg-neutral-800 dark:hover:bg-neutral-100 focus:ring-neutral-400 font-bold disabled:opacity-40 disabled:cursor-not-allowed',
        pink: 'bg-pink-500 hover:bg-pink-600 text-white focus:ring-pink-400 disabled:opacity-40 disabled:cursor-not-allowed',
    };

    const badgeThemeMap: Record<ColorTheme, string> = {
        default: 'bg-orange-500/15 text-orange-600 dark:text-orange-400 border border-orange-500/30',
        violet: 'bg-purple-500/15 text-purple-600 dark:text-purple-300 border border-purple-500/30',
        monochrome: 'bg-neutral-200 dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100 border border-neutral-300 dark:border-neutral-700 font-bold',
        pink: 'bg-pink-500/15 text-pink-600 dark:text-pink-300 border border-pink-500/30',
    };

    const dotActiveThemeMap: Record<ColorTheme, string> = {
        default: 'bg-orange-500 w-5',
        violet: 'bg-purple-500 w-5',
        monochrome: 'bg-neutral-900 dark:bg-white w-5',
        pink: 'bg-pink-500 w-5',
    };

    // Calculate smart tooltip positioning
    const getTooltipStyle = (): React.CSSProperties => {
        if (!targetRect) {
            return {
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
            };
        }

        const tooltipWidth = Math.min(340, window.innerWidth - 32);
        const estimatedTooltipHeight = currentStepConfig.note ? 220 : 190;
        const margin = 12;

        // In Step 2 when the history panel is open, move the guide window to the left
        // to provide a clear, unobstructed view of the history panel.
        if (currentStep === 1 && isHistoryOpen) {
            const cardEl = document.querySelector('.max-w-lg, .max-w-xl');
            const cardRect = cardEl?.getBoundingClientRect();
            const cardLeft = cardRect ? cardRect.left : targetRect.x;

            let leftPos: number;
            if (cardLeft >= tooltipWidth + 20) {
                // Generous room to the left of the calculator card
                leftPos = Math.max(16, cardLeft - tooltipWidth - 16);
            } else {
                // Tighter screen: pin to left edge with padding
                leftPos = 16;
            }

            // Align vertically with the history button / top of history panel
            let topPos = targetRect.y;
            if (topPos + estimatedTooltipHeight > window.innerHeight - 16) {
                topPos = Math.max(16, window.innerHeight - estimatedTooltipHeight - 16);
            }

            return {
                top: `${topPos}px`,
                left: `${leftPos}px`,
                width: `${tooltipWidth}px`,
            };
        }

        let left = targetRect.x + targetRect.width / 2 - tooltipWidth / 2;
        left = Math.max(16, Math.min(window.innerWidth - tooltipWidth - 16, left));

        let top: number;
        const spaceBelow = window.innerHeight - (targetRect.y + targetRect.height);
        const spaceAbove = targetRect.y;

        if (spaceBelow >= estimatedTooltipHeight + margin || spaceBelow >= spaceAbove) {
            top = targetRect.y + targetRect.height + margin;
            const maxTop = window.innerHeight - estimatedTooltipHeight - 16;
            top = Math.max(targetRect.y + targetRect.height + 4, Math.min(maxTop, top));
        } else {
            top = targetRect.y - estimatedTooltipHeight - margin;
            top = Math.max(16, Math.min(targetRect.y - estimatedTooltipHeight - 4, top));
        }

        return {
            top: `${top}px`,
            left: `${left}px`,
            width: `${tooltipWidth}px`,
        };
    };

    const stepCounterText = (t.tourStepOf || 'Step {current} of 6')
        .replace('{current}', String(currentStep + 1))
        .replace('{total}', '6');

    return (
        <div className="fixed inset-0 z-[60] pointer-events-none overflow-hidden select-none">
            {/* SVG cutout overlay: visually dims everything with smooth rounded corners */}
            <svg className="fixed inset-0 w-full h-full pointer-events-none z-30">
                <defs>
                    <mask id="tour-mask">
                        <rect x="0" y="0" width="100%" height="100%" fill="white" />
                        {targetRect && (
                            <rect
                                x={targetRect.x}
                                y={targetRect.y}
                                width={targetRect.width}
                                height={targetRect.height}
                                rx="14"
                                ry="14"
                                fill="black"
                            />
                        )}
                    </mask>
                </defs>
                <rect
                    x="0"
                    y="0"
                    width="100%"
                    height="100%"
                    fill="rgba(15, 23, 42, 0.72)"
                    mask="url(#tour-mask)"
                />
            </svg>

            {/* 4 blocking panels around targetRect: blocks clicks everywhere EXCEPT inside targetRect */}
            {targetRect ? (
                <>
                    {/* Top blocker */}
                    <div
                        className="fixed pointer-events-auto z-40 bg-transparent"
                        style={{
                            top: 0,
                            left: 0,
                            right: 0,
                            height: Math.max(0, targetRect.y),
                        }}
                        onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                        }}
                    />
                    {/* Bottom blocker */}
                    <div
                        className="fixed pointer-events-auto z-40 bg-transparent"
                        style={{
                            top: targetRect.y + targetRect.height,
                            left: 0,
                            right: 0,
                            bottom: 0,
                        }}
                        onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                        }}
                    />
                    {/* Left blocker */}
                    <div
                        className="fixed pointer-events-auto z-40 bg-transparent"
                        style={{
                            top: targetRect.y,
                            left: 0,
                            width: Math.max(0, targetRect.x),
                            height: targetRect.height,
                        }}
                        onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                        }}
                    />
                    {/* Right blocker */}
                    <div
                        className="fixed pointer-events-auto z-40 bg-transparent"
                        style={{
                            top: targetRect.y,
                            left: targetRect.x + targetRect.width,
                            right: 0,
                            height: targetRect.height,
                        }}
                        onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                        }}
                    />
                </>
            ) : (
                <div
                    className="fixed inset-0 pointer-events-auto z-40 bg-transparent"
                    onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                    }}
                />
            )}

            {/* Glowing spotlight highlight ring over target */}
            {targetRect && (
                <div
                    className={`fixed pointer-events-none rounded-2xl transition-all duration-200 ring-2 ring-offset-2 ring-offset-transparent z-40 ${highlightRingMap[colorTheme]}`}
                    style={{
                        top: `${targetRect.y}px`,
                        left: `${targetRect.x}px`,
                        width: `${targetRect.width}px`,
                        height: `${targetRect.height}px`,
                    }}
                />
            )}

            {/* Tooltip Card */}
            <div
                dir={isRTL ? 'rtl' : 'ltr'}
                style={getTooltipStyle()}
                className="fixed z-[70] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-2xl transition-all duration-300 pointer-events-auto"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header with step badge and close icon */}
                <div className="flex justify-between items-center mb-2">
                    <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${badgeThemeMap[colorTheme]}`}>
                        {stepCounterText}
                    </span>
                    <button
                        type="button"
                        onClick={onClose}
                        className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1 rounded-lg transition-colors cursor-pointer"
                        title={t.close}
                        aria-label={t.close}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                        </svg>
                    </button>
                </div>

                {/* Title & Description */}
                <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 mb-1.5">
                    {currentStepConfig.title}
                </h3>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300 mb-2">
                    {currentStepConfig.description}
                </p>

                {/* Sound note or interactive hint */}
                {currentStepConfig.note && (
                    <div className="text-[11px] leading-tight text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/40 rounded-lg p-2 mb-3">
                        {currentStepConfig.note}
                    </div>
                )}

                {!currentStepConfig.canAdvance && (
                    <div className="text-[11px] text-slate-400 dark:text-slate-500 mb-3 flex items-center gap-1.5 animate-pulse">
                        <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
                        <span>{t.tourHintClickToContinue}</span>
                    </div>
                )}

                {/* Step indicator dots & action buttons */}
                <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800/80">
                    <div className="flex items-center gap-1.5">
                        {Array.from({ length: totalSteps }).map((_, idx) => (
                            <span
                                key={idx}
                                className={`h-1.5 rounded-full transition-all duration-200 ${
                                    idx === currentStep
                                        ? dotActiveThemeMap[colorTheme]
                                        : 'w-1.5 bg-slate-300 dark:bg-slate-700'
                                }`}
                            />
                        ))}
                    </div>

                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-3 py-1.5 text-xs font-medium text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors focus:outline-none cursor-pointer"
                        >
                            {t.tourSkip}
                        </button>
                        <button
                            type="button"
                            onClick={handleNext}
                            disabled={!currentStepConfig.canAdvance}
                            className={`px-4 py-1.5 text-xs font-semibold rounded-lg shadow-sm transition-all duration-200 focus:outline-none focus:ring-2 active:scale-95 cursor-pointer ${nextBtnThemeMap[colorTheme]}`}
                        >
                            {isLastStep ? t.tourFinish : t.tourNext}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
