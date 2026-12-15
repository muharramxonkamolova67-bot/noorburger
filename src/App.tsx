import { useEffect, useState } from 'react';
import { CartItem, CategoryId, Language, MenuItem, OrderReceipt, Theme, UserProfile } from './types';
import { TRANSLATIONS } from './i18n/translations';
import { MENU_ITEMS } from './data/menu';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MarqueeBanners } from './components/MarqueeBanners';
import { MenuSection } from './components/MenuSection';
import { FloatingCartBar } from './components/FloatingCartBar';
import { DrawerStep, OrderDrawer } from './components/OrderDrawer';
import { Footer } from './components/Footer';

const STORAGE_KEYS = {
  user: 'noor_burger_user',
  lang: 'noor_burger_lang',
  theme: 'noor_burger_theme',
  cart: 'noor_burger_cart',
};

function readInitialLanguage(): Language {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.lang);
    if (saved === 'uz' || saved === 'ru' || saved === 'en') return saved;
  } catch {
    // ignore storage errors
  }
  return 'uz';
}

function readInitialTheme(): Theme {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.theme);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // ignore storage errors
  }
  return 'light';
}

function readInitialUser(): UserProfile | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.user);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as UserProfile;
    if (parsed?.fullName && parsed?.phone) return parsed;
  } catch {
    // ignore storage errors
  }
  return null;
}

function readInitialCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.cart);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as { id: string; quantity: number }[];
    if (!Array.isArray(parsed)) return [];
    const restored: CartItem[] = [];
    for (const entry of parsed) {
      const found = MENU_ITEMS.find((m) => m.id === entry.id);
      if (found && entry.quantity > 0) {
        restored.push({ item: found, quantity: entry.quantity });
      }
    }
    return restored;
  } catch {
    return [];
  }
}

export default function App() {
  const [user, setUser] = useState<UserProfile | null>(readInitialUser);
  const [language, setLanguage] = useState<Language>(readInitialLanguage);
  const [theme, setTheme] = useState<Theme>(readInitialTheme);
  const [cart, setCart] = useState<CartItem[]>(readInitialCart);

  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [drawerStep, setDrawerStep] = useState<DrawerStep>('cart');

  const t = TRANSLATIONS[language];

  // Sync dark mode class on <html> and persist
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(STORAGE_KEYS.theme, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  // Persist language
  useEffect(() => {
    document.documentElement.lang = language;
    try {
      localStorage.setItem(STORAGE_KEYS.lang, language);
    } catch {
      // ignore
    }
  }, [language]);

  // Persist cart
  useEffect(() => {
    try {
      const compact = cart.map((c) => ({ id: c.item.id, quantity: c.quantity }));
      localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(compact));
    } catch {
      // ignore
    }
  }, [cart]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleAddToCart = (item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((entry) => entry.item.id === item.id);
      if (existing) {
        return prev.map((entry) =>
          entry.item.id === item.id ? { ...entry, quantity: entry.quantity + 1 } : entry
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
  };

  const handleOrderFeatured = (item: MenuItem) => {
    handleAddToCart(item);
    setDrawerStep('checkout');
    setIsDrawerOpen(true);
  };

  const handleUpdateQuantity = (itemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.item.id === itemId ? { ...entry, quantity: entry.quantity + delta } : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const handleRemoveItem = (itemId: string) => {
    setCart((prev) => prev.filter((entry) => entry.item.id !== itemId));
  };

  const handleOrderConfirmed = (receipt: OrderReceipt) => {
    setCart([]);
    const profile: UserProfile = {
      fullName: receipt.customerName,
      phone: receipt.phone,
    };
    setUser(profile);
    try {
      localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(profile));
    } catch {
      // ignore
    }
  };

  const openCartDrawer = () => {
    setDrawerStep('cart');
    setIsDrawerOpen(true);
  };

  const openCheckoutDrawer = () => {
    setDrawerStep('checkout');
    setIsDrawerOpen(true);
  };

  const cartCount = cart.reduce((sum, entry) => sum + entry.quantity, 0);
  const cartTotal = cart.reduce((sum, entry) => sum + entry.item.price * entry.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-stone-50 dark:bg-zinc-950 text-stone-900 dark:text-zinc-100 transition-colors duration-200 pb-20 sm:pb-24">
      <Header
        t={t}
        language={language}
        onLanguageChange={setLanguage}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        cartCount={cartCount}
        onOpenCart={openCartDrawer}
        onSelectCategory={(cat) => setActiveCategory(cat)}
      />

      <main className="flex-1">
        <HeroSection
          t={t}
          language={language}
          onOrderFeatured={handleOrderFeatured}
        />

        <MarqueeBanners
          t={t}
          language={language}
          cart={cart}
          onAddToCart={handleAddToCart}
          onUpdateQuantity={handleUpdateQuantity}
        />

        <MenuSection
          t={t}
          language={language}
          items={MENU_ITEMS}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          cart={cart}
          onAddToCart={handleAddToCart}
          onUpdateQuantity={handleUpdateQuantity}
        />
      </main>

      <Footer t={t} />

      <FloatingCartBar
        t={t}
        cartCount={cartCount}
        cartTotal={cartTotal}
        onOpenCheckout={openCheckoutDrawer}
      />

      <OrderDrawer
        isOpen={isDrawerOpen}
        step={drawerStep}
        onStepChange={setDrawerStep}
        onClose={() => setIsDrawerOpen(false)}
        t={t}
        language={language}
        user={user}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onOrderConfirmed={handleOrderConfirmed}
      />
    </div>
  );
}
