import React from 'react';

interface NoorLogoProps {
  className?: string;
  variant?: 'header' | 'hero';
}

export const NoorLogo: React.FC<NoorLogoProps> = ({
  className = '',
  variant = 'header',
}) => {
  if (variant === 'hero') {
    return (
      <div
        className={`relative inline-flex items-center justify-center w-44 h-44 sm:w-52 sm:h-52 rounded-full p-1.5 bg-gradient-to-tr from-yellow-400 via-amber-300 to-fuchsia-600 shadow-2xl shadow-black/40 select-none ${className}`}
      >
        <div className="w-full h-full rounded-full bg-zinc-950 p-1 flex items-center justify-center">
          <div className="w-full h-full rounded-full bg-gradient-to-br from-orange-500 via-orange-600 to-red-600 border-2 border-yellow-400/90 flex flex-col items-center justify-center px-3 text-center shadow-inner">
            <span className="font-display font-extrabold text-3xl sm:text-4xl tracking-wider text-white leading-none drop-shadow-xs">
              NOOR
            </span>
            <svg
              viewBox="0 0 60 16"
              className="w-14 sm:w-16 h-4 text-yellow-300 my-0.5 drop-shadow-xs"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M6 3C18 14 42 14 54 3"
                stroke="currentColor"
                strokeWidth="5"
                strokeLinecap="round"
              />
            </svg>
            <span className="font-display font-extrabold text-xl sm:text-2xl tracking-[0.14em] text-white leading-none drop-shadow-xs">
              BURGER
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-2.5 shrink-0 select-none ${className}`}>
      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 via-orange-600 to-red-600 border-2 border-yellow-400 flex flex-col items-center justify-center shadow-sm">
        <span className="font-display font-extrabold text-[9px] tracking-wider text-white leading-none">
          NOOR
        </span>
        <svg
          viewBox="0 0 28 7"
          className="w-4 h-1.5 text-yellow-300"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M3 1.5C9 6 19 6 25 1.5"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </svg>
        <span className="font-display font-extrabold text-[6.5px] tracking-[0.12em] text-white leading-none">
          BURGER
        </span>
      </div>

      <span className="font-display font-extrabold tracking-tight text-stone-900 dark:text-white whitespace-nowrap text-lg sm:text-xl uppercase">
        Noor Burger
      </span>
    </div>
  );
};
