import React, { useState } from 'react';
import { Check, Clock, Copy, ExternalLink, MapPin, Navigation, Phone } from 'lucide-react';
import { TranslationSchema } from '../i18n/translations';
import { NoorLogo } from './NoorLogo';

interface FooterProps {
  t: TranslationSchema;
}

const NOOR_COORDS = {
  lat: '41.029223',
  lng: '71.851494',
};

const YANDEX_WIDGET_URL =
  'https://yandex.uz/map-widget/v1/?ol=biz&oid=152820018679&ll=71.851494%2C41.029223&z=17';

const YANDEX_MAPS_URL =
  'https://yandex.uz/maps/org/noor_burger/152820018679/?ll=71.851494%2C41.029223&z=17';
const GOOGLE_MAPS_URL = `https://maps.google.com/?q=${NOOR_COORDS.lat},${NOOR_COORDS.lng}`;

export const Footer: React.FC<FooterProps> = ({ t }) => {
  const [copied, setCopied] = useState(false);
  const coordText = `${NOOR_COORDS.lat}, ${NOOR_COORDS.lng}`;

  const handleCopyCoords = async () => {
    try {
      await navigator.clipboard.writeText(coordText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard restrictions
    }
  };

  return (
    <footer
      id="contact"
      className="mt-10 border-t border-stone-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 transition-colors"
    >
      {/* Interactive Uychi Location & Map Showcase */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-10 border-b border-stone-200/80 dark:border-zinc-800">
        <div className="mb-6">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-stone-900 dark:text-white tracking-tight">
            {t.footer.mapTitle}
          </h2>
          <p className="text-sm text-stone-600 dark:text-zinc-400 mt-1">
            {t.footer.mapSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Location Details & Direct Route Links */}
          <div className="lg:col-span-5 rounded-3xl bg-stone-50 dark:bg-zinc-900 border border-stone-200/90 dark:border-zinc-800 p-6 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-2xl bg-red-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-stone-500 dark:text-zinc-400">
                    {t.footer.addressTitle}
                  </p>
                  <p className="font-display text-base sm:text-lg font-bold text-stone-900 dark:text-white mt-0.5">
                    {t.footer.addressValue}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3 pt-1">
                <div className="rounded-2xl bg-white dark:bg-zinc-950 border border-stone-200/80 dark:border-zinc-800 px-4 py-3">
                  <p className="text-[11px] font-semibold text-stone-500 dark:text-zinc-400">
                    {t.footer.landmarkLabel}
                  </p>
                  <p className="text-sm font-semibold text-stone-900 dark:text-zinc-100 mt-0.5">
                    {t.footer.landmarkValue}
                  </p>
                </div>

                <div className="rounded-2xl bg-white dark:bg-zinc-950 border border-stone-200/80 dark:border-zinc-800 px-4 py-3 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold text-stone-500 dark:text-zinc-400">
                      {t.footer.coordinatesLabel}
                    </p>
                    <p className="text-sm font-bold font-mono tabular-nums text-stone-900 dark:text-zinc-100 mt-0.5 truncate">
                      {coordText}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyCoords}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-stone-100 dark:bg-zinc-800 hover:bg-yellow-300 dark:hover:bg-amber-500/20 text-xs font-semibold text-stone-800 dark:text-zinc-200 transition-colors shrink-0 cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                        <span>{t.footer.copiedCoords}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{t.footer.copyCoords}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* External Map Navigation Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
              <a
                href={YANDEX_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-yellow-400 hover:bg-yellow-300 text-zinc-950 text-xs sm:text-sm font-extrabold shadow-xs transition-colors whitespace-nowrap"
              >
                <Navigation className="w-4 h-4 shrink-0" />
                <span>{t.footer.openYandex}</span>
              </a>

              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm font-bold shadow-xs transition-colors whitespace-nowrap"
              >
                <ExternalLink className="w-4 h-4 shrink-0" />
                <span>{t.footer.openGoogle}</span>
              </a>
            </div>
          </div>

          {/* Embedded Real Yandex Maps Widget for Noor Burger Uychi */}
          <div className="lg:col-span-7 relative rounded-3xl overflow-hidden border-2 border-yellow-400/90 dark:border-amber-500/60 shadow-md bg-stone-100 dark:bg-zinc-900 min-h-[360px] sm:min-h-[420px]">
            <iframe
              title="Noor Burger Uychi Yandex Maps"
              src={YANDEX_WIDGET_URL}
              allowFullScreen
              loading="lazy"
              className="w-full h-full min-h-[360px] sm:min-h-[420px] border-0"
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-stone-200/80 dark:border-zinc-800">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-3">
            <NoorLogo variant="header" />
            <p className="text-sm text-stone-600 dark:text-zinc-400 leading-relaxed max-w-sm">
              {t.footer.tagline}
            </p>
          </div>

          {/* Contact Phone & Hours */}
          <div className="md:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <p className="text-xs font-semibold text-stone-500 dark:text-zinc-400 mb-2">
                {t.footer.phoneTitle}
              </p>
              <a
                href="tel:+998953091515"
                className="inline-flex items-center gap-2 text-sm font-bold font-mono tabular-nums text-stone-900 dark:text-white hover:text-orange-600 dark:hover:text-amber-400 transition-colors"
              >
                <Phone className="w-4 h-4 text-orange-600 dark:text-amber-400" />
                <span>{t.footer.phoneValue}</span>
              </a>

              <p className="text-xs font-semibold text-stone-500 dark:text-zinc-400 mt-5 mb-1.5">
                {t.footer.addressTitle}
              </p>
              <p className="inline-flex items-start gap-2 text-sm text-stone-700 dark:text-zinc-300">
                <MapPin className="w-4 h-4 text-orange-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <span>{t.footer.addressValue}</span>
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold text-stone-500 dark:text-zinc-400 mb-2">
                {t.footer.hoursTitle}
              </p>
              <p className="inline-flex items-center gap-2 text-sm font-semibold text-stone-900 dark:text-white">
                <Clock className="w-4 h-4 text-orange-600 dark:text-amber-400 shrink-0" />
                <span>{t.footer.hoursValue}</span>
              </p>
            </div>
          </div>

          {/* Social Links */}
          <div className="md:col-span-3">
            <p className="text-xs font-semibold text-stone-500 dark:text-zinc-400 mb-3">
              {t.footer.socialTitle}
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-stone-100 dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 text-xs font-semibold text-stone-800 dark:text-zinc-200 hover:border-orange-400 dark:hover:border-amber-500 transition-colors"
              >
                <svg className="w-4 h-4 text-orange-600 dark:text-amber-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <span>Instagram</span>
              </a>

              <a
                href="https://t.me"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-stone-100 dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 text-xs font-semibold text-stone-800 dark:text-zinc-200 hover:border-orange-400 dark:hover:border-amber-500 transition-colors"
              >
                <svg className="w-4 h-4 text-orange-600 dark:text-amber-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m22 2-7 20-4-9-9-4Z" />
                  <path d="M22 2 11 13" />
                </svg>
                <span>Telegram</span>
              </a>

              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-stone-100 dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 text-xs font-semibold text-stone-800 dark:text-zinc-200 hover:border-orange-400 dark:hover:border-amber-500 transition-colors"
              >
                <svg className="w-4 h-4 text-orange-600 dark:text-amber-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
                <span>Facebook</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-stone-500 dark:text-zinc-500">
          <p>{t.footer.rights}</p>
          <p>Uychi tumani · Namangan · O‘zbekiston</p>
        </div>
      </div>
    </footer>
  );
};
