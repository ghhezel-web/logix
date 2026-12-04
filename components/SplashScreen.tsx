import React, { useEffect, useState } from 'react';
import logoImg from '../logo.png';

interface SplashScreenProps {
  isVisible: boolean;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ isVisible }) => {
  const [shouldRender, setShouldRender] = useState(true);

  useEffect(() => {
    if (!isVisible) {
      // Allow fade-out transition (700ms) to complete before unmounting
      const timer = setTimeout(() => {
        setShouldRender(false);
      }, 700);
      return () => clearTimeout(timer);
    } else {
      setShouldRender(true);
    }
  }, [isVisible]);

  if (!shouldRender) {
    return null;
  }

  return (
    <div
      className={`fixed inset-0 flex flex-col items-center justify-center bg-slate-900 z-50 transition-all duration-700 ease-in-out select-none ${
        isVisible ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
      aria-label="Loading application"
    >
      {/* Background ambient lighting */}
      <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-orange-500/15 blur-3xl pointer-events-none animate-pulse" />

      {/* Main content */}
      <div
        className={`relative z-10 flex flex-col items-center transform transition-all duration-700 ease-out ${
          isVisible ? 'scale-100 opacity-100 translate-y-0' : 'scale-95 opacity-0 translate-y-2'
        }`}
      >
        {/* Transparent Logo with soft warm drop shadow */}
        <div className="relative mb-6 flex items-center justify-center">
          <img
            src={logoImg}
            alt="Logix Calculator Logo"
            className="w-36 h-36 sm:w-44 sm:h-44 object-contain filter drop-shadow-[0_12px_24px_rgba(249,115,22,0.35)] transform transition-transform duration-500 hover:scale-105 animate-pulse"
          />
        </div>

        {/* Brand Name */}
        <div className="text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white flex items-center justify-center">
            <span>Logix</span>
            <span className="text-orange-500 animate-pulse">.</span>
          </h1>
          <p className="text-xs sm:text-sm font-semibold tracking-widest text-slate-400 uppercase mt-2">
            Scientific Calculator
          </p>
        </div>

        {/* Sleek Loading Bar */}
        <div className="mt-8 w-44 sm:w-56 h-1.5 bg-slate-800 rounded-full overflow-hidden border border-slate-700/40">
          <div className="h-full bg-gradient-to-r from-orange-600 via-orange-400 to-amber-300 rounded-full animate-splash-progress" />
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;
