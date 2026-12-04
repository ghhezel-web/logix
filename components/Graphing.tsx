import React, { useState, useMemo, useCallback } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { generateGraphData } from '../services/graphingService';
import type { ColorTheme, Language, AngleMode } from '../types';
import { getTranslation } from '../services/translations';

interface GraphingProps {
    colorTheme?: ColorTheme;
    language?: Language;
    angleMode?: AngleMode;
    onToggleAngleMode?: () => void;
}

const themeColors: Record<ColorTheme, string[]> = {
    default: ['#f97316', '#3b82f6', '#10b981', '#8b5cf6', '#ec4899'],
    violet: ['#a855f7', '#ec4899', '#38bdf8', '#fbbf24', '#34d399'],
    monochrome: ['#ffffff', '#a3a3a3', '#737373', '#525252', '#d4d4d4'],
    pink: ['#ec4899', '#f43f5e', '#a855f7', '#38bdf8', '#fb923c'],
};

const XIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
);

export const Graphing: React.FC<GraphingProps> = ({ colorTheme = 'default', language = 'en', angleMode = 'DEG', onToggleAngleMode }) => {
    const [functions, setFunctions] = useState<string[]>(['sin(x)']);
    const [domain, setDomain] = useState({ xMin: -10, xMax: 10 });
    const t = getTranslation(language);
    const colors = themeColors[colorTheme];

    const data = useMemo(() => {
        return generateGraphData(functions, domain.xMin, domain.xMax, 400, angleMode);
    }, [functions, domain, angleMode]);

    const handleFunctionChange = (index: number, value: string) => {
        const newFunctions = [...functions];
        newFunctions[index] = value;
        setFunctions(newFunctions);
    };

    const addFunction = () => {
        if (functions.length < 5) {
            setFunctions([...functions, '']);
        }
    };

    const removeFunction = (index: number) => {
        setFunctions(functions.filter((_, i) => i !== index));
    };
    
    const adjustDomain = useCallback((factor: number, pan: number) => {
        setDomain(prev => {
            const range = prev.xMax - prev.xMin;
            const newRange = range * factor;
            const center = (prev.xMax + prev.xMin) / 2 + pan * range;
            return {
                xMin: center - newRange / 2,
                xMax: center + newRange / 2
            };
        });
    }, []);

    const zoomIn = () => adjustDomain(0.8, 0);
    const zoomOut = () => adjustDomain(1.25, 0);
    const panLeft = () => adjustDomain(1, -0.1);
    const panRight = () => adjustDomain(1, 0.1);

    const focusRingMap: Record<ColorTheme, string> = {
        default: 'focus:ring-orange-500',
        violet: 'focus:ring-purple-500',
        monochrome: 'focus:ring-neutral-400',
        pink: 'focus:ring-pink-400',
    };

    return (
        <div className="flex flex-col space-y-4">
            <div className="space-y-2">
                {functions.map((func, index) => (
                    <div key={index} className="flex items-center space-x-2">
                        <span className="w-4 h-4 rounded-sm" style={{ backgroundColor: colors[index % colors.length] }}></span>
                        <input
                            id={index === 0 ? "tour-graph-input" : undefined}
                            type="text"
                            value={func}
                            onChange={(e) => handleFunctionChange(index, e.target.value)}
                            placeholder={t.functionPlaceholder}
                            className={`flex-grow bg-slate-100 dark:bg-slate-900 rounded-md p-2 text-sm focus:outline-none focus:ring-2 ${focusRingMap[colorTheme]}`}
                        />
                         <button onClick={() => removeFunction(index)} className="p-1 rounded-full text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-50" aria-label="Remove function">
                            <XIcon/>
                        </button>
                    </div>
                ))}
                {functions.length < 5 && (
                    <button id="tour-graph-add" onClick={addFunction} className="w-full text-sm py-2 px-4 rounded-md bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors">
                        {t.addFunction}
                    </button>
                )}
            </div>

            <div className="h-64 md:h-80 w-full bg-slate-100 dark:bg-slate-900 rounded-lg p-2">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                        <XAxis dataKey="x" type="number" domain={[domain.xMin, domain.xMax]} tickFormatter={(tick) => tick.toFixed(1)} />
                        <YAxis />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: 'rgba(30, 41, 59, 0.8)',
                                border: '1px solid #475569',
                                borderRadius: '0.5rem',
                            }}
                            labelStyle={{ color: '#cbd5e1' }}
                        />
                        <Legend />
                        {functions.map((func, index) => (
                            <Line
                                key={index}
                                type="monotone"
                                dataKey={`y${index}`}
                                stroke={colors[index % colors.length]}
                                strokeWidth={2}
                                dot={false}
                                name={func || `f${index + 1}(x)`}
                                connectNulls={false}
                            />
                        ))}
                    </LineChart>
                </ResponsiveContainer>
            </div>
             <div id="tour-graph-controls" className="flex justify-center items-center space-x-2">
                <button onClick={zoomIn} className="px-3 py-1 text-sm rounded-md bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600">{t.zoomIn}</button>
                <button onClick={panLeft} className="px-3 py-1 text-sm rounded-md bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600">{t.panLeft}</button>
                <button onClick={panRight} className="px-3 py-1 text-sm rounded-md bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600">{t.panRight}</button>
                <button onClick={zoomOut} className="px-3 py-1 text-sm rounded-md bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600">{t.zoomOut}</button>
                {onToggleAngleMode && (
                    <button
                        onClick={onToggleAngleMode}
                        className={`px-3 py-1 text-sm font-bold font-mono rounded-md border transition-colors ${
                            colorTheme === 'monochrome'
                                ? 'bg-neutral-200 dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100 border-neutral-300 dark:border-neutral-700'
                                : colorTheme === 'violet'
                                ? 'bg-purple-500/15 hover:bg-purple-500/25 text-purple-600 dark:text-purple-300 border-purple-500/30'
                                : colorTheme === 'pink'
                                ? 'bg-pink-500/15 hover:bg-pink-500/25 text-pink-600 dark:text-pink-300 border-pink-500/30'
                                : 'bg-orange-500/15 hover:bg-orange-500/25 text-orange-600 dark:text-orange-400 border-orange-500/30'
                        }`}
                        title={t.toggleAngleMode}
                        aria-label={t.toggleAngleMode}
                    >
                        {angleMode === 'RAD' ? t.rad : t.deg}
                    </button>
                )}
            </div>
        </div>
    );
};
