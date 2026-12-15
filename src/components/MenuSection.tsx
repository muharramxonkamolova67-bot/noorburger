import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Minus, Plus, Search, X } from 'lucide-react';
import { CartItem, CategoryId, Language, MenuItem } from '../types';
import { TranslationSchema } from '../i18n/translations';
import { IMAGES } from '../data/menu';
import { formatPrice } from '../utils/format';
import { FoodImage } from './FoodImage';

interface MenuSectionProps {
  t: TranslationSchema;
  language: Language;
  items: MenuItem[];
  activeCategory: CategoryId;
  onSelectCategory: (cat: CategoryId) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  cart: CartItem[];
  onAddToCart: (item: MenuItem) => void;
  onUpdateQuantity: (itemId: string, delta: number) => void;
}

const CATEGORIES: CategoryId[] = [
  'all',
  'burgers',
  'pizzas',
  'lavash',
  'hotdogs',
  'snacks',
  'sets',
  'drinks',
];

const CATEGORY_CARDS: {
  id: CategoryId;
  image: string;
}[] = [
  { id: 'lavash', image: IMAGES.lavashCheese },
  { id: 'pizzas', image: IMAGES.pizzaPepperoni },
  { id: 'burgers', image: IMAGES.hero },
  { id: 'hotdogs', image: IMAGES.hotdogCheese },
  { id: 'snacks', image: IMAGES.snackNuggets },
  { id: 'sets', image: IMAGES.comboSet },
  { id: 'drinks', image: IMAGES.drinkCola },
  { id: 'all', image: IMAGES.comboMix },
];

