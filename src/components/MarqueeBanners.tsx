import React from 'react';
import { Minus, Plus } from 'lucide-react';
import { CartItem, Language, MenuItem } from '../types';
import { TranslationSchema } from '../i18n/translations';
import { MENU_ITEMS } from '../data/menu';
import { formatPrice } from '../utils/format';
import { FoodImage } from './FoodImage';

interface MarqueeBannersProps {
  t: TranslationSchema;
  language: Language;
  cart: CartItem[];
  onAddToCart: (item: MenuItem) => void;
  onUpdateQuantity: (itemId: string, delta: number) => void;
}

const CircularMarqueeCard: React.FC<{
  item: MenuItem;
  t: TranslationSchema;
  language: Language;
  quantity: number;
  onAdd: () => void;
  onUpdateQty: (delta: number) => void;
}> = ({ item, t, language, quantity, onAdd, onUpdateQty }) => {
  return (
    <div className="group w-[238px] sm:w-[264px] shrink-0 rounded-2xl bg-white dark:bg-zinc-900 border border-stone-200/90 dark:border-zinc-800 p-3.5 sm:p-4 flex flex-col justify-between shadow-xs hover:shadow-lg hover:border-yellow-400/90 dark:hover:border-yellow-500/60 hover:-rotate-2 transition-all duration-200">
      <div className="flex flex-col items-center text-center">
        {/* Large circular food photo with golden-yellow ring */}
        <div className="w-44 h-44 sm:w-48 sm:h-48 rounded-full p-1 bg-yellow-400 shadow-md mb-3.5 overflow-hidden">
          <div className="w-full h-full rounded-full overflow-hidden bg-zinc-900">
            <FoodImage
              src={item.image}
              alt={item.name[language]}
              cropOrigin={item.imageOrigin}
              cropScale={item.imageScale}
              className="group-hover:scale-105 transition-transform duration-300"
            />
          </div>
        </div>

        <span className="text-[11px] font-semibold text-red-600 dark:text-amber-400 mb-0.5">
          {t.menu.categories[item.category]}
        </span>

        <h3 className="font-display text-sm sm:text-base font-bold text-stone-900 dark:text-white leading-snug line-clamp-1">
          {item.name[language]}
        </h3>
      </div>

      {/* Price + Red Circular + / - Control */}
      <div className="mt-3.5 pt-2 flex items-center justify-between gap-2">
        <span className="text-xs sm:text-sm font-bold font-mono tabular-nums text-stone-800 dark:text-zinc-200 whitespace-nowrap">
          {formatPrice(item.price, t.currency)}
        </span>

        {quantity === 0 ? (
          <button
            type="button"
            onClick={onAdd}
            aria-label={`${t.menu.addToCart} ${item.name[language]}`}
            className="w-8 h-8 rounded-full bg-red-600 hover:bg-red-700 text-white flex items-center justify-center shadow-xs transition-transform active:scale-95 shrink-0 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
          </button>
        ) : (
          <div className="inline-flex items-center gap-1 rounded-full bg-stone-100 dark:bg-zinc-800 p-0.5 border border-stone-200 dark:border-zinc-700">
            <button
              type="button"
              onClick={() => onUpdateQty(-1)}
              aria-label="Decrease quantity"
              className="w-6 h-6 rounded-full flex items-center justify-center bg-white dark:bg-zinc-900 text-stone-800 dark:text-white hover:text-red-600 cursor-pointer"
            >
              <Minus className="w-3 h-3" />
            </button>
            <span className="min-w-5 text-center text-xs font-bold font-mono tabular-nums text-stone-900 dark:text-white">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => onUpdateQty(1)}
              aria-label="Increase quantity"
              className="w-6 h-6 rounded-full flex items-center justify-center bg-red-600 text-white hover:bg-red-700 cursor-pointer"
            >
              <Plus className="w-3 h-3" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export const MarqueeBanners: React.FC<MarqueeBannersProps> = ({
  t,
  language,
  cart,
  onAddToCart,
  onUpdateQuantity,
}) => {
  // Row 1: Interleaved Lavash, Doner, Burgers & Pizzas so varied dishes appear side-by-side
  const row1Order = [
    'lavash-beef',
    'burger-noor-special',
    'pizza-pepperoni',
    'lavash-cheese',
    'doner-non-burger',
    'burger-double',
    'lavash-chicken',
    'pizza-four-cheese',
    'doner-iskender',
    'lavash-spicy',
    'doner-chicken',
    'pizza-chicken',
    'burger-chizburger',
    'pizza-mushroom',
    'burger-chicken',
  ];
  const row1Items = row1Order
    .map((id) => MENU_ITEMS.find((item) => item.id === id))
    .filter((item): item is MenuItem => Boolean(item));

  // Row 2: Interleaved Sets, Hot-Dogs, Snacks & Drinks
  const row2Order = [
    'set-mix-kombo',
    'hotdog-double',
    'snack-fries',
    'drink-coca-cola',
    'set-noor-combo',
    'hotdog-cheese',
    'snack-nuggets',
    'hotdog-spicy',
    'snack-cheese-sticks',
    'drink-fanta',
    'hotdog-classic',
    'snack-strips',
    'hotdog-chicken',
    'drink-sprite',
  ];
  const row2Items = row2Order
    .map((id) => MENU_ITEMS.find((item) => item.id === id))
    .filter((item): item is MenuItem => Boolean(item));

  const getQty = (id: string) =>
    cart.find((entry) => entry.item.id === id)?.quantity ?? 0;

  return (
    <section id="promos" className="py-8 sm:py-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-stone-900 dark:text-white tracking-tight">
            {t.banners.sectionTitle}
          </h2>
          <p className="text-xs sm:text-sm text-stone-500 dark:text-zinc-400 mt-0.5">
            {t.banners.sectionSubtitle}
          </p>
        </div>
        <a
          href="#menu"
          className="text-xs sm:text-sm font-semibold text-stone-700 dark:text-amber-400 hover:text-red-600 transition-colors whitespace-nowrap"
        >
          {language === 'uz'
            ? 'Barcha turlar bir lentada →'
            : language === 'ru'
              ? 'Все блюда в одной ленте →'
              : 'All items in one strip →'}
        </a>
      </div>

      {/* Dual opposite-direction auto-scrolling rows with enlarged circular photos */}
      <div className="space-y-4">
        {/* Row 1: Scrolls LEFT */}
        <div className="marquee-container relative w-full overflow-hidden py-1">
          <div className="animate-marquee-left gap-4 px-2">
            {[...row1Items, ...row1Items].map((item, idx) => (
              <CircularMarqueeCard
                key={`r1-${item.id}-${idx}`}
                item={item}
                t={t}
                language={language}
                quantity={getQty(item.id)}
                onAdd={() => onAddToCart(item)}
                onUpdateQty={(d) => onUpdateQuantity(item.id, d)}
              />
            ))}
          </div>
        </div>

        {/* Row 2: Scrolls RIGHT */}
        <div className="marquee-container relative w-full overflow-hidden py-1">
          <div className="animate-marquee-right gap-4 px-2">
            {[...row2Items, ...row2Items].map((item, idx) => (
              <CircularMarqueeCard
                key={`r2-${item.id}-${idx}`}
                item={item}
                t={t}
                language={language}
                quantity={getQty(item.id)}
                onAdd={() => onAddToCart(item)}
                onUpdateQty={(d) => onUpdateQuantity(item.id, d)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
