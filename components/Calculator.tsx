import React from 'react';
import type { CalculatorButtonConfig, ColorTheme, Language, TextSize } from '../types';
import { CalculatorButton } from './CalculatorButton';

interface CalculatorProps {
    onButtonClick: (value: string) => void;
    isAccessibilityModeOn: boolean;
    colorTheme?: ColorTheme;
    language?: Language;
    disabledButtons?: Set<string>;
    textSize?: TextSize;
    isLargeButtons?: boolean;
}

const BackspaceIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 4H8l-7 8 7 8h13a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z" />
        <line x1="18" y1="9" x2="12" y2="15" />
        <line x1="12" y1="9" x2="18" y2="15" />
    </svg>
);

const buttonsConfig: CalculatorButtonConfig[] = [
    // Scientific functions
    { label: 'sin', value: 'sin(', type: 'function', description: 'Sine', descriptionFr: 'Sinus', descriptionAr: 'جيب' },
    { label: 'cos', value: 'cos(', type: 'function', description: 'Cosine', descriptionFr: 'Cosinus', descriptionAr: 'جيب التمام' },
    { label: 'tan', value: 'tan(', type: 'function', description: 'Tangent', descriptionFr: 'Tangente', descriptionAr: 'ظل' },
    { label: 'ln', value: 'ln(', type: 'function', description: 'Natural Logarithm', descriptionFr: 'Logarithme naturel', descriptionAr: 'لوغاريتم طبيعي' },
    { label: 'log', value: 'log(', type: 'function', description: 'Base-10 Logarithm', descriptionFr: 'Logarithme décimal', descriptionAr: 'لوغاريتم عشري' },
    { label: 'asin', value: 'asin(', type: 'function', description: 'Arcsine', descriptionFr: 'Arc sinus', descriptionAr: 'قوس الجيب' },
    { label: 'acos', value: 'acos(', type: 'function', description: 'Arccosine', descriptionFr: 'Arc cosinus', descriptionAr: 'قوس جيب التمام' },
    { label: 'atan', value: 'atan(', type: 'function', description: 'Arctangent', descriptionFr: 'Arc tangente', descriptionAr: 'قوس الظل' },
    { label: '√', value: '√(', type: 'function', description: 'Square Root', descriptionFr: 'Racine carrée', descriptionAr: 'جذر تربيعي' },
    { label: 'y√x', value: '_yroot_(', type: 'function', description: 'Nth Root', descriptionFr: 'Racine y-ième', descriptionAr: 'الجذر من الرتبة y' },
    
    // Memory and actions
    { label: 'MC', value: 'MC', type: 'memory', description: 'Memory Clear', descriptionFr: 'Effacer la mémoire', descriptionAr: 'مسح الذاكرة' },
    { label: 'MR', value: 'MR', type: 'memory', description: 'Memory Recall', descriptionFr: 'Rappeler la mémoire', descriptionAr: 'استرجاع الذاكرة' },
    { label: 'M+', value: 'M+', type: 'memory', description: 'Memory Add', descriptionFr: 'Ajouter à la mémoire', descriptionAr: 'إضافة للذاكرة' },
    { label: 'M-', value: 'M-', type: 'memory', description: 'Memory Subtract', descriptionFr: 'Soustraire de la mémoire', descriptionAr: 'طرح من الذاكرة' },
    { label: '%', value: '%', type: 'operator', description: 'Percentage', descriptionFr: 'Pourcentage', descriptionAr: 'نسبة مئوية' },

    { label: 'AC', value: 'AC', type: 'action', description: 'All Clear', descriptionFr: 'Tout effacer', descriptionAr: 'مسح شامل' },
    { label: '(', value: '(', type: 'operator', description: 'Open Parenthesis', descriptionFr: 'Ouvrir parenthèse', descriptionAr: 'فتح قوس' },
    { label: ')', value: ')', type: 'operator', description: 'Close Parenthesis', descriptionFr: 'Fermer parenthèse', descriptionAr: 'إغلاق قوس' },
    { label: 'x!', value: '!', type: 'operator', description: 'Factorial', descriptionFr: 'Factorielle', descriptionAr: 'مضروب' },
    { label: 'x^y', value: '^', type: 'operator', description: 'Power', descriptionFr: 'Puissance', descriptionAr: 'أس' },

    { label: '7', value: '7', type: 'number', description: '7', descriptionFr: 'Sept', descriptionAr: 'سبعة' },
    { label: '8', value: '8', type: 'number', description: '8', descriptionFr: 'Huit', descriptionAr: 'ثمانية' },
    { label: '9', value: '9', type: 'number', description: '9', descriptionFr: 'Neuf', descriptionAr: 'تسعة' },
    { label: 'π', value: 'π', type: 'number', description: 'Pi', descriptionFr: 'Pi', descriptionAr: 'باي' },
    { label: '÷', value: '/', type: 'operator', description: 'Divide', descriptionFr: 'Diviser', descriptionAr: 'قسمة' },

    { label: '4', value: '4', type: 'number', description: '4', descriptionFr: 'Quatre', descriptionAr: 'أربعة' },
    { label: '5', value: '5', type: 'number', description: '5', descriptionFr: 'Cinq', descriptionAr: 'خمسة' },
    { label: '6', value: '6', type: 'number', description: '6', descriptionFr: 'Six', descriptionAr: 'ستة' },
    { label: 'e', value: 'e', type: 'number', description: "Euler's Number", descriptionFr: "Nombre d'Euler", descriptionAr: 'عدد أويلر' },
    { label: '×', value: '*', type: 'operator', description: 'Multiply', descriptionFr: 'Multiplier', descriptionAr: 'ضرب' },

    { label: '1', value: '1', type: 'number', description: '1', descriptionFr: 'Un', descriptionAr: 'واحد' },
    { label: '2', value: '2', type: 'number', description: '2', descriptionFr: 'Deux', descriptionAr: 'اثنان' },
    { label: '3', value: '3', type: 'number', description: '3', descriptionFr: 'Trois', descriptionAr: 'ثلاثة' },
    { label: <BackspaceIcon />, value: 'C', type: 'action', description: 'Clear Last Entry', descriptionFr: 'Effacer dernier caractère', descriptionAr: 'مسح الرمز الأخير' },
    { label: '-', value: '-', type: 'operator', description: 'Subtract', descriptionFr: 'Soustraire', descriptionAr: 'طرح' },

    { label: '0', value: '0', type: 'number', description: '0', descriptionFr: 'Zéro', descriptionAr: 'صفر' },
    { label: '.', value: '.', type: 'number', description: 'Decimal Point', descriptionFr: 'Point décimal', descriptionAr: 'فاصلة عشرية' },
    { label: '=', value: '=', type: 'action', gridSpan: 2, description: 'Equals', descriptionFr: 'Égal', descriptionAr: 'يساوي' },
    { label: '+', value: '+', type: 'operator', description: 'Add', descriptionFr: 'Additionner', descriptionAr: 'جمع' },
];

