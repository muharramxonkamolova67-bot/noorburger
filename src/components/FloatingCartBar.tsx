import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ShoppingBag } from 'lucide-react';
import { TranslationSchema } from '../i18n/translations';
import { formatPrice } from '../utils/format';

interface FloatingCartBarProps {
  t: TranslationSchema;
  cartCount: number;
  cartTotal: number;
  onOpenCheckout: () => void;
}

export const FloatingCartBar: React.FC<FloatingCartBarProps> = ({
  t,
  cartCount,
  cartTotal,
  onOpenCheckout,
}) => {
  return (
    <AnimatePresence>
      {cartCount > 0 && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-5 inset-x-0 z-30 flex justify-center px-4 pointer-events-none"
        >
          <button
            type="button"
            onClick={onOpenCheckout}
            className="pointer-events-auto inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-yellow-400 hover:bg-yellow-300 text-zinc-950 font-bold text-sm sm:text-base shadow-xl shadow-black/20 border border-yellow-300 transition-transform active:scale-[0.98] cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" />
            <span className="font-mono tabular-nums">
              {t.cart.checkoutButton} ({cartCount}) · {formatPrice(cartTotal, t.currency)}
            </span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
