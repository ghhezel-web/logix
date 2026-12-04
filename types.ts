import React from 'react';

export type Theme = 'light' | 'dark';
export type ColorTheme = 'default' | 'violet' | 'monochrome' | 'pink';
export type Language = 'en' | 'fr' | 'ar';
export type AngleMode = 'DEG' | 'RAD';
export type TextSize = 'small' | 'medium' | 'large' | 'extra-large';
export type Tab = 'calculator' | 'graphing' | 'help';
export type ButtonType = 'number' | 'operator' | 'function' | 'memory' | 'action';

export interface CalculatorButtonConfig {
    label: React.ReactNode;
    value: string;
    type: ButtonType;
    gridSpan?: number;
    description?: string;
    descriptionFr?: string;
    descriptionAr?: string;
}
