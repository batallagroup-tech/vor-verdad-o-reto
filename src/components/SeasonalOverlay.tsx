import React, { useMemo } from 'react';
import { motion } from 'motion/react';
import { SeasonalPack } from '../services/seasonalService';

interface SeasonalOverlayProps {
  pack: SeasonalPack | null;
}

export function SeasonalOverlay({ pack }: SeasonalOverlayProps) {
  const floatingItems = useMemo(() => {
    if (!pack) return [];
    const count = 8;
    return Array.from({ length: count }).map((_, idx) => {
      const emoji = pack.particles[idx % pack.particles.length];
      // Place particles mostly near the left (2%-14%) and right (86%-96%) edges so they never obscure text
      const isLeft = idx % 2 === 0;
      const leftPct = isLeft ? 3 + ((idx * 3) % 10) : 86 + ((idx * 3) % 10);
      const topPct = 10 + ((idx * 11) % 75);
      const duration = 6 + (idx % 4) * 1.8;
      const delay = (idx * 0.7) % 4;
      const size = idx % 3 === 0 ? 'text-lg' : 'text-sm';
      return { id: idx, emoji, leftPct, topPct, duration, delay, size };
    });
  }, [pack]);

  if (!pack) return null;

  return (
    <div
      className="fixed inset-0 pointer-events-none select-none overflow-hidden z-20"
      aria-hidden="true"
    >
      {/* Ambient top & bottom corner glows */}
      <div
        className="absolute -top-24 -left-24 w-72 h-72 rounded-full blur-3xl opacity-20 transition-all duration-1000"
        style={{ background: `radial-gradient(circle, ${pack.accentHex}, transparent 70%)` }}
      />
      <div
        className="absolute -top-24 -right-24 w-72 h-72 rounded-full blur-3xl opacity-15 transition-all duration-1000"
        style={{ background: `radial-gradient(circle, ${pack.secondaryHex}, transparent 70%)` }}
      />
      <div
        className="absolute -bottom-28 left-1/2 -translate-x-1/2 w-80 h-56 rounded-full blur-3xl opacity-10"
        style={{ background: `radial-gradient(circle, ${pack.accentHex}, transparent 70%)` }}
      />

      {/* HALLOWEEN: Corner Spiderwebs & Dangling Spider */}
      {pack.id === 'halloween' && (
        <>
          {/* Top-Left Cobweb SVG */}
          <svg
            className="absolute top-0 left-0 w-28 h-28 text-orange-400/25"
            viewBox="0 0 100 100"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
          >
            <line x1="0" y1="0" x2="100" y2="20" />
            <line x1="0" y1="0" x2="90" y2="55" />
            <line x1="0" y1="0" x2="60" y2="90" />
            <line x1="0" y1="0" x2="20" y2="100" />
            <path d="M 25 5 Q 22 15 20 22 Q 15 22 5 25" />
            <path d="M 50 10 Q 44 28 35 35 Q 25 45 10 50" />
            <path d="M 75 15 Q 65 40 50 52 Q 35 65 15 75" />
            <path d="M 95 19 Q 82 50 60 72 Q 42 84 19 95" />
          </svg>

          {/* Top-Right Cobweb SVG */}
          <svg
            className="absolute top-0 right-0 w-28 h-28 text-purple-400/25 -scale-x-100"
            viewBox="0 0 100 100"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
          >
            <line x1="0" y1="0" x2="100" y2="20" />
            <line x1="0" y1="0" x2="90" y2="55" />
            <line x1="0" y1="0" x2="60" y2="90" />
            <line x1="0" y1="0" x2="20" y2="100" />
            <path d="M 25 5 Q 22 15 20 22 Q 15 22 5 25" />
            <path d="M 50 10 Q 44 28 35 35 Q 25 45 10 50" />
            <path d="M 75 15 Q 65 40 50 52 Q 35 65 15 75" />
            <path d="M 95 19 Q 82 50 60 72 Q 42 84 19 95" />
          </svg>

          {/* Dangling Spider on Silk Thread */}
          <motion.div
            initial={{ y: -10 }}
            animate={{ y: [-10, 14, -10] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-0 right-10 flex flex-col items-center opacity-60"
          >
            <div className="w-[1px] h-10 bg-gradient-to-b from-orange-300/50 to-white/30" />
            <span className="text-sm -mt-1">🕷️</span>
          </motion.div>
        </>
      )}

      {/* DIA DE MUERTOS or FIESTAS PATRIAS: Papel Picado Garland at Top */}
      {(pack.id === 'dia_de_muertos' || pack.id === 'patrias') && (
        <div className="absolute top-0 left-0 right-0 flex justify-between px-2 opacity-65">
          {Array.from({ length: 7 }).map((_, i) => {
            const muertosColors = [
              'bg-amber-500/40 border-amber-400/50',
              'bg-pink-500/40 border-pink-400/50',
              'bg-purple-500/40 border-purple-400/50',
              'bg-cyan-500/40 border-cyan-400/50',
            ];
            const patriasColors = [
              'bg-emerald-600/45 border-emerald-400/50',
              'bg-white/30 border-white/50',
              'bg-red-600/45 border-red-400/50',
            ];
            const colorClass =
              pack.id === 'dia_de_muertos'
                ? muertosColors[i % muertosColors.length]
                : patriasColors[i % patriasColors.length];
            return (
              <div
                key={i}
                className={`w-10 h-5 rounded-b-lg border-b border-x ${colorClass} flex items-center justify-center text-[9px] shadow-sm`}
              >
                {pack.id === 'dia_de_muertos' ? (i % 2 === 0 ? '💀' : '🌼') : i % 2 === 0 ? '🇲🇽' : '✨'}
              </div>
            );
          })}
        </div>
      )}

      {/* CHRISTMAS: Twinkling String of Lights at Top */}
      {pack.id === 'christmas' && (
        <div className="absolute top-0 left-0 right-0 flex justify-around items-start px-3 pt-0.5 opacity-80">
          {Array.from({ length: 10 }).map((_, i) => {
            const bulbColors = [
              'bg-red-500 shadow-[0_0_10px_#ef4444]',
              'bg-emerald-400 shadow-[0_0_10px_#34d399]',
              'bg-amber-300 shadow-[0_0_10px_#fcd34d]',
              'bg-sky-400 shadow-[0_0_10px_#38bdf8]',
            ];
            return (
              <motion.div
                key={i}
                animate={{ opacity: [0.45, 1, 0.45], scale: [0.9, 1.1, 0.9] }}
                transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.2 }}
                className="flex flex-col items-center"
              >
                <div className="w-[1px] h-2 bg-emerald-700/70" />
                <div className={`w-2.5 h-3.5 rounded-full ${bulbColors[i % bulbColors.length]}`} />
              </motion.div>
            );
          })}
        </div>
      )}

      {/* NEW YEAR: Golden Shimmer Top Garland with Dynamic Year */}
      {pack.id === 'new_year' && (
        <div className="absolute top-1 left-0 right-0 flex justify-center items-center opacity-80">
          <div className="px-3 py-0.5 rounded-full bg-amber-500/15 border border-amber-400/30 text-[9px] font-black tracking-[0.25em] text-amber-300 uppercase shadow-[0_0_15px_rgba(251,191,36,0.2)]">
            {pack.bannerText || `✨ ¡FELIZ AÑO NUEVO ${pack.yearLabel}! ✨`}
          </div>
        </div>
      )}

      {/* VALENTINE / MOTHERS DAY: Floral & Heart Corner Accents */}
      {(pack.id === 'valentine' || pack.id === 'mothers_day') && (
        <>
          <div className="absolute top-1 left-2 text-base opacity-45">
            {pack.id === 'mothers_day' ? '🌹💐' : '💘🌹'}
          </div>
          <div className="absolute top-1 right-2 text-base opacity-45">
            {pack.id === 'mothers_day' ? '💐🌹' : '🌹💘'}
          </div>
        </>
      )}

      {/* FATHERS DAY: Crown & Trophy Corner Accents */}
      {pack.id === 'fathers_day' && (
        <>
          <div className="absolute top-1 left-2 text-base opacity-45">👔🏆</div>
          <div className="absolute top-1 right-2 text-base opacity-45">👑🍻</div>
        </>
      )}

      {/* Subtle Floating Seasonal Particles along screen edges */}
      {floatingItems.map((item) => (
        <motion.div
          key={item.id}
          initial={{ y: 0, opacity: 0.18, rotate: -6 }}
          animate={{
            y: [-10, 12, -10],
            opacity: [0.16, 0.34, 0.16],
            rotate: [-6, 8, -6],
          }}
          transition={{
            duration: item.duration,
            repeat: Infinity,
            delay: item.delay,
            ease: 'easeInOut',
          }}
          style={{ left: `${item.leftPct}%`, top: `${item.topPct}%` }}
          className={`absolute ${item.size} filter drop-shadow-sm`}
        >
          {item.emoji}
        </motion.div>
      ))}
    </div>
  );
}
