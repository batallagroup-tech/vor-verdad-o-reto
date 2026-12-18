import { LanguageCode } from '../i18n';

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
  bannerText?: string;
}

interface LocalizedSeasonCopy {
  name: string;
  tag: string;
  description: string;
  bannerText?: string;
}

function getNewYearCopy(lang: LanguageCode, targetYear: number): LocalizedSeasonCopy {
  const map: Record<LanguageCode, LocalizedSeasonCopy> = {
    es: {
      name: `¡Feliz Año Nuevo ${targetYear}!`,
      tag: `🥂 ¡Feliz ${targetYear}!`,
      description: `Brindis, fuegos artificiales y propósitos sin censura para recibir el ${targetYear}.`,
      bannerText: `✨ ¡FELIZ AÑO NUEVO ${targetYear}! ✨`,
    },
    en: {
      name: `Happy New Year ${targetYear}!`,
      tag: `🥂 Happy ${targetYear}!`,
      description: `Toasts, fireworks, and uncensored resolutions to welcome ${targetYear}.`,
      bannerText: `✨ HAPPY NEW YEAR ${targetYear}! ✨`,
    },
    pt: {
      name: `Feliz Ano Novo ${targetYear}!`,
      tag: `🥂 Feliz ${targetYear}!`,
      description: `Brindes, fogos de artifício e promessas sem censura para receber ${targetYear}.`,
      bannerText: `✨ FELIZ ANO NOVO ${targetYear}! ✨`,
    },
    fr: {
      name: `Bonne Année ${targetYear} !`,
      tag: `🥂 Bonne Année ${targetYear} !`,
      description: `Toasts, feux d'artifice et résolutions sans filtre pour célébrer ${targetYear}.`,
      bannerText: `✨ BONNE ANNÉE ${targetYear} ! ✨`,
    },
    de: {
      name: `Frohes Neues Jahr ${targetYear}!`,
      tag: `🥂 Frohes ${targetYear}!`,
      description: `Anstoßen, Feuerwerk und unzensierte Vorsätze zum Start in ${targetYear}.`,
      bannerText: `✨ FROHES NEUES JAHR ${targetYear}! ✨`,
    },
    it: {
      name: `Felice Anno Nuovo ${targetYear}!`,
      tag: `🥂 Buon ${targetYear}!`,
      description: `Brindisi, fuochi d'artificio e propositi piccanti per dare il benvenuto al ${targetYear}.`,
      bannerText: `✨ FELICE ANNO NUOVO ${targetYear}! ✨`,
    },
    ru: {
      name: `С Новым ${targetYear} годом!`,
      tag: `🥂 С ${targetYear} годом!`,
      description: `Тосты, фейерверки и самые смелые желания для встречи ${targetYear} года.`,
      bannerText: `✨ С НОВЫМ ${targetYear} ГОДОМ! ✨`,
    },
    tr: {
      name: `Mutlu Yıllar ${targetYear}!`,
      tag: `🥂 Mutlu ${targetYear}!`,
      description: `${targetYear} yılını karşılamak için kadehler, havai fişekler ve cesur kararlar.`,
      bannerText: `✨ MUTLU YILLAR ${targetYear}! ✨`,
    },
    id: {
      name: `Selamat Tahun Baru ${targetYear}!`,
      tag: `🥂 Tahun Baru ${targetYear}!`,
      description: `Bersulang, kembang api, dan resolusi seru untuk menyambut tahun ${targetYear}.`,
      bannerText: `✨ SELAMAT TAHUN BARU ${targetYear}! ✨`,
    },
    ko: {
      name: `${targetYear}년 새해 복 많이 받으세요!`,
      tag: `🥂 해피 ${targetYear}!`,
      description: `${targetYear}년을 맞이하는 건배, 불꽃놀이, 그리고 솔직하고 화끈한 새해 다짐.`,
      bannerText: `✨ HAPPY NEW YEAR ${targetYear}! ✨`,
    },
  };
  return map[lang] || map.es;
}

