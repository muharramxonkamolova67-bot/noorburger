import React, { useState } from 'react';
import { Utensils } from 'lucide-react';

interface FoodImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  cropOrigin?: string;
  cropScale?: number;
}

export const FoodImage: React.FC<FoodImageProps> = ({
  src,
  alt,
  className = '',
  objectPosition = 'center center',
  cropOrigin = 'center center',
  cropScale = 1,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-orange-50 via-amber-50 to-red-50 dark:from-zinc-800 dark:via-zinc-850 dark:to-zinc-900 text-orange-600 dark:text-amber-400 p-4 text-center ${className}`}
      >
        <Utensils className="w-8 h-8 opacity-75" />
        <span className="text-xs font-medium text-stone-600 dark:text-zinc-300 line-clamp-2">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <div className={`w-full h-full overflow-hidden ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setHasError(true)}
        style={{
          objectPosition,
          transformOrigin: cropOrigin,
          transform: cropScale !== 1 ? `scale(${cropScale})` : undefined,
        }}
        className="w-full h-full object-cover"
      />
    </div>
  );
};
