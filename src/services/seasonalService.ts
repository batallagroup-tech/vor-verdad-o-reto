export type SeasonId =
  | 'halloween'
  | 'dia_de_muertos'
  | 'christmas'
  | 'new_year'
  | 'valentine'
  | 'mothers_day'
  | 'fathers_day'
  | 'patrias'
  | 'children_day';

export interface SeasonalPack {
  id: SeasonId;
  name: string;
  tag: string;
  icon: string;
  accentHex: string;
  secondaryHex: string;
  badgeBg: string;
  badgeText: string;
  description: string;
  particles: string[];
  yearLabel?: string;
}

/**
 * Calcula el día del mes del 3er domingo de junio para cualquier año (Día del Padre en México/LatAm)
 */
function getThirdSundayOfJune(year: number): number {
  const firstDayOfJune = new Date(year, 5, 1).getDay(); // 0 = Domingo
  const firstSunday = firstDayOfJune === 0 ? 1 : 1 + (7 - firstDayOfJune);
  return firstSunday + 14; // Tercer domingo
}

export function getActiveSeasonalPack(today: Date = new Date()): SeasonalPack | null {
  const year = today.getFullYear();
  const month = today.getMonth() + 1; // 1 - 12
  const day = today.getDate();

  // 1. Año Nuevo (28 de Diciembre al 4 de Enero) — Cálculo dinámico del año (ej. ¡Feliz 2027!)
  if ((month === 12 && day >= 28) || (month === 1 && day <= 4)) {
    const targetYear = month === 12 ? year + 1 : year;
    return {
      id: 'new_year',
      name: `¡Feliz Año Nuevo ${targetYear}!`,
      tag: `🥂 ¡Feliz ${targetYear}!`,
      icon: '🎆',
      accentHex: '#fbbf24',
      secondaryHex: '#f59e0b',
      badgeBg: 'from-amber-500/25 via-yellow-500/20 to-amber-600/25 border-amber-400/50',
      badgeText: 'text-amber-300',
      description: `Brindis, fuegos artificiales y propósitos sin censura para recibir el ${targetYear}.`,
      particles: ['🎆', '🥂', '✨', '🍾', '🌟'],
      yearLabel: `${targetYear}`,
    };
  }

  // 2. San Valentín / 14 de Febrero (11 al 16 de Febrero)
  if (month === 2 && day >= 11 && day <= 16) {
    return {
      id: 'valentine',
      name: 'Especial 14 de Febrero',
      tag: '💘 San Valentín',
      icon: '💘',
      accentHex: '#f43f5e',
      secondaryHex: '#ec4899',
      badgeBg: 'from-rose-500/25 via-pink-500/20 to-red-500/25 border-rose-400/50',
      badgeText: 'text-rose-300',
      description: 'Flechas de cupido, rosas, confesiones románticas y besos apasionados.',
      particles: ['💘', '🌹', '❤️', '💋', '💕'],
    };
  }

  // 3. Día del Niño (28 de Abril al 1 de Mayo)
  if ((month === 4 && day >= 28) || (month === 5 && day === 1)) {
    return {
      id: 'children_day',
      name: 'Día del Niño',
      tag: '🎈 Día del Niño',
      icon: '🎈',
      accentHex: '#38bdf8',
      secondaryHex: '#a855f7',
      badgeBg: 'from-sky-500/25 via-purple-500/20 to-pink-500/25 border-sky-400/50',
      badgeText: 'text-sky-300',
      description: 'Diversión pura, dulces, travesuras y risas para sacar tu niño interior.',
      particles: ['🎈', '🍭', '🎉', '🧸', '⭐'],
    };
  }

  // 4. Día de las Madres (8 al 12 de Mayo)
  if (month === 5 && day >= 8 && day <= 12) {
    return {
      id: 'mothers_day',
      name: 'Especial Día de las Madres',
      tag: '🌹 Día de las Madres',
      icon: '🌹',
      accentHex: '#fb7185',
      secondaryHex: '#f472b6',
      badgeBg: 'from-rose-500/25 via-pink-500/20 to-fuchsia-500/25 border-rose-400/50',
      badgeText: 'text-rose-200',
      description: 'Rosas, cariño y celebración especial para las reinas de la casa.',
      particles: ['🌹', '💐', '👑', '🌸', '💖'],
    };
  }

  // 5. Día del Padre (3er domingo de Junio ± 2 días, calculado automáticamente cada año)
  if (month === 6) {
    const fathersDay = getThirdSundayOfJune(year);
    if (day >= fathersDay - 2 && day <= fathersDay + 1) {
      return {
        id: 'fathers_day',
        name: 'Especial Día del Padre',
        tag: '👔 Día del Padre',
        icon: '🏆',
        accentHex: '#3b82f6',
        secondaryHex: '#eab308',
        badgeBg: 'from-blue-500/25 via-indigo-500/20 to-amber-500/25 border-blue-400/50',
        badgeText: 'text-blue-200',
        description: 'Celebración para los jefes, brindis y retos de campeones.',
        particles: ['👔', '🏆', '👑', '🍻', '⭐'],
      };
    }
  }

  // 6. Fiestas Patrias (13 al 17 de Septiembre)
  if (month === 9 && day >= 13 && day <= 17) {
    return {
      id: 'patrias',
      name: '¡Viva la Fiesta Mexicana!',
      tag: '🇲🇽 Fiestas Patrias',
      icon: '🇲🇽',
      accentHex: '#10b981',
      secondaryHex: '#ef4444',
      badgeBg: 'from-emerald-500/25 via-white/10 to-red-500/25 border-emerald-400/50',
      badgeText: 'text-emerald-300',
      description: 'Noche mexicana, tequila, papel picado y retos al grito de fiesta.',
      particles: ['🇲🇽', '🌮', '🎉', '🥃', '🌶️'],
    };
  }

  // 7. Halloween / Noche de Brujas (15 al 31 de Octubre)
  if (month === 10 && day >= 15 && day <= 31) {
    return {
      id: 'halloween',
      name: 'Especial de Halloween',
      tag: '🎃 Halloween',
      icon: '🎃',
      accentHex: '#f97316',
      secondaryHex: '#a855f7',
      badgeBg: 'from-orange-500/25 via-purple-600/20 to-orange-600/25 border-orange-500/50',
      badgeText: 'text-orange-300',
      description: 'Telarañas, secretos oscuros, confesiones tenebrosas y retos de Noche de Brujas.',
      particles: ['🎃', '🦇', '👻', '🕷️', '🕸️'],
    };
  }

  // 8. Día de Muertos (1 al 4 de Noviembre)
  if (month === 11 && day >= 1 && day <= 4) {
    return {
      id: 'dia_de_muertos',
      name: 'Especial Día de Muertos',
      tag: '💀 Día de Muertos',
      icon: '💀',
      accentHex: '#f59e0b',
      secondaryHex: '#ec4899',
      badgeBg: 'from-amber-500/25 via-pink-500/20 to-purple-600/25 border-amber-400/50',
      badgeText: 'text-amber-300',
      description: 'Calaveritas, flores de cempasúchil, papel picado y secretos del más allá.',
      particles: ['💀', '🌼', '🕯️', '🌺', '🦋'],
    };
  }

  // 9. Navidad (16 al 27 de Diciembre)
  if (month === 12 && day >= 16 && day <= 27) {
    return {
      id: 'christmas',
      name: 'Especial de Navidad',
      tag: '🎄 Feliz Navidad',
      icon: '🎄',
      accentHex: '#ef4444',
      secondaryHex: '#22c55e',
      badgeBg: 'from-red-500/25 via-emerald-500/20 to-red-600/25 border-red-400/50',
      badgeText: 'text-emerald-300',
      description: 'Luces navideñas, nieve, intercambio de confesiones y regalos atrevidos.',
      particles: ['❄️', '🎄', '🎅', '🎁', '🦌'],
    };
  }

  return null;
}