export const MenuSection: React.FC<MenuSectionProps> = ({
  t,
  language,
  items,
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  cart,
  onAddToCart,
  onUpdateQuantity,
}) => {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredItems = items.filter((item) => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;
    const nameMatch =
      item.name[language].toLowerCase().includes(normalizedQuery) ||
      item.name.uz.toLowerCase().includes(normalizedQuery) ||
      item.name.ru.toLowerCase().includes(normalizedQuery) ||
      item.name.en.toLowerCase().includes(normalizedQuery);
    const descMatch = item.description[language].toLowerCase().includes(normalizedQuery);
    return nameMatch || descMatch;
  });

  const getCartQuantity = (id: string) => {
    const found = cart.find((c) => c.item.id === id);
    return found ? found.quantity : 0;
  };

  const countSuffix =
    language === 'uz'
      ? 'xil mahsulot'
      : language === 'ru'
        ? 'позиций'
        : 'items';

  const getCategoryCount = (catId: CategoryId) =>
    catId === 'all'
      ? items.length
      : items.filter((m) => m.category === catId).length;

  return (
    <section id="menu" className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* 8-Card Balanced Rectangular Category Showcase Grid (4x2 on desktop, tilt on hover) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-5 mb-12">
        {CATEGORY_CARDS.map((cat) => {
          const isSelected = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat.id)}
              className={`group text-left rounded-2xl overflow-hidden bg-white dark:bg-zinc-900 border transition-all duration-300 shadow-xs hover:shadow-lg hover:-rotate-2 cursor-pointer ${
                isSelected
                  ? 'border-red-500 ring-2 ring-red-500/20'
                  : 'border-stone-200/90 dark:border-zinc-800 hover:border-red-300 dark:hover:border-zinc-700'
              }`}
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-zinc-900">
                <FoodImage
                  src={cat.image}
                  alt={t.menu.categories[cat.id]}
                  className="group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-3.5 sm:p-4 flex items-end justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-stone-500 dark:text-zinc-400 font-mono tabular-nums">
                    {getCategoryCount(cat.id)} {countSuffix}
                  </p>
                  <h3 className="font-display text-sm sm:text-base font-extrabold uppercase tracking-tight text-stone-900 dark:text-white truncate mt-0.5">
                    {t.menu.categories[cat.id]}
                  </h3>
                </div>
                <ArrowRight className="w-4 h-4 text-stone-400 group-hover:text-red-600 dark:group-hover:text-amber-400 group-hover:translate-x-0.5 transition-all shrink-0" />
              </div>
            </button>
          );
        })}
      </div>

      {/* Section Header + Search */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-6">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-stone-900 dark:text-white tracking-tight">
            {t.menu.sectionTitle}
          </h2>
          <p className="text-sm sm:text-base text-stone-600 dark:text-zinc-400 mt-1">
            {t.menu.sectionSubtitle}
          </p>
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-80 shrink-0">
          <Search className="w-4 h-4 text-stone-400 dark:text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={t.menu.searchPlaceholder}
            aria-label={t.menu.searchPlaceholder}
            className="w-full pl-10 pr-10 py-2.5 rounded-full text-sm bg-white dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 text-stone-900 dark:text-zinc-100 placeholder:text-stone-400 dark:placeholder:text-zinc-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label={t.menu.clearSearch}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-stone-400 hover:text-stone-700 dark:hover:text-zinc-200 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 no-scrollbar">
        {CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => onSelectCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                isActive
                  ? 'bg-red-600 text-white shadow-md shadow-red-600/20'
                  : 'bg-white dark:bg-zinc-900 text-stone-700 dark:text-zinc-300 border border-stone-200/90 dark:border-zinc-800 hover:border-red-300 dark:hover:border-zinc-700'
              }`}
            >
              {t.menu.categories[cat]}
            </button>
          );
        })}
      </div>

      {/* Product Grid — Full Rectangular Photos with Hover Tilt */}
      {filteredItems.length === 0 ? (
        <div className="rounded-3xl bg-white dark:bg-zinc-900 border border-stone-200/80 dark:border-zinc-800 p-12 text-center">
          <p className="font-display text-xl font-bold text-stone-900 dark:text-white mb-2">
            {t.menu.emptyTitle}
          </p>
          <p className="text-sm text-stone-500 dark:text-zinc-400 mb-6">
            {t.menu.emptySubtitle}
          </p>
          <button
            type="button"
            onClick={() => {
              onSelectCategory('all');
              onSearchChange('');
            }}
            className="px-5 py-2.5 rounded-full bg-red-600 hover:bg-red-700 text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            {t.menu.resetFilters}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredItems.map((item) => {
            const qty = getCartQuantity(item.id);
            return (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="group rounded-2xl bg-white dark:bg-zinc-900 border border-stone-200/90 dark:border-zinc-800 overflow-hidden flex flex-col justify-between shadow-xs hover:shadow-xl hover:border-yellow-400/90 dark:hover:border-yellow-500/60 hover:-rotate-2 transition-all duration-300"
              >
                <div>
                  {/* Full-bleed rectangular image filling the card top completely */}
                  <div className="aspect-[4/3] w-full overflow-hidden bg-zinc-900">
                    <FoodImage
                      src={item.image}
                      alt={item.name[language]}
                      cropOrigin={item.imageOrigin}
                      cropScale={item.imageScale}
                      className="group-hover:scale-105 group-hover:rotate-1 transition-transform duration-300"
                    />
                  </div>

                  {/* Card Details */}
                  <div className="p-4 pb-2">
                    <span className="text-[11px] font-semibold text-red-600 dark:text-amber-400 block mb-1">
                      {t.menu.categories[item.category]}
                      {item.highlight ? ` · ${item.highlight[language]}` : ''}
                    </span>

                    <h3 className="font-display text-base sm:text-lg font-bold text-stone-900 dark:text-white leading-snug mb-1">
                      {item.name[language]}
                    </h3>

                    <p className="text-xs text-stone-500 dark:text-zinc-400 leading-relaxed line-clamp-2">
                      {item.description[language]}
                    </p>
                  </div>
                </div>

                {/* Price & Cart Controls */}
                <div className="p-4 pt-3 mt-1 border-t border-stone-100 dark:border-zinc-800/80 flex items-center justify-between gap-2">
                  <div>
                    <div className="font-display text-base font-extrabold text-stone-900 dark:text-white font-mono tabular-nums whitespace-nowrap">
                      {formatPrice(item.price, t.currency)}
                    </div>
                    {qty > 0 && (
                      <div className="text-[11px] font-semibold text-red-600 dark:text-amber-400 font-mono tabular-nums whitespace-nowrap">
                        {t.cart.itemTotal}: {formatPrice(item.price * qty, t.currency)}
                      </div>
                    )}
                  </div>

                  {qty === 0 ? (
                    <button
                      type="button"
                      onClick={() => onAddToCart(item)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-red-600 hover:bg-red-700 text-white text-xs font-bold shadow-xs transition-all active:scale-[0.97] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5 shrink-0" />
                      <span>{t.menu.addToCart}</span>
                    </button>
                  ) : (
                    <div className="inline-flex items-center gap-1 p-0.5 rounded-full bg-stone-100 dark:bg-zinc-800 border border-stone-200/80 dark:border-zinc-700">
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        aria-label="Decrease quantity"
                        className="w-7 h-7 rounded-full flex items-center justify-center bg-white dark:bg-zinc-900 text-stone-800 dark:text-white hover:text-red-600 dark:hover:bg-zinc-700 transition-colors cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="min-w-6 text-center text-xs font-bold font-mono tabular-nums text-stone-900 dark:text-white">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        aria-label="Increase quantity"
                        className="w-7 h-7 rounded-full flex items-center justify-center bg-red-600 text-white hover:bg-red-700 transition-colors cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      )}
    </section>
  );
};
