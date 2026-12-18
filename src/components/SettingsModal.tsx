import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RotateCcw, User, Sparkles, Share2, Loader2, Globe, Check, X } from 'lucide-react';
import { Capacitor, registerPlugin } from '@capacitor/core';
import { shareAppWithImage } from '../services/shareService';

const PlayReview = registerPlugin<{ requestReview: () => Promise<{ launched: boolean }> }>('PlayReview');
import { soundService } from '../services/soundService';
import { APP_VERSION } from '../version';
import { LanguageCode, SUPPORTED_LANGUAGES } from '../i18n';

const hapticFeedback = (pattern: number | number[] = 10) => {
  if (typeof navigator !== 'undefined' && navigator.vibrate) navigator.vibrate(pattern);
};

interface SettingsModalProps {
  language: LanguageCode;
  onChangeLanguage: (lang: LanguageCode) => void;
  onClose: () => void;
  onReset: () => void;
  onGoToSetup: () => void;
  onOpenCustomChallenges: () => void;
  t: (key: string) => string;
}

export function SettingsModal({
  language,
  onChangeLanguage,
  onClose,
  onReset,
  onGoToSetup,
  onOpenCustomChallenges,
  t
}: SettingsModalProps) {
  const [sharing, setSharing] = useState(false);
  const [soundActive, setSoundActive] = useState(() => soundService.isEnabled());
  const [showLangPicker, setShowLangPicker] = useState(false);

  const currentLangObj = SUPPORTED_LANGUAGES.find((l) => l.code === language) || SUPPORTED_LANGUAGES[0];

  const handleShareApp = async () => {
    hapticFeedback(20);
    setSharing(true);
    try {
      await shareAppWithImage(language);
    } finally {
      setSharing(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex items-center justify-center p-6"
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        className="w-full max-w-xs bg-white/5 border border-white/10 rounded-[3rem] p-7 space-y-4 relative overflow-hidden"
      >
        <div className="text-center">
          <h2 className="text-2xl font-black text-white">{t('settings')}</h2>
        </div>

        <div className="space-y-2.5">
          {/* Language Selector Button */}
          <button
            onClick={() => {
              hapticFeedback(15);
              soundService.playCardFlipSound();
              setShowLangPicker(true);
            }}
            className="w-full py-3 px-4 bg-purple-500/10 text-purple-300 border border-purple-500/25 rounded-2xl font-bold flex items-center justify-between text-xs hover:bg-purple-500/20 transition-all"
          >
            <span className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-purple-400" />
              <span>{t('language_label')}</span>
            </span>
            <span className="flex items-center gap-1.5 bg-black/40 px-2.5 py-1 rounded-xl border border-white/10 text-white font-black">
              <span>{currentLangObj.flag}</span>
              <span>{currentLangObj.name}</span>
            </span>
          </button>

          <button
            onClick={() => {
              hapticFeedback(20);
              onOpenCustomChallenges();
            }}
            className="w-full py-3 bg-pink-500/10 text-pink-400 border border-pink-500/20 rounded-2xl font-bold flex items-center justify-center gap-2 text-xs hover:bg-pink-500/20 transition-all"
          >
            <Sparkles className="w-4 h-4" /> {t('custom_challenges_btn')}
          </button>

          <button
            onClick={() => {
              hapticFeedback(15);
              const enabled = soundService.toggleSound();
              setSoundActive(enabled);
            }}
            className={`w-full py-3 rounded-2xl font-bold flex items-center justify-center gap-2 text-xs transition-all border ${
              soundActive
                ? 'bg-amber-500/10 text-amber-400 border-amber-500/20 hover:bg-amber-500/20'
                : 'bg-white/5 text-slate-400 border-white/10 hover:bg-white/10'
            }`}
          >
            {soundActive ? t('sound_on') : t('sound_off')}
          </button>

          <button
            disabled={sharing}
            onClick={handleShareApp}
            className="w-full py-3 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-2xl font-bold flex items-center justify-center gap-2 text-xs hover:bg-emerald-500/20 transition-all disabled:opacity-50"
          >
            {sharing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Share2 className="w-4 h-4" />} {t('share_app_btn')}
          </button>

          <button
            onClick={async () => {
              hapticFeedback(20);
              try {
                if (Capacitor.isNativePlatform()) {
                  const res = await PlayReview.requestReview();
                  if (res && res.launched) return;
                }
              } catch (_) {}
              const url = 'https://play.google.com/store/apps/details?id=com.batallagroup.vor';
              if (typeof window !== 'undefined') window.open(url, '_system') || (window.location.href = url);
            }}
            className="w-full py-3 bg-amber-500/10 text-amber-400 border border-amber-500/20 rounded-2xl font-bold flex items-center justify-center gap-2 text-xs hover:bg-amber-500/20 transition-all"
          >
            <Sparkles className="w-4 h-4 text-amber-400" /> {t('rate_us_btn')}
          </button>

          <button
            onClick={onGoToSetup}
            className="w-full py-3 bg-blue-500/10 text-blue-500 border border-blue-500/20 rounded-2xl font-bold flex items-center justify-center gap-2 text-xs"
          >
            <User className="w-4 h-4" /> {t('back_to_players')}
          </button>

          <button
            onClick={() => { hapticFeedback([30, 50, 30]); onReset(); }}
            className="w-full py-3 bg-red-500/10 text-red-500 border border-red-500/20 rounded-2xl font-bold flex items-center justify-center gap-2 text-xs"
          >
            <RotateCcw className="w-4 h-4" /> {t('reset')}
          </button>
        </div>

        <div className="pt-3 border-t border-white/5 text-center space-y-1">
          <p className="text-[8px] font-bold text-slate-600 uppercase tracking-widest">
            {t('version_label')}: {APP_VERSION}
          </p>
          <p className="text-[8px] font-bold text-slate-600 uppercase tracking-widest">
            {t('developer_label')}
          </p>
          <div>
            <a
              href="https://batallagroup-tech.github.io/batallagroup-website/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => {
                e.preventDefault();
                hapticFeedback(20);
                const url = 'https://batallagroup-tech.github.io/batallagroup-website/';
                if (typeof window !== 'undefined') {
                  window.open(url, '_system') || (window.location.href = url);
                }
              }}
              className="inline-flex items-center gap-1 text-[11px] font-black text-pink-500 hover:text-pink-400 uppercase tracking-wider transition-colors active:scale-95 cursor-pointer py-1 px-2 rounded-lg bg-pink-500/10 border border-pink-500/20"
            >
              Batalla Group ↗
            </a>
          </div>
        </div>

        <button
          onClick={() => { hapticFeedback(10); onClose(); }}
          className="w-full py-3.5 bg-white text-black rounded-full font-bold text-sm text-center"
        >
          {t('close')}
        </button>

        {/* Language Picker Overlay */}
        <AnimatePresence>
          {showLangPicker && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="absolute inset-0 z-50 bg-[#08080c] rounded-[3rem] p-6 flex flex-col"
            >
              <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-3">
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4 text-pink-500" />
                  <h3 className="text-sm font-black text-white">{t('language_label')}</h3>
                </div>
                <button
                  onClick={() => { hapticFeedback(10); setShowLangPicker(false); }}
                  className="p-1.5 rounded-full bg-white/10 text-slate-400 hover:text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto space-y-1.5 pr-1 custom-scrollbar">
                {SUPPORTED_LANGUAGES.map((lang) => {
                  const isSelected = lang.code === language;
                  return (
                    <button
                      key={lang.code}
                      type="button"
                      onClick={() => {
                        hapticFeedback(20);
                        soundService.playSuccessSound();
                        onChangeLanguage(lang.code);
                        setShowLangPicker(false);
                      }}
                      className={`w-full p-2.5 rounded-2xl border flex items-center justify-between transition-all ${
                        isSelected
                          ? 'bg-pink-500/20 border-pink-500 text-white font-black'
                          : 'bg-white/5 border-white/5 text-slate-300 hover:bg-white/10 font-bold'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 text-xs">
                        <span className="text-base">{lang.flag}</span>
                        <span>{lang.name}</span>
                      </span>
                      {isSelected && <Check className="w-4 h-4 text-pink-400" />}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
