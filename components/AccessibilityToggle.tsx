import React from 'react';

interface AccessibilityToggleProps {
    isAccessibilityModeOn: boolean;
    setIsAccessibilityModeOn: React.Dispatch<React.SetStateAction<boolean>>;
}

const AccessibilityIcon = ({ isActive }: { isActive: boolean }) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        width="20" 
        height="20" 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        className={isActive ? 'text-orange-500' : 'text-slate-500 dark:text-slate-400'}
    >
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
        <circle cx="12" cy="7" r="4"></circle>
    </svg>
);


export const AccessibilityToggle: React.FC<AccessibilityToggleProps> = ({ isAccessibilityModeOn, setIsAccessibilityModeOn }) => {
    const toggleMode = () => {
        setIsAccessibilityModeOn(prevMode => !prevMode);
    };

    return (
        <button
            id="tour-accessibility"
            onClick={toggleMode}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-orange-500 ${
                isAccessibilityModeOn ? 'bg-orange-100 dark:bg-orange-800/50' : 'bg-slate-200 dark:bg-slate-700'
            }`}
            aria-label="Toggle Accessibility Mode"
            title="Toggle Accessibility Mode (A)"
        >
            <AccessibilityIcon isActive={isAccessibilityModeOn} />
        </button>
    );
};