const VALENTINE_COPY: Record<LanguageCode, LocalizedSeasonCopy> = {
  es: {
    name: 'Especial 14 de Febrero',
    tag: '💘 San Valentín',
    description: 'Flechas de cupido, rosas, confesiones románticas y besos apasionados.',
  },
  en: {
    name: 'Valentine\'s Day Special',
    tag: '💘 Valentine\'s Day',
    description: 'Cupid\'s arrows, roses, romantic confessions, and passionate kisses.',
  },
  pt: {
    name: 'Especial de São Valentim',
    tag: '💘 Dia dos Namorados',
    description: 'Flechas do cupido, rosas, confissões românticas e beijos apaixonados.',
  },
  fr: {
    name: 'Spécial Saint-Valentin',
    tag: '💘 Saint-Valentin',
    description: 'Flèches de Cupidon, roses, confessions romantiques et baisers passionnés.',
  },
  de: {
    name: 'Valentinstag-Special',
    tag: '💘 Valentinstag',
    description: 'Amors Pfeile, Rosen, romantische Geständnisse und leidenschaftliche Küsse.',
  },
  it: {
    name: 'Speciale San Valentino',
    tag: '💘 San Valentino',
    description: 'Frecce di Cupido, rose, confessioni romantiche e baci appassionati.',
  },
  ru: {
    name: 'День святого Валентина',
    tag: '💘 14 Февраля',
    description: 'Стрелы Амура, розы, романтические признания и страстные поцелуи.',
  },
  tr: {
    name: 'Sevgililer Günü Özel',
    tag: '💘 Sevgililer Günü',
    description: 'Aşk okları, güller, romantik itiraflar ve tutkulu öpücükler.',
  },
  id: {
    name: 'Spesial Hari Valentine',
    tag: '💘 Hari Valentine',
    description: 'Panah asmara, mawar, pengakuan romantis, dan ciuman penuh gairah.',
  },
  ko: {
    name: '발렌타인데이 스페셜',
    tag: '💘 발렌타인데이',
    description: '큐피드의 화살, 장미, 로맨틱한 고백과 뜨거운 키스.',
  },
};

const HALLOWEEN_COPY: Record<LanguageCode, LocalizedSeasonCopy> = {
  es: {
    name: 'Especial de Halloween',
    tag: '🎃 Halloween',
    description: 'Telarañas, secretos oscuros, confesiones tenebrosas y retos de Noche de Brujas.',
  },
  en: {
    name: 'Halloween Special',
    tag: '🎃 Halloween',
    description: 'Cobwebs, dark secrets, spooky confessions, and thrilling Halloween dares.',
  },
  pt: {
    name: 'Especial de Halloween',
    tag: '🎃 Halloween',
    description: 'Teias de aranha, segredos sombrios, confissões assustadoras e desafios de Dia das Bruxas.',
  },
  fr: {
    name: 'Spécial Halloween',
    tag: '🎃 Halloween',
    description: 'Toiles d\'araignée, lourds secrets, confessions frissonnantes et défis d\'Halloween.',
  },
  de: {
    name: 'Halloween-Special',
    tag: '🎃 Halloween',
    description: 'Spinnweben, dunkle Geheimnisse, schaurige Geständnisse und Halloween-Pflichten.',
  },
  it: {
    name: 'Speciale Halloween',
    tag: '🎃 Halloween',
    description: 'Ragnatele, segreti oscuri, confessioni da brivido e sfide di Halloween.',
  },
  ru: {
    name: 'Спецвыпуск Хэллоуин',
    tag: '🎃 Хэллоуин',
    description: 'Паутина, темные тайны, жуткие признания и испытания в ночь Хэллоуина.',
  },
  tr: {
    name: 'Cadılar Bayramı Özel',
    tag: '🎃 Cadılar Bayramı',
    description: 'Örümcek ağları, karanlık sırlar, ürpertici itiraflar ve Cadılar Bayramı görevleri.',
  },
  id: {
    name: 'Spesial Halloween',
    tag: '🎃 Halloween',
    description: 'Jaring laba-laba, rahasia gelap, pengakuan menegangkan, dan tantangan malam Halloween.',
  },
  ko: {
    name: '할로윈 스페셜',
    tag: '🎃 할로윈',
    description: '거미줄, 은밀한 비밀, 오싹한 고백과 짜릿한 할로윈 미션.',
  },
};

const CHRISTMAS_COPY: Record<LanguageCode, LocalizedSeasonCopy> = {
  es: {
    name: 'Especial de Navidad',
    tag: '🎄 Feliz Navidad',
    description: 'Luces navideñas, nieve, intercambio de confesiones y regalos atrevidos.',
  },
  en: {
    name: 'Christmas Special',
    tag: '🎄 Merry Christmas',
    description: 'Holiday lights, snow, secret confessions, and bold Christmas gifts.',
  },
  pt: {
    name: 'Especial de Natal',
    tag: '🎄 Feliz Natal',
    description: 'Luzes de Natal, neve, troca de confissões e presentes ousados.',
  },
  fr: {
    name: 'Spécial Noël',
    tag: '🎄 Joyeux Noël',
    description: 'Lumières de Noël, neige, échange de confessions et cadeaux audacieux.',
  },
  de: {
    name: 'Weihnachts-Special',
    tag: '🎄 Frohe Weihnachten',
    description: 'Weihnachtslichter, Schnee, geheime Beichten und gewagte Geschenke.',
  },
  it: {
    name: 'Speciale di Natale',
    tag: '🎄 Buon Natale',
    description: 'Luci natalizie, neve, scambio di confessioni e regali audaci.',
  },
  ru: {
    name: 'Рождественский выпуск',
    tag: '🎄 С Рождеством',
    description: 'Праздничные огни, снег, откровенные признания и смелые подарки.',
  },
  tr: {
    name: 'Yılbaşı & Noel Özel',
    tag: '🎄 Mutlu Noeller',
    description: 'Yılbaşı ışıkları, kar, samimi itiraflar ve cesur sürprizler.',
  },
  id: {
    name: 'Spesial Natal',
    tag: '🎄 Selamat Natal',
    description: 'Lampu Natal, salju, bertukar pengakuan seru, dan hadiah berani.',
  },
  ko: {
    name: '크리스마스 스페셜',
    tag: '🎄 메리 크리스마스',
    description: '크리스마스 조명, 눈꽃, 솔직한 고백과 특별한 선물 같은 시간.',
  },
};

