export interface HistoryItem {
    expression: string;
    result: string;
    timestamp: number;
}

const HISTORY_STORAGE_KEY = 'logix_calc_history';
const MAX_HISTORY_ITEMS = 50;

/**
 * Safely load calculation history from localStorage.
 * Wrapped in try/catch to protect against errors and corrupted storage.
 */
export const loadHistory = (): HistoryItem[] => {
    try {
        if (typeof window === 'undefined' || !window.localStorage) {
            return [];
        }
        const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
            return parsed
                .filter(item => item && typeof item.expression === 'string' && typeof item.result === 'string')
                .slice(0, MAX_HISTORY_ITEMS);
        }
        return [];
    } catch (error) {
        console.error('Error loading history from localStorage:', error);
        return [];
    }
};

/**
 * Safely save calculation history to localStorage.
 * Limits to the last 50 items.
 */
export const saveHistory = (items: HistoryItem[]): void => {
    try {
        if (typeof window === 'undefined' || !window.localStorage) {
            return;
        }
        const limited = items.slice(0, MAX_HISTORY_ITEMS);
        localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(limited));
    } catch (error) {
        console.error('Error saving history to localStorage:', error);
    }
};

/**
 * Safely remove history from localStorage.
 */
export const clearHistoryStorage = (): void => {
    try {
        if (typeof window === 'undefined' || !window.localStorage) {
            return;
        }
        localStorage.removeItem(HISTORY_STORAGE_KEY);
    } catch (error) {
        console.error('Error clearing history from localStorage:', error);
    }
};
