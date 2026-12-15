import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Phone, ShoppingBag } from 'lucide-react';
import { Language, MenuItem } from '../types';
import { TranslationSchema } from '../i18n/translations';
import { MENU_ITEMS } from '../data/menu';
import { formatPrice } from '../utils/format';
import { FoodImage } from './FoodImage';
import { NoorLogo } from './NoorLogo';

interface HeroSectionProps {
  t: TranslationSchema;
  language: Language;
  onOrderFeatured: (item: MenuItem) => void;
}

const FEATURED_SLIDE_IDS = [
  'burger-noor-special',
  'pizza-pepperoni',
  'hotdog-double',
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  t,
  language,
  onOrderFeatured,
}) => {
  const [slideIndex, setSlideIndex] = useState(0);
  const [typedText, setTypedText] = useState('');

  const slides = FEATURED_SLIDE_IDS.map(
    (id) => MENU_ITEMS.find((m) => m.id === id) ?? MENU_ITEMS[0]
  );
  const currentItem = slides[slideIndex];
  const fullDesc = currentItem.description[language];

  // Auto-advance hero slides
  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [slides.length]);

  // Human-like typewriter effect for the yellow script tagline
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setTypedText(fullDesc);
      return;
    }

    setTypedText('');
    let idx = 0;
    const interval = setInterval(() => {
      idx += 1;
      setTypedText(fullDesc.slice(0, idx));
      if (idx >= fullDesc.length) {
        clearInterval(interval);
      }
    }, 42);

    return () => clearInterval(interval);
  }, [fullDesc, slideIndex]);

  const handlePrev = () => {
    setSlideIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setSlideIndex((prev) => (prev + 1) % slides.length);
  };

  const deliveryBadge =
    language === 'uz'
      ? "UYCHI BO'YLAB TEZKOR YETKAZISH"
      : language === 'ru'
        ? 'БЫСТРАЯ ДОСТАВКА ПО УЙЧИ'
        : 'FAST DELIVERY ACROSS UYCHI';

  const orderNowLabel =
    language === 'uz'
      ? 'Hozir buyurtma berish'
      : language === 'ru'
        ? 'Заказать сейчас'
        : 'Order Now';

  const fullMenuLabel =
    language === 'uz'
      ? "To'liq menyu"
      : language === 'ru'
        ? 'Всё меню'
        : 'Full Menu';

  const isTyping = typedText.length < fullDesc.length;

  return (
    <section
      id="top"
      className="relative w-full overflow-hidden bg-gradient-to-br from-red-600 via-red-600 to-rose-700 text-white"
    >
      {/* Diagonal deeper crimson backdrop panel matching screenshot */}
      <div
        className="hidden lg:block absolute inset-y-0 right-0 w-[56%] bg-red-800/45 pointer-events-none"
        style={{ clipPath: 'polygon(14% 0, 100% 0, 100% 100%, 0% 100%)' }}
        aria-hidden="true"
      />
      <div
        className="hidden lg:block absolute bottom-0 left-0 w-44 h-24 bg-zinc-950 pointer-events-none"
        style={{ clipPath: 'polygon(0 0, 100% 100%, 0 100%)' }}
        aria-hidden="true"
      />

      {/* Left / Right Carousel Navigation Arrows */}
      <button
        type="button"
        onClick={handlePrev}
        aria-label="Previous slide"
        className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/30 hover:bg-black/50 text-white flex items-center justify-center transition-colors cursor-pointer"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        type="button"
        onClick={handleNext}
        aria-label="Next slide"
        className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/30 hover:bg-black/50 text-white flex items-center justify-center transition-colors cursor-pointer"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Hero Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-10 sm:px-14 lg:px-16 py-8 sm:py-12 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-10">
          {/* Left Side: Circular Emblem + Hours + Live-Typed Script Yellow Description */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left gap-5">
            <NoorLogo variant="hero" />

            <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-black/25 border border-white/10 text-xs sm:text-sm font-medium text-white/95 font-mono tabular-nums">
              {t.footer.hoursValue}
            </div>

            <div className="min-h-[88px] sm:min-h-[96px] flex items-start justify-center lg:justify-start">
              <p className="font-script text-3xl sm:text-4xl lg:text-[40px] font-bold leading-tight text-yellow-300 drop-shadow-[0_2px_0_rgba(0,0,0,0.45)] max-w-md">
                <span>{typedText}</span>
                {isTyping && (
                  <span
                    className="inline-block w-0.5 h-7 sm:h-8 bg-yellow-300 ml-1 align-middle animate-pulse"
                    aria-hidden="true"
                  />
                )}
              </p>
            </div>
          </div>

          {/* Right Side: Tilted Food Showcase Card + Script Titles + 2-Row Black Pill Buttons */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start gap-5">
            {/* Tilted dark backing + golden bordered food photo */}
            <div className="relative w-full max-w-lg mx-auto lg:mx-0">
              <div
                className="absolute inset-0 bg-zinc-950 rounded-3xl rotate-[-2.5deg] translate-y-1 shadow-2xl"
                aria-hidden="true"
              />
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentItem.id + '-img'}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.3 }}
                  className="relative aspect-[16/10] w-full rounded-3xl overflow-hidden border-2 border-yellow-400 shadow-2xl bg-zinc-900"
                >
                  <FoodImage
                    src={currentItem.image}
                    alt={currentItem.name[language]}
                    cropOrigin={currentItem.imageOrigin}
                    cropScale={currentItem.imageScale}
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Brand Script Title + Angled Delivery Tag */}
            <div className="w-full max-w-lg mx-auto lg:mx-0 flex flex-col items-center lg:items-start gap-2 text-center lg:text-left">
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <span className="font-script font-bold text-3xl sm:text-4xl text-white drop-shadow-[0_2px_0_rgba(0,0,0,0.45)] leading-none">
                  Noor Burger
                </span>
                <span className="inline-block bg-zinc-950 text-yellow-300 font-display italic font-extrabold text-xs sm:text-sm px-3.5 py-1 -skew-x-12 shadow-md">
                  {deliveryBadge}
                </span>
              </div>

              {/* Featured Item Name + Angled Yellow Price Tag */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <h1 className="font-script font-bold text-3xl sm:text-5xl text-white drop-shadow-[0_2px_0_rgba(0,0,0,0.45)] leading-none">
                  {currentItem.name[language]}
                </h1>
                <span className="inline-block bg-zinc-950 text-yellow-300 font-display italic font-extrabold text-lg sm:text-2xl px-4 py-1 -skew-x-12 font-mono tabular-nums shadow-md">
                  {formatPrice(currentItem.price, t.currency).toUpperCase()}
                </span>
              </div>

              {/* Row 1: Primary Action Buttons */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 mt-2">
                <button
                  type="button"
                  onClick={() => onOrderFeatured(currentItem)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-950 hover:bg-zinc-900 text-white font-semibold text-sm shadow-lg transition-transform active:scale-[0.98] whitespace-nowrap cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4 text-white" />
                  <span>{orderNowLabel}</span>
                </button>

                <a
                  href="#menu"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/15 hover:bg-white/25 border border-white/30 text-white font-semibold text-sm transition-colors whitespace-nowrap"
                >
                  <span>{fullMenuLabel}</span>
                </a>
              </div>

              {/* Row 2 Underneath: Phone + Telegram + Instagram matching screenshot 2 */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 mt-1">
                <a
                  href="tel:+998953091515"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-zinc-950 hover:bg-zinc-900 text-white font-mono font-bold text-xs tabular-nums transition-colors whitespace-nowrap shadow-md"
                >
                  <Phone className="w-3.5 h-3.5 text-yellow-400" />
                  <span>+998 95 309 15 15</span>
                </a>

                <a
                  href="https://t.me"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-zinc-950 hover:bg-zinc-900 text-white font-semibold text-xs transition-colors whitespace-nowrap shadow-md"
                >
                  <svg className="w-3.5 h-3.5 text-yellow-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m22 2-7 20-4-9-9-4Z" />
                    <path d="M22 2 11 13" />
                  </svg>
                  <span>Telegram</span>
                </a>

                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-zinc-950 hover:bg-zinc-900 text-white font-semibold text-xs transition-colors whitespace-nowrap shadow-md"
                >
                  <svg className="w-3.5 h-3.5 text-yellow-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                  <span>Instagram</span>
                </a>
              </div>

              <p className="text-xs text-white/85 font-medium mt-0.5">
                {t.footer.addressValue}
              </p>
            </div>
          </div>
        </div>

        {/* Slide Indicator Dots */}
        <div className="flex items-center justify-center gap-2 mt-6">
          {slides.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setSlideIndex(idx)}
              aria-label={`Slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                idx === slideIndex ? 'w-7 bg-yellow-300' : 'w-2 bg-white/40 hover:bg-white/70'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
