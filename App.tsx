import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Header } from './components/Header';
import { Display } from './components/Display';
import { Calculator } from './components/Calculator';
import { Graphing } from './components/Graphing';
import { Help } from './components/Help';
import { SettingsModal } from './components/SettingsModal';
import { HistoryPanel } from './components/HistoryPanel';
import { GuidedTour } from './components/GuidedTour';
import type { Theme, Tab, ColorTheme, Language, AngleMode, TextSize } from './types';
import { evaluateExpression, getExpressionPreview, setCalculatorAngleMode } from './services/calculatorService';
import { getDisabledButtons } from './services/calculatorValidation';
import { loadHistory, saveHistory, clearHistoryStorage, type HistoryItem } from './services/historyService';
import { getTranslation } from './services/translations';
import SplashScreen from './components/SplashScreen';

const App: React.FC = () => {
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [theme, setTheme] = useState<Theme>('dark');
    const [colorTheme, setColorTheme] = useState<ColorTheme>(() => {
        const saved = localStorage.getItem('logix_color_theme');
        return (saved as ColorTheme) || 'default';
    });
    const [language, setLanguage] = useState<Language>(() => {
        const saved = localStorage.getItem('logix_language');
        return (saved as Language) || 'en';
    });
    const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);
    const [isHistoryOpen, setIsHistoryOpen] = useState<boolean>(false);
    const [history, setHistory] = useState<HistoryItem[]>(() => loadHistory());
    const [activeTab, setActiveTab] = useState<Tab>('calculator');
    const [expression, setExpression] = useState<string>('');
    const [result, setResult] = useState<string>('');
    const [memory, setMemory] = useState<number>(0);
    const [isError, setIsError] = useState<boolean>(false);
    const [justCalculated, setJustCalculated] = useState<boolean>(false);
    const [isAccessibilityModeOn, setIsAccessibilityModeOn] = useState<boolean>(false);
    const [angleMode, setAngleMode] = useState<AngleMode>(() => {
        const saved = localStorage.getItem('logix_angle_mode');
        return (saved as AngleMode) === 'RAD' ? 'RAD' : 'DEG';
    });
    const [isLargeButtons, setIsLargeButtons] = useState<boolean>(() => {
        return localStorage.getItem('logix_large_buttons') === 'true';
    });
    const [textSize, setTextSize] = useState<TextSize>(() => {
        const saved = localStorage.getItem('logix_text_size');
        return (saved as TextSize) || 'medium';
    });
    const [isTourOpen, setIsTourOpen] = useState<boolean>(false);

    const t = getTranslation(language);

    useEffect(() => {
        setCalculatorAngleMode(angleMode);
    }, [angleMode]);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 2200);

        return () => clearTimeout(timer);
    }, []);

    // First-launch guided tour (only show once, remembered in localStorage)
    useEffect(() => {
        if (!isLoading) {
            const hasSeenTour = localStorage.getItem('logix_tour_completed');
            if (!hasSeenTour) {
                const timer = setTimeout(() => {
                    setIsTourOpen(true);
                }, 400);
                return () => clearTimeout(timer);
            }
        }
    }, [isLoading]);

    useEffect(() => {
        const root = window.document.documentElement;
        root.classList.remove(theme === 'light' ? 'dark' : 'light');
        root.classList.add(theme);
    }, [theme]);

    useEffect(() => {
        const root = window.document.documentElement;
        ['theme-default', 'theme-violet', 'theme-monochrome', 'theme-pink'].forEach(cls => root.classList.remove(cls));
        root.classList.add(`theme-${colorTheme}`);
    }, [colorTheme]);

    useEffect(() => {
        const root = window.document.documentElement;
        root.setAttribute('dir', language === 'ar' ? 'rtl' : 'ltr');
        root.setAttribute('lang', language);
    }, [language]);

    const handleSetColorTheme = (newTheme: ColorTheme) => {
        setColorTheme(newTheme);
        localStorage.setItem('logix_color_theme', newTheme);
    };

    const handleSetLanguage = (newLang: Language) => {
        setLanguage(newLang);
        localStorage.setItem('logix_language', newLang);
    };

    const handleToggleAngleMode = useCallback(() => {
        setAngleMode(prev => {
            const next = prev === 'DEG' ? 'RAD' : 'DEG';
            localStorage.setItem('logix_angle_mode', next);
            setCalculatorAngleMode(next);
            return next;
        });
    }, []);

    const handleToggleLargeButtons = useCallback((val: boolean | ((prev: boolean) => boolean)) => {
        setIsLargeButtons(prev => {
            const next = typeof val === 'function' ? val(prev) : val;
            localStorage.setItem('logix_large_buttons', String(next));
            return next;
        });
    }, []);

    const handleSetTextSize = useCallback((size: TextSize) => {
        setTextSize(size);
        localStorage.setItem('logix_text_size', size);
    }, []);

    const handleCloseTour = useCallback(() => {
        setIsTourOpen(false);
        setIsHistoryOpen(false);
        setActiveTab('calculator');
        localStorage.setItem('logix_tour_completed', 'true');
    }, []);

    const handleStartTour = useCallback(() => {
        setActiveTab('calculator');
        setIsHistoryOpen(false);
        setIsSettingsOpen(false);
        setIsTourOpen(true);
    }, []);

    // Calculate disabled buttons via dedicated single validation function
    const disabledButtons = useMemo(() => {
        const disabled = getDisabledButtons(expression, memory, isError, result, justCalculated);
        if (isTourOpen) {
            disabled.delete('ln(');
        }
        return disabled;
    }, [expression, memory, isError, result, justCalculated, isTourOpen]);

    const handleButtonClick = useCallback((value: string) => {
        // Enforce error prevention: reject disabled button clicks
        if (disabledButtons.has(value) && (!isTourOpen || value !== 'ln(')) {
            return;
        }

        // Rule 10: Clear error message on next button press
        if (isError) {
            setIsError(false);
            setResult('');
            if (value === 'AC') {
                setExpression('');
                return;
            }
            if (['+', '*', '/', '^', '%', '!'].includes(value)) {
                setExpression('');
                return;
            }
            setExpression(value === '.' ? '0.' : value);
            return;
        }

        // Rule 12: After pressing "=", typing a number starts new calculation; typing operator continues from result
        if (justCalculated) {
            setJustCalculated(false);
            if (['+', '-', '*', '/', '^', '%', '!'].includes(value)) {
                const base = result || expression;
                setResult('');
                setExpression(base + value);
                return;
            } else if (value === '=') {
                return;
            } else if (value === 'AC') {
                setExpression('');
                setResult('');
                return;
            } else if (value === 'C') {
                setResult('');
                return;
            } else if (value === 'MC' || value === 'MR' || value === 'M+' || value === 'M-') {
                // Handle memory actions below
            } else {
                setResult('');
                setExpression(value === '.' ? '0.' : value);
                return;
            }
        }

        if (value === '=') {
            const evalResult = evaluateExpression(expression, angleMode);
            const isMathError = 
                evalResult.startsWith('Cannot') ||
                evalResult.startsWith('Invalid') ||
                evalResult.startsWith('Input') ||
                evalResult.startsWith('Logarithm') ||
                evalResult.startsWith('Tangent') ||
                evalResult.startsWith('Factorial') ||
                evalResult.startsWith('Error') ||
                evalResult === 'Overflow' ||
                evalResult === 'Undefined';

            if (isMathError) {
                setIsError(true);
                setResult(evalResult);
                setJustCalculated(false);
            } else {
                setIsError(false);
                setResult(evalResult);
                setJustCalculated(true);

                // Save to calculation history only on valid result
                if (expression.trim() && evalResult.trim()) {
                    const newItem: HistoryItem = {
                        expression: expression,
                        result: evalResult,
                        timestamp: Date.now(),
                    };
                    setHistory(prev => {
                        const updated = [newItem, ...prev].slice(0, 50);
                        saveHistory(updated);
                        return updated;
                    });
                }
            }
            return;
        }

        if (value === 'AC') {
            setExpression('');
            setResult('');
            setIsError(false);
            setJustCalculated(false);
            return;
        }

        if (value === 'C') {
            // Smart backspace for multi-character tokens like functions and y√x
            if (expression.endsWith('_yroot_(')) {
                setExpression(prev => prev.slice(0, -'_yroot_('.length));
            } else if (expression.endsWith('asin(') || expression.endsWith('acos(') || expression.endsWith('atan(')) {
                setExpression(prev => prev.slice(0, -5));
            } else if (expression.endsWith('sin(') || expression.endsWith('cos(') || expression.endsWith('tan(') || expression.endsWith('log(')) {
                setExpression(prev => prev.slice(0, -4));
            } else if (expression.endsWith('ln(') || expression.endsWith('√(')) {
                setExpression(prev => prev.slice(0, -3));
            } else {
                setExpression(prev => prev.slice(0, -1));
            }
            return;
        }

        if (value === 'MC') {
            setMemory(0);
            return;
        }

        if (value === 'MR') {
            const prevChar = expression.slice(-1);
            const isPrevDigitOrConst = /[0-9πe\)]/.test(prevChar);
            const memStr = memory.toString();
            if (isPrevDigitOrConst) {
                setExpression(prev => prev + '*' + memStr);
            } else {
                setExpression(prev => prev + memStr);
            }
            return;
        }

        if (value === 'M+') {
            const targetVal = parseFloat(result || evaluateExpression(expression, angleMode));
            if (!isNaN(targetVal)) {
                setMemory(prev => prev + targetVal);
            }
            return;
        }

        if (value === 'M-') {
            const targetVal = parseFloat(result || evaluateExpression(expression, angleMode));
            if (!isNaN(targetVal)) {
                setMemory(prev => prev - targetVal);
            }
            return;
        }

        const prevChar = expression.slice(-1);
        const isOperator = ['+', '-', '*', '/', '^'].includes(value);
        const isPrevOperator = ['+', '-', '*', '/', '^'].includes(prevChar);

        // Rule 1: No double operators (++, **, //, ×÷). A new operator replaces the last one
        if (isOperator && isPrevOperator) {
            setExpression(prev => prev.slice(0, -1) + value);
            return;
        }

        // Rule 4: No leading zeros (007). Typing a digit after a lone "0" replaces it
        if (/[0-9]/.test(value)) {
            if (expression === '0') {
                setExpression(value);
                return;
            }
            if (/([+\-*\/^(])0$/.test(expression)) {
                setExpression(prev => prev.slice(0, -1) + value);
                return;
            }
        }

        // Rule 8: Auto-insert × for implicit multiplication (e.g. 2( , 2π, )(, 3sin)
        const isPrevDigitOrConst = /[0-9πe\)]/.test(prevChar);

        // Implicit multiply before '('
        if (value === '(' && isPrevDigitOrConst) {
            setExpression(prev => prev + '*(');
            return;
        }

        // Implicit multiply before scientific functions
        if (value.endsWith('(') && value !== '(' && value !== '_yroot_(' && isPrevDigitOrConst) {
            setExpression(prev => prev + '*' + value);
            return;
        }

        // Implicit multiply before constants π or e
        if ((value === 'π' || value === 'e') && isPrevDigitOrConst) {
            setExpression(prev => prev + '*' + value);
            return;
        }

        // Implicit multiply when typing digit after ')' or constant
        if (/[0-9]/.test(value) && /[\)πe]/.test(prevChar)) {
            setExpression(prev => prev + '*' + value);
            return;
        }

        // Auto prepend '0.' when typing '.' on empty, after operator, or after '('
        if (value === '.' && (!expression || isPrevOperator || prevChar === '(')) {
            setExpression(prev => prev + '0.');
            return;
        }

        // Default: append input
        setExpression(prev => prev + value);
    }, [disabledButtons, expression, result, memory, isError, justCalculated, angleMode]);

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement || (event.target as HTMLElement)?.isContentEditable) {
                return;
            }

            if (event.key === 'Escape') {
                if (isHistoryOpen) {
                    setIsHistoryOpen(false);
                    event.preventDefault();
                    return;
                }
                if (isSettingsOpen) {
                    setIsSettingsOpen(false);
                    event.preventDefault();
                    return;
                }
            }

            // Direct keyboard shortcuts (without modifier keys)
            if (!event.ctrlKey && !event.altKey && !event.metaKey) {
                const keyLower = event.key.toLowerCase();

                // A : on/off the toggle accessible mode
                if (keyLower === 'a') {
                    event.preventDefault();
                    setIsAccessibilityModeOn(prev => !prev);
                    return;
                }

                // S : open the settings
                if (keyLower === 's') {
                    event.preventDefault();
                    setIsSettingsOpen(prev => !prev);
                    return;
                }

                // G: to open the graphing section
                if (keyLower === 'g') {
                    event.preventDefault();
                    setActiveTab('graphing');
                    setIsHistoryOpen(false);
                    return;
                }

                // C : to open the calculator section
                if (keyLower === 'c') {
                    event.preventDefault();
                    setActiveTab('calculator');
                    setIsHistoryOpen(false);
                    return;
                }

                // / or ?: to open the help section
                if (event.key === '/' || event.key === '?') {
                    event.preventDefault();
                    setActiveTab('help');
                    setIsHistoryOpen(false);
                    return;
                }

                // H : to open the calculation history
                if (keyLower === 'h') {
                    event.preventDefault();
                    if (isHistoryOpen) {
                        setIsHistoryOpen(false);
                    } else {
                        setActiveTab('calculator');
                        setIsHistoryOpen(true);
                    }
                    return;
                }
            }

            if (event.ctrlKey) {
                let isShortcut = true;
                switch (event.key.toLowerCase()) {
                    case 'a':
                        setIsAccessibilityModeOn(prev => !prev);
                        break;
                    case 'c':
                        setActiveTab('calculator');
                        setIsHistoryOpen(false);
                        break;
                    case 'g':
                        setActiveTab('graphing');
                        setIsHistoryOpen(false);
                        break;
                    case 'h':
                        if (isHistoryOpen) {
                            setIsHistoryOpen(false);
                        } else {
                            setActiveTab('calculator');
                            setIsHistoryOpen(true);
                        }
                        break;
                    case 'b':
                        setIsAccessibilityModeOn(prev => !prev);
                        break;
                    case 's':
                        setIsSettingsOpen(prev => !prev);
                        break;
                    default:
                        isShortcut = false;
                        break;
                }

                if (isShortcut) {
                    event.preventDefault();
                }
                return;
            }
            
            if (activeTab === 'calculator') {
                let handled = true;
                if ((event.key >= '0' && event.key <= '9') || ['+', '-', '*', '^', '%', '(', ')', '!', '.'].includes(event.key)) {
                    handleButtonClick(event.key);
                } else if (event.key === 'Enter' || event.key === '=') {
                    handleButtonClick('=');
                } else if (event.key === 'Backspace') {
                    handleButtonClick('C');
                } else if (event.key === 'Delete') {
                    handleButtonClick('AC');
                } else {
                    handled = false;
                }

                if (handled) {
                    event.preventDefault();
                }
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [handleButtonClick, activeTab, isHistoryOpen, isSettingsOpen]);

    const displayExpression = expression.replace(/_yroot_\(/g, '√');

    // Faint live result preview before "=" is pressed
    const previewResult = useMemo(() => {
        if (result || isError || justCalculated) return '';
        return getExpressionPreview(expression, angleMode);
    }, [expression, result, isError, justCalculated, angleMode]);

    // Theme container styling
    const appBgMap: Record<ColorTheme, string> = {
        default: 'bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200',
        violet: 'bg-[#f6f1fd] dark:bg-[#0f091c] text-purple-950 dark:text-purple-100',
        monochrome: 'bg-zinc-100 dark:bg-black text-black dark:text-white',
        pink: 'bg-[#fff0f5] dark:bg-[#1a0815] text-pink-950 dark:text-pink-100',
    };

    const cardBgMap: Record<ColorTheme, string> = {
        default: 'bg-slate-200/50 dark:bg-slate-800/50 border-slate-300 dark:border-slate-700',
        violet: 'bg-[#eeddfa]/70 dark:bg-[#1c1233]/85 border-purple-200 dark:border-purple-900/60 shadow-xl shadow-purple-950/20',
        monochrome: 'bg-zinc-200/60 dark:bg-zinc-900/90 border-zinc-300 dark:border-zinc-800 shadow-2xl',
        pink: 'bg-[#ffdfe8]/70 dark:bg-[#280d20]/85 border-pink-200 dark:border-pink-900/60 shadow-xl shadow-pink-950/20',
    };

    return (
        <>
            <SplashScreen isVisible={isLoading} />
            <div className={`transition-opacity duration-500 ${isLoading ? 'opacity-0' : 'opacity-100'}`}>
                <div className={`${appBgMap[colorTheme]} min-h-screen overflow-y-auto transition-colors duration-300 theme-${colorTheme}`}>
                    <div className={`container mx-auto p-2 sm:p-4 transition-all duration-300 ${isLargeButtons ? 'max-w-xl' : 'max-w-lg'}`}>
                        <Header 
                            theme={theme} 
                            setTheme={setTheme} 
                            isAccessibilityModeOn={isAccessibilityModeOn}
                            setIsAccessibilityModeOn={setIsAccessibilityModeOn}
                            colorTheme={colorTheme}
                            onOpenSettings={() => setIsSettingsOpen(true)}
                            language={language}
                        />

                        <div className={`${cardBgMap[colorTheme]} rounded-2xl shadow-lg p-4 mt-4 border transition-colors duration-300`}>
                            <div className="flex border-b border-slate-300 dark:border-slate-700 mb-4">
                                <TabButton
                                    label={t.calculator}
                                    isActive={activeTab === 'calculator'}
                                    onClick={() => {
                                        setActiveTab('calculator');
                                        setIsHistoryOpen(false);
                                    }}
                                    colorTheme={colorTheme}
                                />
                                <TabButton
                                    id="tour-tab-graphing"
                                    label={t.graphing}
                                    isActive={activeTab === 'graphing'}
                                    onClick={() => {
                                        setActiveTab('graphing');
                                        setIsHistoryOpen(false);
                                    }}
                                    colorTheme={colorTheme}
                                />
                                <TabButton
                                    label={t.help}
                                    isActive={activeTab === 'help'}
                                    onClick={() => {
                                        setActiveTab('help');
                                        setIsHistoryOpen(false);
                                    }}
                                    colorTheme={colorTheme}
                                />
                            </div>
                            
                            {activeTab === 'calculator' && (
                                <>
                                    <Display 
                                        expression={displayExpression} 
                                        result={result} 
                                        preview={previewResult}
                                        isError={isError} 
                                        memoryActive={memory !== 0}
                                        colorTheme={colorTheme}
                                        isHistoryOpen={isHistoryOpen}
                                        onToggleHistory={() => setIsHistoryOpen(prev => !prev)}
                                        language={language}
                                        angleMode={angleMode}
                                        onToggleAngleMode={handleToggleAngleMode}
                                        textSize={textSize}
                                    />
                                    {/* Keypad Container with slide-down HistoryPanel covering keypad only */}
                                    <div className="relative overflow-hidden rounded-b-2xl">
                                        <Calculator 
                                            onButtonClick={handleButtonClick} 
                                            isAccessibilityModeOn={isAccessibilityModeOn}
                                            colorTheme={colorTheme}
                                            language={language}
                                            disabledButtons={disabledButtons}
                                            textSize={textSize}
                                            isLargeButtons={isLargeButtons}
                                        />

                                        <HistoryPanel
                                            isOpen={isHistoryOpen}
                                            onClose={() => setIsHistoryOpen(false)}
                                            history={history}
                                            onSelectEntry={(selectedResult) => {
                                                setExpression(selectedResult);
                                                setResult('');
                                                setIsError(false);
                                                setJustCalculated(true);
                                                setIsHistoryOpen(false);
                                            }}
                                            onClearHistory={() => {
                                                setHistory([]);
                                                clearHistoryStorage();
                                            }}
                                            colorTheme={colorTheme}
                                            language={language}
                                        />
                                    </div>
                                </>
                            )}
                            {activeTab === 'graphing' && (
                                <Graphing 
                                    colorTheme={colorTheme} 
                                    language={language} 
                                    angleMode={angleMode}
                                    onToggleAngleMode={handleToggleAngleMode}
                                />
                            )}
                            {activeTab === 'help' && (
                                <Help 
                                    language={language} 
                                    colorTheme={colorTheme}
                                    onReplayTour={handleStartTour}
                                />
                            )}

                        </div>
                        <footer className="text-center text-xs text-slate-500 dark:text-slate-400 mt-4">
                            {t.footer}
                        </footer>
                    </div>
                </div>
            </div>

            {/* Settings Modal */}
            <SettingsModal
                isOpen={isSettingsOpen}
                onClose={() => setIsSettingsOpen(false)}
                colorTheme={colorTheme}
                setColorTheme={handleSetColorTheme}
                language={language}
                setLanguage={handleSetLanguage}
                textSize={textSize}
                setTextSize={handleSetTextSize}
                isLargeButtons={isLargeButtons}
                setIsLargeButtons={handleToggleLargeButtons}
            />

            {/* First-launch Guided Tour */}
            <GuidedTour
                isOpen={isTourOpen}
                onClose={handleCloseTour}
                colorTheme={colorTheme}
                language={language}
                isHistoryOpen={isHistoryOpen}
                isAccessibilityModeOn={isAccessibilityModeOn}
                activeTab={activeTab}
            />
        </>
    );
};

interface TabButtonProps {
    id?: string;
    label: string;
    isActive: boolean;
    onClick: () => void;
    colorTheme?: ColorTheme;
}

const TabButton: React.FC<TabButtonProps> = ({ id, label, isActive, onClick, colorTheme = 'default' }) => {
    const activeThemeClasses: Record<ColorTheme, string> = {
        default: 'text-orange-500 border-b-2 border-orange-500 focus:ring-orange-500',
        violet: 'text-purple-600 dark:text-purple-400 border-b-2 border-purple-600 dark:border-purple-400 focus:ring-purple-500',
        monochrome: 'text-neutral-900 dark:text-white border-b-2 border-neutral-900 dark:border-white focus:ring-neutral-400 font-bold',
        pink: 'text-pink-600 dark:text-pink-400 border-b-2 border-pink-600 dark:border-pink-400 focus:ring-pink-500',
    };

    return (
        <button
            id={id}
            onClick={onClick}
            className={`px-4 py-2 text-sm font-medium transition-colors duration-200 focus:outline-none focus:ring-2 rounded-t-lg ${
                isActive
                    ? activeThemeClasses[colorTheme]
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
            }`}
        >
            {label}
        </button>
    );
};

export default App;