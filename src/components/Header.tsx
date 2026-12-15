import React from 'react';
import { Globe, Moon, ShoppingBag, Sun } from 'lucide-react';
import { CategoryId, Language, Theme } from '../types';
import { TranslationSchema } from '../i18n/translations';
import { NoorLogo } from './NoorLogo';

interface HeaderProps {
  t: TranslationSchema;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  theme: Theme;
  onToggleTheme: () => void;
  cartCount: number;
  onOpenCart: () => void;
  onSelectCategory: (category: CategoryId) => void;
}

const LANG_ORDER: Language[] = ['uz', 'ru', 'en'];

export const Header: React.FC<HeaderProps> = ({
  t,
  language,
  onLanguageChange,
  theme,
  onToggleTheme,
  cartCount,
  onOpenCart,
  onSelectCategory,
}) => {
  const cycleLanguage = () => {
    const nextIdx = (LANG_ORDER.indexOf(language) + 1) % LANG_ORDER.length;
    onLanguageChange(LANG_ORDER[nextIdx]);
  };

  const langLabel = (lang: Language) =>
    lang === 'uz' ? "UZ · O'zbekcha" : lang === 'ru' ? 'RU · Русский' : 'EN · English';

  const langShort = (lang: Language) =>
    lang === 'uz' ? 'UZ' : lang === 'ru' ? 'RU' : 'EN';

  const handleCategoryClick = (cat: CategoryId) => {
    onSelectCategory(cat);
    const menuEl = document.getElementById('menu');
    if (menuEl) {
      menuEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const navCategories: { id: Exclude<CategoryId, 'all'>; label: string }[] = [
    { id: 'pizzas', label: t.menu.categories.pizzas },
    { id: 'lavash', label: t.menu.categories.lavash },
    { id: 'hotdogs', label: t.menu.categories.hotdogs },
    { id: 'burgers', label: t.menu.categories.burgers },
    { id: 'snacks', label: t.menu.categories.snacks },
    { id: 'sets', label: t.menu.categories.sets },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 dark:bg-zinc-950/95 backdrop-blur-md border-b border-stone-200/80 dark:border-zinc-800/80 transition-colors">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-6">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#top"
          className="shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 rounded-xl"
        >
          <NoorLogo variant="header" />
        </a>

        {/* Zone 2: Category Navigation Links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-stone-700 dark:text-zinc-300">
          {navCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleCategoryClick(cat.id)}
              className="hover:text-red-600 dark:hover:text-amber-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {cat.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: Language pill, Theme toggle, and Savat (count) button */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Language Switcher Pill */}
          <button
            type="button"
            onClick={cycleLanguage}
            aria-label="Switch language"
            className="inline-flex items-center gap-1.5 h-9 px-3 rounded-full bg-stone-50 dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 text-xs font-semibold text-stone-800 dark:text-zinc-200 hover:border-red-300 dark:hover:border-zinc-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5 text-stone-500 dark:text-zinc-400 shrink-0" />
            <span className="hidden sm:inline">{langLabel(language)}</span>
            <span className="sm:hidden">{langShort(language)}</span>
          </button>

          {/* Dark / Light Mode Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle theme"
            className="w-9 h-9 rounded-full flex items-center justify-center bg-stone-50 dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 text-stone-700 dark:text-amber-400 hover:border-red-300 dark:hover:border-zinc-700 transition-colors shrink-0 cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Red Savat (count) Button */}
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={t.nav.cart}
            className="inline-flex items-center gap-2 px-4 h-9 rounded-full bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm font-bold shadow-sm shadow-red-600/25 transition-all active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" />
            <span className="font-mono tabular-nums">
              {t.nav.cart} ({cartCount})
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
