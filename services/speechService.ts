import type { Language } from '../types';

export const speak = (text: string | undefined, lang: Language = 'en') => {
    if (!text || typeof window === 'undefined' || !window.speechSynthesis) {
        return;
    }

    // Cancel any ongoing speech to prevent overlap and ensure responsiveness
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    
    // Configure the speech language according to selected language
    utterance.lang = lang === 'fr' ? 'fr-FR' : lang === 'ar' ? 'ar-SA' : 'en-US';
    utterance.rate = 1.05; 
    utterance.pitch = 1;

    window.speechSynthesis.speak(utterance);
};