export const Calculator: React.FC<CalculatorProps> = ({
    onButtonClick,
    isAccessibilityModeOn,
    colorTheme = 'default',
    language = 'en',
    disabledButtons = new Set<string>(),
    textSize = 'medium',
    isLargeButtons = false,
}) => {
    const scientificButtons = buttonsConfig.slice(0, 10);
    const memoryButtons = buttonsConfig.slice(10, 15);
    const remainingButtons = buttonsConfig.slice(15);

    const renderButton = (btn: (typeof buttonsConfig)[0]) => (
        <CalculatorButton
            id={btn.value === 'ln(' ? 'tour-btn-ln' : undefined}
            key={btn.value}
            label={btn.label}
            onClick={() => onButtonClick(btn.value)}
            type={btn.type}
            gridSpan={btn.gridSpan}
            description={btn.description}
            descriptionFr={btn.descriptionFr}
            descriptionAr={btn.descriptionAr}
            isAccessibilityModeOn={isAccessibilityModeOn}
            colorTheme={colorTheme}
            language={language}
            disabled={disabledButtons.has(btn.value)}
            textSize={textSize}
            isLargeButtons={isLargeButtons}
        />
    );

    const gapClass = isLargeButtons ? 'gap-2.5 sm:gap-3.5' : 'gap-2';

    return (
        <div id="tour-keypad" dir="ltr" className={`grid grid-cols-5 ${gapClass} pb-3 overflow-visible transition-all duration-200`}>
            <div id="tour-scientific" className={`col-span-5 grid grid-cols-5 ${gapClass}`}>
                {scientificButtons.map(renderButton)}
            </div>
            <div id="tour-memory" className={`col-span-5 grid grid-cols-5 ${gapClass}`}>
                {memoryButtons.map(renderButton)}
            </div>
            <div className={`col-span-5 grid grid-cols-5 ${gapClass}`}>
                {remainingButtons.map(renderButton)}
            </div>
        </div>
    );
};