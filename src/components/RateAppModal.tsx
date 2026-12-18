import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Star, Heart, X } from 'lucide-react';
import { Capacitor, registerPlugin } from '@capacitor/core';

const PlayReview = registerPlugin<{ requestReview: () => Promise<{ launched: boolean }> }>('PlayReview');

interface RateAppModalProps {
  onClose: () => void;
  onRate: () => void;
  onNeverShowAgain: () => void;
  t?: (key: string) => string;
}

export function RateAppModal({ onClose, onRate, onNeverShowAgain, t }: RateAppModalProps) {
  const [rating, setRating] = useState<number>(0);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.batallagroup.vor';

  const tr = (key: string, fallback: string) => (t ? t(key) : fallback);

  const hapticFeedback = (pattern: number | number[] = 15) => {
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(pattern);
    }
  };

  const [submitting, setSubmitting] = useState(false);

  const openPlayStore = () => {
    if (typeof window !== 'undefined') {
      window.open(PLAY_STORE_URL, '_system') || (window.location.href = PLAY_STORE_URL);
    }
  };

  const handleRate = async () => {
    if (submitting) return;
    setSubmitting(true);
    try {
      if (Capacitor.isNativePlatform()) {
        const res = await PlayReview.requestReview();
        if (res && res.launched) {
          onRate();
          return;
        }
      }
    } catch (_) {
      // Fallback to store listing below
    }
    onRate();
    openPlayStore();
  };

  const selectRating = (stars: number) => {
    setRating(stars);
    hapticFeedback([20, 30]);
    if (stars >= 4) {
      setTimeout(() => {
        void handleRate();
      }, 320);
    } else {
      onRate();
    }
  };

  const currentDisplayStars = hoverRating || rating;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[150] bg-black/90 backdrop-blur-xl flex items-center justify-center p-6"
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="w-full max-w-xs bg-gradient-to-b from-slate-900 to-slate-950 border border-amber-500/30 rounded-[3rem] p-7 text-center space-y-5 shadow-2xl shadow-amber-500/10 relative"
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-white/10 text-slate-400 hover:text-white transition-all"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex justify-center pt-2">
          <div className="w-16 h-16 rounded-full bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shadow-lg shadow-amber-500/20">
            <Heart className="w-8 h-8 fill-amber-400 animate-pulse" />
          </div>
        </div>

        <div className="space-y-2">
          <h2 className="text-xl font-black text-white">{tr('rate_title', '¿Te estás divirtiendo?')}</h2>
          <p className="text-xs text-slate-300 leading-relaxed">
            {rating > 0 
              ? tr('rate_thanks', '¡Muchas gracias! Redirigiendo a Play Store...') 
              : tr('rate_desc', 'Toca las estrellas para calificar en Play Store y ayudarnos a seguir creando retos gratis.')}
          </p>
        </div>

        {/* 5 Estrellas Interactivas y Animadas */}
        <div className="flex justify-center gap-2 py-2">
          {[1, 2, 3, 4, 5].map((star) => {
            const isFilled = star <= currentDisplayStars;
            return (
              <motion.button
                key={star}
                type="button"
                whileHover={{ scale: 1.25 }}
                whileTap={{ scale: 0.85 }}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                onClick={() => selectRating(star)}
                className="p-1 cursor-pointer focus:outline-none transition-transform"
                aria-label={`${star} stars`}
              >
                <Star 
                  className={`w-7 h-7 transition-all duration-200 ${
                    isFilled 
                      ? 'text-amber-400 fill-amber-400 drop-shadow-[0_0_10px_rgba(251,191,36,0.8)] scale-110' 
                      : 'text-slate-600 fill-transparent hover:text-slate-400'
                  }`} 
                />
              </motion.button>
            );
          })}
        </div>

        <div className="space-y-2.5 pt-2">
          <button
            onClick={handleRate}
            className="w-full py-4 bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 rounded-2xl font-black text-sm shadow-lg shadow-amber-500/30 hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            <Star className="w-4 h-4 fill-slate-950" /> {tr('rate_btn', 'Califícanos en Play Store')}
          </button>

          <button
            onClick={onClose}
            className="w-full py-2.5 bg-white/5 text-slate-300 rounded-xl font-bold text-xs hover:bg-white/10 transition-all"
          >
            {tr('rate_later', 'Más tarde')}
          </button>

          <button
            onClick={onNeverShowAgain}
            className="w-full text-[10px] text-slate-500 hover:text-slate-400 transition-all underline pt-1"
          >
            {tr('rate_never', 'No mostrar de nuevo')}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
