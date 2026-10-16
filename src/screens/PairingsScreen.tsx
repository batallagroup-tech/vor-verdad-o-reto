import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, User, Users, ShieldCheck, Check, ChevronRight, Info } from 'lucide-react';
import { Player } from '../types';
import AdMobBanner from '../components/AdMobBanner';

const hapticFeedback = (pattern: number | number[] = 10) => {
  if (typeof navigator !== 'undefined' && navigator.vibrate) {
    navigator.vibrate(pattern);
  }
};

interface PairingsScreenProps {
  players: Player[];
  allowedPairings: string[];
  setAllowedPairings: (pairings: string[]) => void;
  onBack: () => void;
  onNext: () => void;
  t: (key: string) => string;
  key?: string;
}

export function PairingsScreen({
  players,
  allowedPairings,
  setAllowedPairings,
  onBack,
  onNext,
  t,
}: PairingsScreenProps) {
  const maleCount = players.filter((p) => p.gender === 'male').length;
  const femaleCount = players.filter((p) => p.gender === 'female').length;
  const isAllMale = maleCount > 0 && femaleCount === 0;
  const isAllFemale = femaleCount > 0 && maleCount === 0;

  const togglePairing = (id: string) => {
    hapticFeedback(15);
    if (id === 'SOLO') {
      if (allowedPairings.includes('SOLO')) {
        setAllowedPairings([]);
      } else {
        setAllowedPairings(['SOLO']);
      }
      return;
    }

    const withoutSolo = allowedPairings.filter((item) => item !== 'SOLO');
    if (withoutSolo.includes(id)) {
      setAllowedPairings(withoutSolo.filter((item) => item !== id));
    } else {
      setAllowedPairings([...withoutSolo, id]);
    }
  };

  // Detect if current selection results in pure solo mode due to no opposite sex
  const noInteractionDueToSameSex =
    (isAllMale &&
      allowedPairings.includes('MF') &&
      !allowedPairings.includes('MM') &&
      !allowedPairings.includes('GROUP')) ||
    (isAllFemale &&
      allowedPairings.includes('MF') &&
      !allowedPairings.includes('FF') &&
      !allowedPairings.includes('GROUP'));

  const options = [
    { id: 'MF', label: t('pairing_mf'), sub: 'Solo sexo opuesto', icons: ['male', 'female'] },
    { id: 'MM', label: t('pairing_mm'), sub: 'Entre hombres', icons: ['male', 'male'] },
    { id: 'FF', label: t('pairing_ff'), sub: 'Entre mujeres', icons: ['female', 'female'] },
    { id: 'GROUP', label: t('pairing_group'), sub: 'Dinámicas grupales', icons: ['male', 'female'] },
  ];

  return (
    <motion.div
      key="pairings"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex-1 flex flex-col"
    >
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-2 rounded-full bg-white/5 border border-white/10"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-white" />
          </button>
          <h2 className="text-xl font-black text-white">{t('pairings_title')}</h2>
        </div>

        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold text-slate-300">
          <Users className="w-3 h-3 text-pink-400" />
          <span>{players.length} jug.</span>
          <span className="text-blue-400">({maleCount}♂</span>
          <span className="text-pink-400">{femaleCount}♀)</span>
        </div>
      </div>

      <p className="text-slate-400 text-xs font-medium mb-4">{t('pairings_desc')}</p>

      <div className="grid grid-cols-2 gap-3 mb-3">
        {options.map((p) => {
          const isSelected = allowedPairings.includes(p.id);
          return (
            <motion.button
              key={p.id}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => togglePairing(p.id)}
              className={`p-3.5 rounded-[1.75rem] border-2 transition-all flex flex-col items-center gap-2.5 relative ${
                isSelected
                  ? 'border-pink-500 bg-pink-500/15 shadow-[0_0_20px_rgba(236,72,153,0.15)]'
                  : 'border-white/10 bg-white/5'
              }`}
            >
              <div className="flex -space-x-2">
                {p.icons.map((gender, i) => (
                  <div
                    key={i}
                    className={`w-9 h-9 rounded-full border-2 border-black flex items-center justify-center ${
                      gender === 'male' ? 'bg-blue-500' : 'bg-pink-500'
                    }`}
                  >
                    <User className="w-5 h-5 text-white fill-current" />
                  </div>
                ))}
              </div>
              <div className="flex flex-col items-center">
                <span className="font-black text-[11px] uppercase tracking-tight text-center leading-tight text-white">
                  {p.label}
                </span>
                <span className="text-[9px] text-slate-400 font-medium mt-0.5">{p.sub}</span>
              </div>
              {isSelected && (
                <div className="absolute top-2.5 right-2.5 w-4 h-4 rounded-full bg-pink-500 flex items-center justify-center">
                  <Check className="w-2.5 h-2.5 text-white" />
                </div>
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Solo / Individual option */}
      <motion.button
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => togglePairing('SOLO')}
        className={`w-full p-3.5 rounded-2xl border-2 transition-all flex items-center justify-between relative mb-3 ${
          allowedPairings.includes('SOLO')
            ? 'border-emerald-500 bg-emerald-500/15 shadow-[0_0_20px_rgba(16,185,129,0.15)]'
            : 'border-white/10 bg-white/5'
        }`}
      >
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div className="flex flex-col text-left">
            <span className="font-black text-xs uppercase tracking-tight text-white">
              Solo Individual (Sin interacción física)
            </span>
            <span className="text-[10px] text-slate-400 font-medium">
              Puros retos y verdades individuales para cada jugador
            </span>
          </div>
        </div>
        {allowedPairings.includes('SOLO') && (
          <div className="w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center">
            <Check className="w-3 h-3 text-white" />
          </div>
        )}
      </motion.button>

      {/* Smart classification feedback banner */}
      {noInteractionDueToSameSex && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-2.5 mb-3"
        >
          <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <p className="text-[10px] text-amber-200/90 leading-relaxed font-medium">
            {isAllMale
              ? 'Todos los jugadores son hombres y elegiste Hombre + Mujer: no saldrán retos de interacción entre ustedes, únicamente verdades y retos individuales.'
              : 'Todas las jugadoras son mujeres y elegiste Hombre + Mujer: no saldrán retos de interacción entre ustedes, únicamente verdades y retos individuales.'}
          </p>
        </motion.div>
      )}

      <div className="mt-auto pt-4 pb-6">
        <button
          disabled={allowedPairings.length === 0}
          onClick={() => {
            hapticFeedback(30);
            onNext();
          }}
          className="w-full py-4 bg-white text-black rounded-full font-black text-lg shadow-2xl shadow-white/10 disabled:opacity-30 flex items-center justify-center gap-2 group text-center mb-6"
        >
          {t('next')} <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>
        <AdMobBanner />
      </div>
    </motion.div>
  );
}
