import React from 'react';
import type { ButtonType, ColorTheme, Language, TextSize } from '../types';
import { speak } from '../services/speechService';

interface CalculatorButtonProps {
    id?: string;
    label: React.ReactNode;
    onClick: () => void;
    type: ButtonType;
    gridSpan?: number;
    description?: string;
    descriptionFr?: string;
    descriptionAr?: string;
    isAccessibilityModeOn: boolean;
    colorTheme?: ColorTheme;
    language?: Language;
    disabled?: boolean;
    textSize?: TextSize;
    isLargeButtons?: boolean;
}

const standardTextSizeMap: Record<TextSize, string> = {
    'small': 'text-base sm:text-lg',
    'medium': 'text-lg sm:text-xl',
    'large': 'text-xl sm:text-2xl font-semibold',
    'extra-large': 'text-2xl sm:text-3xl font-bold',
};

const compactTextSizeMap: Record<TextSize, string> = {
    'small': 'text-xs sm:text-xs',
    'medium': 'text-xs sm:text-sm',
    'large': 'text-sm sm:text-base font-semibold',
    'extra-large': 'text-base sm:text-lg font-bold',
};

// Map ButtonType to the CSS 3D key group class
const key3dGroupMap: Record<ButtonType, string> = {
    number: 'key-3d-number',
    operator: 'key-3d-operator',
    function: 'key-3d-function',
    memory: 'key-3d-memory',
    action: 'key-3d-accent',
};

export const CalculatorButton: React.FC<CalculatorButtonProps> = ({
    id,
    label,
    onClick,
    type,
    gridSpan,
    description,
    descriptionFr,
    descriptionAr,
    isAccessibilityModeOn,
    colorTheme = 'default',
    language = 'en',
    disabled = false,
    textSize = 'medium',
    isLargeButtons = false,
}) => {
    const isMultiChar = typeof label === 'string' && label.length > 2;
    const textSizeClass = (type === 'function' || type === 'memory' || isMultiChar)
        ? compactTextSizeMap[textSize]
        : standardTextSizeMap[textSize];

    const heightClass = isLargeButtons
        ? 'h-16 sm:h-20 min-h-[64px] sm:min-h-[80px]'
        : 'h-14 sm:h-16';

    // 3D key classes
    const key3dClass = `key-3d ${key3dGroupMap[type]}${isLargeButtons ? ' key-large' : ''}`;

    const interactiveClasses = disabled
        ? 'pointer-events-none'
        : 'cursor-pointer';

    const baseClasses = `${heightClass} rounded-xl ${textSizeClass} font-medium focus:outline-none select-none flex items-center justify-center text-center px-1 truncate ${interactiveClasses}`;

    const spanClass = gridSpan ? `col-span-${gridSpan}` : 'col-span-1';
    const activeText =
        language === 'fr'
            ? descriptionFr || description
            : language === 'ar'
            ? descriptionAr || description
            : description;

    const handleMouseEnter = () => {
        if (isAccessibilityModeOn && !disabled) {
            speak(activeText, language);
        }
    };

    return (
        <button
            id={id}
            onClick={disabled ? undefined : onClick}
            onMouseEnter={handleMouseEnter}
            disabled={disabled}
            className={`${baseClasses} ${key3dClass} ${spanClass}`}
            title={disabled ? undefined : activeText}
            aria-label={activeText}
            aria-disabled={disabled}
        >
            {label}
        </button>
    );
};