/**
 * Calcula el día del mes del 3er domingo de junio para cualquier año (Día del Padre en México/LatAm)
 */
function getThirdSundayOfJune(year: number): number {
  const firstDayOfJune = new Date(year, 5, 1).getDay(); // 0 = Domingo
  const firstSunday = firstDayOfJune === 0 ? 1 : 1 + (7 - firstDayOfJune);
  return firstSunday + 14; // Tercer domingo
}

export function getActiveSeasonalPack(
  language: string = 'es',
  today: Date = new Date()
): SeasonalPack | null {
  const lang = (language?.split('-')[0] || 'es') as LanguageCode;
  const isSpanish = lang === 'es';
  const year = today.getFullYear();
  const month = today.getMonth() + 1; // 1 - 12
  const day = today.getDate();

  // 1. GLOBAL: Año Nuevo (28 de Diciembre al 4 de Enero)
  if ((month === 12 && day >= 28) || (month === 1 && day <= 4)) {
    const targetYear = month === 12 ? year + 1 : year;
    const copy = getNewYearCopy(lang, targetYear);
    return {
      id: 'new_year',
      name: copy.name,
      tag: copy.tag,
      icon: '🎆',
      accentHex: '#fbbf24',
      secondaryHex: '#f59e0b',
      badgeBg: 'from-amber-500/25 via-yellow-500/20 to-amber-600/25 border-amber-400/50',
      badgeText: 'text-amber-300',
      description: copy.description,
      particles: ['🎆', '🥂', '✨', '🍾', '🌟'],
      yearLabel: `${targetYear}`,
      bannerText: copy.bannerText,
    };
  }

  // 2. GLOBAL: San Valentín / 14 de Febrero (11 al 16 de Febrero)
  if (month === 2 && day >= 11 && day <= 16) {
    const copy = VALENTINE_COPY[lang] || VALENTINE_COPY.es;
    return {
      id: 'valentine',
      name: copy.name,
      tag: copy.tag,
      icon: '💘',
      accentHex: '#f43f5e',
      secondaryHex: '#ec4899',
      badgeBg: 'from-rose-500/25 via-pink-500/20 to-red-500/25 border-rose-400/50',
      badgeText: 'text-rose-300',
      description: copy.description,
      particles: ['💘', '🌹', '❤️', '💋', '💕'],
    };
  }

  // 3. REGIONAL (Solo Español): Día del Niño (28 de Abril al 1 de Mayo)
  if (isSpanish && ((month === 4 && day >= 28) || (month === 5 && day === 1))) {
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

  // 4. REGIONAL (Solo Español): Día de las Madres (8 al 12 de Mayo)
  if (isSpanish && month === 5 && day >= 8 && day <= 12) {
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

  // 5. REGIONAL (Solo Español): Día del Padre (3er domingo de Junio ± 2 días)
  if (isSpanish && month === 6) {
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

  // 6. REGIONAL (Solo Español): Fiestas Patrias (13 al 17 de Septiembre)
  if (isSpanish && month === 9 && day >= 13 && day <= 17) {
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

  // 7. GLOBAL: Halloween / Noche de Brujas (15 al 31 de Octubre)
  if (month === 10 && day >= 15 && day <= 31) {
    const copy = HALLOWEEN_COPY[lang] || HALLOWEEN_COPY.es;
    return {
      id: 'halloween',
      name: copy.name,
      tag: copy.tag,
      icon: '🎃',
      accentHex: '#f97316',
      secondaryHex: '#a855f7',
      badgeBg: 'from-orange-500/25 via-purple-600/20 to-orange-600/25 border-orange-500/50',
      badgeText: 'text-orange-300',
      description: copy.description,
      particles: ['🎃', '🦇', '👻', '🕷️', '🕸️'],
    };
  }

  // 8. REGIONAL (Solo Español): Día de Muertos (1 al 4 de Noviembre)
  if (isSpanish && month === 11 && day >= 1 && day <= 4) {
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

  // 9. GLOBAL: Navidad (16 al 27 de Diciembre)
  if (month === 12 && day >= 16 && day <= 27) {
    const copy = CHRISTMAS_COPY[lang] || CHRISTMAS_COPY.es;
    return {
      id: 'christmas',
      name: copy.name,
      tag: copy.tag,
      icon: '🎄',
      accentHex: '#ef4444',
      secondaryHex: '#22c55e',
      badgeBg: 'from-red-500/25 via-emerald-500/20 to-red-600/25 border-red-500/50',
      badgeText: 'text-emerald-300',
      description: copy.description,
      particles: ['❄️', '🎄', '🎅', '🎁', '🦌'],
    };
  }

  return null;
}
