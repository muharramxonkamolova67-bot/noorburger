import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Banknote,
  CheckCircle2,
  CreditCard,
  Loader2,
  MapPin,
  Minus,
  Phone,
  Plus,
  Send,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  User,
  X,
} from 'lucide-react';
import { CartItem, Language, OrderReceipt, PaymentMethod, UserProfile } from '../types';
import { TranslationSchema } from '../i18n/translations';
import {
  formatCardExpiry,
  formatCardNumber,
  formatPrice,
  formatUzPhone,
  isValidCardExpiry,
  isValidUzPhone,
} from '../utils/format';
import { FoodImage } from './FoodImage';

export type DrawerStep = 'cart' | 'checkout' | 'confirmation';

interface OrderDrawerProps {
  isOpen: boolean;
  step: DrawerStep;
  onStepChange: (step: DrawerStep) => void;
  onClose: () => void;
  t: TranslationSchema;
  language: Language;
  user: UserProfile | null;
  cart: CartItem[];
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  onOrderConfirmed: (receipt: OrderReceipt) => void;
}

export const OrderDrawer: React.FC<OrderDrawerProps> = ({
  isOpen,
  step,
  onStepChange,
  onClose,
  t,
  language,
  user,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onOrderConfirmed,
}) => {
  const [name, setName] = useState(user?.fullName ?? '');
  const [phone, setPhone] = useState(user?.phone ?? '+998 ');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cash');

  // Demo card inputs — transient in-memory state only, never stored
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [telegramDelivered, setTelegramDelivered] = useState(false);
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);

  useEffect(() => {
    if (isOpen && step === 'checkout') {
      if (user?.fullName && !name) setName(user.fullName);
      if (user?.phone && phone.trim() === '+998') setPhone(user.phone);
      setErrors({});
      setSubmitError('');
    }
  }, [isOpen, step, user]);

  const totalCount = cart.reduce((sum, entry) => sum + entry.quantity, 0);
  const totalSum = cart.reduce((sum, entry) => sum + entry.item.price * entry.quantity, 0);

  const handleCloseDrawer = () => {
    if (isSubmitting) return;
    if (step === 'confirmation') {
      setReceipt(null);
      setTelegramDelivered(false);
      onStepChange('cart');
    }
    setCardNumber('');
    setCardExpiry('');
    setCardCvv('');
    setErrors({});
    setSubmitError('');
    onClose();
  };

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const nextErrors: Record<string, string> = {};

    if (name.trim().length < 2) {
      nextErrors.name = t.checkout.errors.name;
    }
    if (!isValidUzPhone(phone)) {
      nextErrors.phone = t.checkout.errors.phone;
    }
    if (address.trim().length < 5) {
      nextErrors.address = t.checkout.errors.address;
    }

    if (paymentMethod === 'card') {
      const rawCardDigits = cardNumber.replace(/\D/g, '');
      if (rawCardDigits.length !== 16) {
        nextErrors.cardNumber = t.checkout.errors.cardNumber;
      }
      if (!isValidCardExpiry(cardExpiry)) {
        nextErrors.cardExpiry = t.checkout.errors.cardExpiry;
      }
      if (!/^\d{3}$/.test(cardCvv)) {
        nextErrors.cardCvv = t.checkout.errors.cardCvv;
      }
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const orderNum = `#NB-${Math.floor(1000 + Math.random() * 9000)}`;
    setIsSubmitting(true);
    setSubmitError('');

    let telegramSent = false;
    try {
      const response = await fetch('/api/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderNumber: orderNum,
          customerName: name.trim(),
          phone: phone.trim(),
          address: address.trim(),
          paymentMethod,
          language,
          items: cart.map(({ item, quantity }) => ({
            id: item.id,
            quantity,
          })),
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        telegramSent?: boolean;
        error?: string;
      } | null;

      if (!response.ok || data?.ok === false) {
        setSubmitError(data?.error || t.checkout.submitError);
        setIsSubmitting(false);
        return;
      }
      telegramSent = Boolean(data?.telegramSent);
    } catch {
      setSubmitError(t.checkout.submitError);
      setIsSubmitting(false);
      return;
    }

    const newReceipt: OrderReceipt = {
      orderNumber: orderNum,
      customerName: name.trim(),
      phone: phone.trim(),
      address: address.trim(),
      paymentMethod,
      items: [...cart],
      total: totalSum,
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    // Clear sensitive demo card fields immediately
    setCardNumber('');
    setCardExpiry('');
    setCardCvv('');
    setErrors({});
    setSubmitError('');
    setIsSubmitting(false);
    setTelegramDelivered(telegramSent);
    setReceipt(newReceipt);
    onStepChange('confirmation');
    onOrderConfirmed(newReceipt);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={
            step === 'confirmation'
              ? t.confirmation.title
              : step === 'checkout'
                ? t.checkout.title
                : t.cart.title
          }
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleCloseDrawer}
            className="fixed inset-0 bg-black/55 backdrop-blur-xs"
          />

          {/* Slide-over Side Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            className="relative z-10 w-full max-w-md sm:max-w-lg h-full bg-white dark:bg-zinc-900 border-l border-stone-200 dark:border-zinc-800 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="px-6 py-4 border-b border-stone-200/80 dark:border-zinc-800 flex items-center justify-between gap-4 shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                {step === 'checkout' && (
                  <button
                    type="button"
                    onClick={() => onStepChange('cart')}
                    aria-label={t.checkout.backToCart}
                    className="w-9 h-9 rounded-xl flex items-center justify-center bg-stone-100 dark:bg-zinc-800 text-stone-700 dark:text-zinc-200 hover:bg-stone-200 dark:hover:bg-zinc-700 transition-colors shrink-0 cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                )}
                <div className="min-w-0">
                  <h2 className="font-display text-lg sm:text-xl font-bold text-stone-900 dark:text-white truncate">
                    {step === 'confirmation'
                      ? t.confirmation.title
                      : step === 'checkout'
                        ? t.checkout.title
                        : t.cart.title}
                  </h2>
                  {step === 'cart' && totalCount > 0 && (
                    <p className="text-xs text-stone-500 dark:text-zinc-400 font-mono tabular-nums mt-0.5">
                      {totalCount} {t.cart.itemsCountLabel} · {formatPrice(totalSum, t.currency)}
                    </p>
                  )}
                  {step === 'checkout' && (
                    <p className="text-xs text-stone-500 dark:text-zinc-400 truncate mt-0.5">
                      {t.checkout.subtitle}
                    </p>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={handleCloseDrawer}
                aria-label="Close"
                className="w-9 h-9 rounded-xl flex items-center justify-center bg-stone-100 dark:bg-zinc-800 text-stone-600 dark:text-zinc-300 hover:bg-stone-200 dark:hover:bg-zinc-700 transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            {step === 'confirmation' && receipt ? (
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                <div className="text-center pt-2">
                  <div className="w-16 h-16 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto mb-4 border border-emerald-200 dark:border-emerald-800">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <h3 className="font-display text-2xl font-extrabold text-stone-900 dark:text-white mb-2">
                    {t.confirmation.title}
                  </h3>
                  <p className="text-sm text-stone-600 dark:text-zinc-400">
                    {t.confirmation.subtitle}
                  </p>
                  {telegramDelivered && (
                    <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                      <Send className="w-3.5 h-3.5" />
                      <span>{t.confirmation.telegramSentNote}</span>
                    </p>
                  )}
                </div>

                <div className="rounded-2xl bg-stone-50 dark:bg-zinc-950/70 border border-stone-200/80 dark:border-zinc-800 p-5 space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-stone-200/80 dark:border-zinc-800">
                    <span className="text-xs font-medium text-stone-500 dark:text-zinc-400">
                      {t.confirmation.orderNumberLabel}
                    </span>
                    <span className="font-mono text-base font-bold text-orange-600 dark:text-amber-400 tabular-nums">
                      {receipt.orderNumber}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                    <div>
                      <span className="block text-xs text-stone-500 dark:text-zinc-400">
                        {t.confirmation.customerLabel}
                      </span>
                      <span className="font-semibold text-stone-900 dark:text-white">
                        {receipt.customerName}
                      </span>
                    </div>
                    <div>
                      <span className="block text-xs text-stone-500 dark:text-zinc-400">
                        {t.confirmation.phoneLabel}
                      </span>
                      <span className="font-mono font-semibold text-stone-900 dark:text-white tabular-nums">
                        {receipt.phone}
                      </span>
                    </div>
                    <div>
                      <span className="block text-xs text-stone-500 dark:text-zinc-400">
                        {t.confirmation.addressLabel}
                      </span>
                      <span className="font-medium text-stone-900 dark:text-white">
                        {receipt.address}
                      </span>
                    </div>
                    <div>
                      <span className="block text-xs text-stone-500 dark:text-zinc-400">
                        {t.confirmation.paymentLabel}
                      </span>
                      <span className="font-medium text-stone-900 dark:text-white">
                        {receipt.paymentMethod === 'cash'
                          ? t.confirmation.cashMethod
                          : t.confirmation.cardMethod}
                      </span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-stone-200/80 dark:border-zinc-800">
                    <p className="text-xs font-semibold text-stone-500 dark:text-zinc-400 mb-2">
                      {t.confirmation.itemsLabel}
                    </p>
                    <ul className="space-y-2">
                      {receipt.items.map(({ item, quantity }) => (
                        <li
                          key={item.id}
                          className="flex items-center justify-between text-sm gap-3"
                        >
                          <span className="text-stone-800 dark:text-zinc-200">
                            {item.name[language]}{' '}
                            <span className="font-mono text-stone-500 dark:text-zinc-400">
                              × {quantity}
                            </span>
                          </span>
                          <span className="font-mono font-semibold tabular-nums text-stone-900 dark:text-white shrink-0">
                            {formatPrice(item.price * quantity, t.currency)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-3 border-t border-stone-200/80 dark:border-zinc-800 flex items-center justify-between">
                    <span className="font-semibold text-stone-700 dark:text-zinc-300">
                      {t.confirmation.totalLabel}
                    </span>
                    <span className="font-display text-xl font-extrabold font-mono tabular-nums text-stone-900 dark:text-white">
                      {formatPrice(receipt.total, t.currency)}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCloseDrawer}
                  className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-red-600 via-orange-600 to-amber-500 hover:from-red-700 hover:via-orange-600 hover:to-amber-600 text-white font-semibold text-sm sm:text-base shadow-lg shadow-orange-600/25 transition-all cursor-pointer"
                >
                  {t.confirmation.newOrderButton}
                </button>
              </div>
            ) : step === 'checkout' ? (
              <form
                onSubmit={handleSubmitOrder}
                noValidate
                className="flex-1 flex flex-col min-h-0"
              >
                <div className="flex-1 overflow-y-auto p-6 space-y-5">
                  {/* Customer Name */}
                  <div>
                    <label
                      htmlFor="checkout-name"
                      className="block text-xs font-semibold text-stone-700 dark:text-zinc-300 mb-1.5"
                    >
                      {t.checkout.nameLabel}
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="checkout-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((p) => ({ ...p, name: '' }));
                        }}
                        placeholder={t.auth.fullNamePlaceholder}
                        className={`w-full pl-10 pr-3.5 py-3 rounded-xl text-sm bg-stone-50 dark:bg-zinc-950 border focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 ${
                          errors.name
                            ? 'border-red-500'
                            : 'border-stone-200 dark:border-zinc-800'
                        }`}
                      />
                    </div>
                    {errors.name && (
                      <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.name}</p>
                    )}
                  </div>

                  {/* Customer Phone (+998) */}
                  <div>
                    <label
                      htmlFor="checkout-phone"
                      className="block text-xs font-semibold text-stone-700 dark:text-zinc-300 mb-1.5"
                    >
                      {t.checkout.phoneLabel}
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="checkout-phone"
                        type="tel"
                        inputMode="numeric"
                        value={phone}
                        onChange={(e) => {
                          setPhone(formatUzPhone(e.target.value));
                          if (errors.phone) setErrors((p) => ({ ...p, phone: '' }));
                        }}
                        placeholder={t.auth.phonePlaceholder}
                        className={`w-full pl-10 pr-3.5 py-3 rounded-xl text-sm font-mono tabular-nums bg-stone-50 dark:bg-zinc-950 border focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 ${
                          errors.phone
                            ? 'border-red-500'
                            : 'border-stone-200 dark:border-zinc-800'
                        }`}
                      />
                    </div>
                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.phone}</p>
                    )}
                  </div>

                  {/* Delivery Address */}
                  <div>
                    <label
                      htmlFor="checkout-address"
                      className="block text-xs font-semibold text-stone-700 dark:text-zinc-300 mb-1.5"
                    >
                      {t.checkout.addressLabel}
                    </label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="checkout-address"
                        type="text"
                        value={address}
                        onChange={(e) => {
                          setAddress(e.target.value);
                          if (errors.address) setErrors((p) => ({ ...p, address: '' }));
                        }}
                        placeholder={t.checkout.addressPlaceholder}
                        className={`w-full pl-10 pr-3.5 py-3 rounded-xl text-sm bg-stone-50 dark:bg-zinc-950 border focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 ${
                          errors.address
                            ? 'border-red-500'
                            : 'border-stone-200 dark:border-zinc-800'
                        }`}
                      />
                    </div>
                    {errors.address && (
                      <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.address}</p>
                    )}
                  </div>

                  {/* Payment Method */}
                  <div>
                    <p className="text-xs font-semibold text-stone-700 dark:text-zinc-300 mb-2">
                      {t.checkout.paymentTitle}
                    </p>
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('cash')}
                        className={`p-3 rounded-2xl border text-left flex items-start gap-2.5 transition-all cursor-pointer ${
                          paymentMethod === 'cash'
                            ? 'border-orange-500 bg-orange-50/70 dark:bg-orange-950/20'
                            : 'border-stone-200 dark:border-zinc-800 bg-stone-50/50 dark:bg-zinc-950/50'
                        }`}
                      >
                        <Banknote
                          className={`w-4 h-4 mt-0.5 shrink-0 ${
                            paymentMethod === 'cash'
                              ? 'text-orange-600 dark:text-amber-400'
                              : 'text-stone-400'
                          }`}
                        />
                        <div className="min-w-0">
                          <span className="block text-xs font-bold text-stone-900 dark:text-white">
                            {t.checkout.cashOption}
                          </span>
                          <span className="block text-[11px] text-stone-500 dark:text-zinc-400 mt-0.5 leading-snug">
                            {t.checkout.cashDesc}
                          </span>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => setPaymentMethod('card')}
                        className={`p-3 rounded-2xl border text-left flex items-start gap-2.5 transition-all cursor-pointer ${
                          paymentMethod === 'card'
                            ? 'border-orange-500 bg-orange-50/70 dark:bg-orange-950/20'
                            : 'border-stone-200 dark:border-zinc-800 bg-stone-50/50 dark:bg-zinc-950/50'
                        }`}
                      >
                        <CreditCard
                          className={`w-4 h-4 mt-0.5 shrink-0 ${
                            paymentMethod === 'card'
                              ? 'text-orange-600 dark:text-amber-400'
                              : 'text-stone-400'
                          }`}
                        />
                        <div className="min-w-0">
                          <span className="block text-xs font-bold text-stone-900 dark:text-white">
                            {t.checkout.cardOption}
                          </span>
                          <span className="block text-[11px] text-stone-500 dark:text-zinc-400 mt-0.5 leading-snug">
                            {t.checkout.cardDesc}
                          </span>
                        </div>
                      </button>
                    </div>

                    {paymentMethod === 'card' && (
                      <div className="mt-3 p-4 rounded-2xl bg-stone-50 dark:bg-zinc-950/80 border border-stone-200/80 dark:border-zinc-800 space-y-3">
                        <div>
                          <label
                            htmlFor="card-number"
                            className="block text-xs font-semibold text-stone-700 dark:text-zinc-300 mb-1"
                          >
                            {t.checkout.cardNumberLabel}
                          </label>
                          <input
                            id="card-number"
                            type="text"
                            inputMode="numeric"
                            maxLength={19}
                            value={cardNumber}
                            onChange={(e) => {
                              setCardNumber(formatCardNumber(e.target.value));
                              if (errors.cardNumber) setErrors((p) => ({ ...p, cardNumber: '' }));
                            }}
                            placeholder="8600 0000 0000 0000"
                            className={`w-full px-3.5 py-2.5 rounded-xl text-sm font-mono tabular-nums bg-white dark:bg-zinc-900 border focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 ${
                              errors.cardNumber
                                ? 'border-red-500'
                                : 'border-stone-200 dark:border-zinc-800'
                            }`}
                          />
                          {errors.cardNumber && (
                            <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                              {errors.cardNumber}
                            </p>
                          )}
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label
                              htmlFor="card-expiry"
                              className="block text-xs font-semibold text-stone-700 dark:text-zinc-300 mb-1"
                            >
                              {t.checkout.cardExpiryLabel}
                            </label>
                            <input
                              id="card-expiry"
                              type="text"
                              inputMode="numeric"
                              maxLength={5}
                              value={cardExpiry}
                              onChange={(e) => {
                                setCardExpiry(formatCardExpiry(e.target.value));
                                if (errors.cardExpiry) setErrors((p) => ({ ...p, cardExpiry: '' }));
                              }}
                              placeholder="MM/YY"
                              className={`w-full px-3.5 py-2.5 rounded-xl text-sm font-mono tabular-nums bg-white dark:bg-zinc-900 border focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 ${
                                errors.cardExpiry
                                  ? 'border-red-500'
                                  : 'border-stone-200 dark:border-zinc-800'
                              }`}
                            />
                            {errors.cardExpiry && (
                              <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                                {errors.cardExpiry}
                              </p>
                            )}
                          </div>

                          <div>
                            <label
                              htmlFor="card-cvv"
                              className="block text-xs font-semibold text-stone-700 dark:text-zinc-300 mb-1"
                            >
                              {t.checkout.cardCvvLabel}
                            </label>
                            <input
                              id="card-cvv"
                              type="password"
                              inputMode="numeric"
                              maxLength={3}
                              value={cardCvv}
                              onChange={(e) => {
                                setCardCvv(e.target.value.replace(/\D/g, '').slice(0, 3));
                                if (errors.cardCvv) setErrors((p) => ({ ...p, cardCvv: '' }));
                              }}
                              placeholder="123"
                              className={`w-full px-3.5 py-2.5 rounded-xl text-sm font-mono tabular-nums bg-white dark:bg-zinc-900 border focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 ${
                                errors.cardCvv
                                  ? 'border-red-500'
                                  : 'border-stone-200 dark:border-zinc-800'
                              }`}
                            />
                            {errors.cardCvv && (
                              <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                                {errors.cardCvv}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="flex items-start gap-2 text-xs text-stone-600 dark:text-zinc-400 pt-1">
                          <ShieldCheck className="w-4 h-4 text-orange-600 dark:text-amber-400 shrink-0 mt-0.5" />
                          <span>{t.checkout.demoNote}</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Order Summary List */}
                  <div className="rounded-2xl bg-stone-50 dark:bg-zinc-950/60 border border-stone-200/80 dark:border-zinc-800 p-4">
                    <p className="text-xs font-semibold text-stone-500 dark:text-zinc-400 mb-2">
                      {t.checkout.orderSummaryTitle}
                    </p>
                    <ul className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
                      {cart.map(({ item, quantity }) => (
                        <li key={item.id} className="flex items-center justify-between text-xs sm:text-sm gap-3">
                          <span className="text-stone-800 dark:text-zinc-200 truncate">
                            {item.name[language]}{' '}
                            <span className="font-mono text-stone-500 dark:text-zinc-400">
                              × {quantity}
                            </span>
                          </span>
                          <span className="font-mono font-semibold tabular-nums text-stone-900 dark:text-white shrink-0">
                            {formatPrice(item.price * quantity, t.currency)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Sticky Checkout Submit Footer */}
                <div className="p-6 border-t border-stone-200/80 dark:border-zinc-800 bg-stone-50/80 dark:bg-zinc-950/60 space-y-3 shrink-0">
                  {submitError && (
                    <div
                      role="alert"
                      className="rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 px-3.5 py-2.5 text-xs font-medium text-red-700 dark:text-red-300"
                    >
                      {submitError}
                    </div>
                  )}

                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-stone-700 dark:text-zinc-300">
                      {t.checkout.totalPayable}
                    </span>
                    <span className="font-display text-xl font-extrabold font-mono tabular-nums text-stone-900 dark:text-white">
                      {formatPrice(totalSum, t.currency)}
                    </span>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-red-600 via-orange-600 to-amber-500 hover:from-red-700 hover:via-orange-600 hover:to-amber-600 disabled:opacity-70 text-white font-semibold text-sm sm:text-base shadow-lg shadow-orange-600/25 flex items-center justify-center gap-2 transition-all active:scale-[0.99] cursor-pointer disabled:cursor-not-allowed"
                  >
                    {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
                    <span>
                      {isSubmitting ? t.checkout.submittingOrder : t.checkout.confirmOrder}
                    </span>
                  </button>
                </div>
              </form>
            ) : (
              /* CART VIEW */
              <>
                <div className="flex-1 overflow-y-auto p-6">
                  {cart.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center py-12">
                      <div className="w-16 h-16 rounded-3xl bg-orange-50 dark:bg-zinc-800 text-orange-600 dark:text-amber-400 flex items-center justify-center mb-4">
                        <ShoppingBag className="w-8 h-8" />
                      </div>
                      <h3 className="font-display text-lg font-bold text-stone-900 dark:text-white mb-1.5">
                        {t.cart.emptyTitle}
                      </h3>
                      <p className="text-sm text-stone-500 dark:text-zinc-400 max-w-xs mb-6">
                        {t.cart.emptySubtitle}
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          handleCloseDrawer();
                          document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-red-600 to-orange-600 text-white text-sm font-semibold shadow-sm cursor-pointer"
                      >
                        {t.cart.browseMenu}
                      </button>
                    </div>
                  ) : (
                    <ul className="space-y-4">
                      {cart.map(({ item, quantity }) => (
                        <li
                          key={item.id}
                          className="rounded-2xl p-3.5 bg-stone-50 dark:bg-zinc-950/70 border border-stone-200/70 dark:border-zinc-800 flex gap-3.5"
                        >
                          <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0 bg-stone-200 dark:bg-zinc-800">
                            <FoodImage
                              src={item.image}
                              alt={item.name[language]}
                              cropOrigin={item.imageOrigin}
                              cropScale={item.imageScale}
                            />
                          </div>

                          <div className="flex-1 min-w-0 flex flex-col justify-between">
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0">
                                <h3 className="font-display text-sm font-bold text-stone-900 dark:text-white truncate">
                                  {item.name[language]}
                                </h3>
                                <p className="text-xs text-stone-500 dark:text-zinc-400 font-mono tabular-nums mt-0.5">
                                  {formatPrice(item.price, t.currency)}
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={() => onRemoveItem(item.id)}
                                title={t.cart.removeItem}
                                aria-label={`${t.cart.removeItem} ${item.name[language]}`}
                                className="p-1.5 rounded-lg text-stone-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors shrink-0 cursor-pointer"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>

                            <div className="flex items-center justify-between gap-2 mt-3">
                              <div className="inline-flex items-center gap-1 p-0.5 rounded-xl bg-white dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800">
                                <button
                                  type="button"
                                  onClick={() => onUpdateQuantity(item.id, -1)}
                                  aria-label="Decrease quantity"
                                  className="w-7 h-7 rounded-lg flex items-center justify-center text-stone-700 dark:text-zinc-200 hover:bg-stone-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                                >
                                  <Minus className="w-3.5 h-3.5" />
                                </button>
                                <span className="min-w-6 text-center text-xs font-bold font-mono tabular-nums text-stone-900 dark:text-white">
                                  {quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => onUpdateQuantity(item.id, 1)}
                                  aria-label="Increase quantity"
                                  className="w-7 h-7 rounded-lg flex items-center justify-center text-stone-700 dark:text-zinc-200 hover:bg-stone-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                                >
                                  <Plus className="w-3.5 h-3.5" />
                                </button>
                              </div>

                              <span className="text-sm font-bold font-mono tabular-nums text-stone-900 dark:text-white">
                                {formatPrice(item.price * quantity, t.currency)}
                              </span>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {cart.length > 0 && (
                  <div className="p-6 border-t border-stone-200/80 dark:border-zinc-800 bg-stone-50/80 dark:bg-zinc-950/60 space-y-4 shrink-0">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-stone-600 dark:text-zinc-400">
                        {t.cart.totalLabel}
                      </span>
                      <span className="font-display text-xl font-extrabold font-mono tabular-nums text-stone-900 dark:text-white">
                        {formatPrice(totalSum, t.currency)}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onStepChange('checkout')}
                      className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-red-600 via-orange-600 to-amber-500 hover:from-red-700 hover:via-orange-600 hover:to-amber-600 text-white font-semibold text-sm sm:text-base shadow-lg shadow-orange-600/25 flex items-center justify-center gap-2 transition-all active:scale-[0.99] cursor-pointer"
                    >
                      <span>{t.cart.checkoutButton}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
