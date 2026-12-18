import { Player, GameMode, Intensity, Challenge } from "../types";
import { OFFLINE_CHALLENGES } from "../constants";
import challengesRaw from "../data/challenges.json";
import { PUNISHMENTS, Punishment } from "../data/punishments";
import { LanguageCode, createTranslator } from "../i18n";

export type InteractionType =
  | 'solo'
  | 'target_social'
  | 'target_romantic'
  | 'group_social'
  | 'group_romantic';

export interface StoredChallenge {
  _idx?: number;
  modeId: string;
  type: 'truth' | 'dare';
  intensity: number;
  audience?: 'any' | 'couple' | 'group';
  playerGender?: 'any' | 'male' | 'female';
  targetGender?: 'any' | 'male' | 'female';
  interactionType?: InteractionType;
  priority?: 'high' | 'normal' | 'climax';
  text: string;
  timer?: number;
}

interface IndexedPunishment extends Punishment {
  _idx: number;
}

interface LocaleData {
  challenges: string[];
  punishments: string[];
}

const ALL_CHALLENGES: StoredChallenge[] = (challengesRaw as StoredChallenge[]).map((c, idx) => ({
  ...c,
  _idx: idx,
}));

const INDEXED_PUNISHMENTS: IndexedPunishment[] = PUNISHMENTS.map((p, idx) => ({
  ...p,
  _idx: idx,
}));

// Dynamic import map for Vite code-splitting
const LOCALE_LOADERS: Record<string, () => Promise<{ default: LocaleData }>> = {
  en: () => import("../data/locales/en.json"),
  pt: () => import("../data/locales/pt.json"),
  fr: () => import("../data/locales/fr.json"),
  de: () => import("../data/locales/de.json"),
  it: () => import("../data/locales/it.json"),
  ru: () => import("../data/locales/ru.json"),
  tr: () => import("../data/locales/tr.json"),
  id: () => import("../data/locales/id.json"),
  ko: () => import("../data/locales/ko.json"),
};

const localeCache: Record<string, LocaleData> = {};

export async function preloadLocale(language: string): Promise<LocaleData | null> {
  const lang = (language?.split('-')[0] || 'es').toLowerCase();
  if (lang === 'es') return null;
  if (localeCache[lang]) return localeCache[lang];
  const loader = LOCALE_LOADERS[lang];
  if (!loader) return null;
  try {
    const mod = await loader();
    const data = mod.default || (mod as unknown as LocaleData);
    localeCache[lang] = data;
    return data;
  } catch (err) {
    console.warn(`Could not load locale pack for ${lang}:`, err);
    return null;
  }
}

const intensityMap: Record<string, number> = {
  low: 1,
  medium: 2,
  high: 3,
  progressive: 4,
  extreme: 5,
};

const ROMANTIC_MODES = new Set(['couples', 'fwb', 'dirty', 'extreme', 'casual']);

// Global session registry of used challenge texts/IDs across ALL players
const sessionUsedChallenges: Set<string> = new Set<string>();

export function resetSessionHistory() {
  sessionUsedChallenges.clear();
}

function normalizeKey(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]/g, "")
    .trim();
}

// ── 1. Extractor inteligente y dinámico de temporizador desde el texto ────────
export function extractDynamicTimer(text: string, defaultTimer: number = 0): number {
  if (!text) return defaultTimer || 0;

  const secondsMatch = text.match(
    /\b(\d{1,3})\s*(?:segundos|segundo|segs|seg|seconds|second|secs|sec|segundos|secondes|sekunden|secondi|секунд|секунды|saniye|detik|초|s)\b/i
  );
  if (secondsMatch && secondsMatch[1]) {
    const val = parseInt(secondsMatch[1], 10);
    if (val >= 5 && val <= 300) return val;
  }

  if (/\b(?:medio\s*minuto|half\s*a\s*minute|meio\s*minuto|demi-minute|halbe\s*minute)\b/i.test(text)) {
    return 30;
  }

  const minutesMatch = text.match(
    /\b(\d{1,2})\s*(?:minutos|minuto|mins|min|minutes|minute|minuten|minuti|минут|минуты|минуту|dakika|menit|분)\b/i
  );
  if (minutesMatch && minutesMatch[1]) {
    const mins = parseInt(minutesMatch[1], 10);
    if (mins >= 1 && mins <= 5) return mins * 60;
  }

  const countMatch = text.match(/\b(?:cuenta[n]?\s*hasta|count\s*to)\s*(\d{1,3})\b/i);
  if (countMatch && countMatch[1]) {
    const countVal = parseInt(countMatch[1], 10);
    if (countVal >= 5 && countVal <= 120) return countVal;
  }

  return defaultTimer || 0;
}

// ── 2. Validación estricta de género (Jugador y Objetivo) ────────────────────
export function isValidForGender(
  c: StoredChallenge,
  playerGender: 'male' | 'female',
  availableTargetGenders?: Set<'male' | 'female'>
): boolean {
  if (c.playerGender && c.playerGender !== 'any') {
    if (c.playerGender !== playerGender) return false;
  }

  const norm = c.text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

  // Salvaguarda adicional para jugador masculino
  if (playerGender === 'male') {
    if (
      /\b(tu sosten|tu brasier|tu sujetador|tu falda|tu vestido|tu blusa|tu tanga|tus bragas|tu escote|tu lenceria|tus tacones|tu labial|tu maquillaje|quitate el sosten|quitate el brasier|quitate el sujetador|baja los tirantes|desabrocha tu blusa|orgasmo multiple|squirting|clitoris|vagina|embarazada|ponerte humeda|ponen sensible y humeda)\b/i.test(norm) ||
      /(?:sientate a horcajadas|movimiento sensual de caderas sobre el regazo)/i.test(norm)
    ) {
      return false;
    }
  } else if (playerGender === 'female') {
    // Salvaguarda adicional para jugadora femenina
    if (
      /\b(tu barba|tu bigote|afeitate la barba|tus boxers|en boxers|tu calzoncillo|tu pene|tus testiculos|tu bulto|ereccion|se te ha bajado|primer round en la cama)\b/i.test(norm) ||
      /(?:cargala|sientala en tu regazo|acercala firmemente)/i.test(norm)
    ) {
      return false;
    }
  }

  // Si el reto requiere un género específico de {target}, verificar que exista entre los objetivos válidos
  if (c.targetGender && c.targetGender !== 'any' && availableTargetGenders) {
    if (!availableTargetGenders.has(c.targetGender)) {
      return false;
    }
  }

  return true;
}

// ── 3. Adaptación gramatical de género en español para jugador y {target} ────
export function adaptGenderGrammar(
  text: string,
  playerGender: 'male' | 'female',
  targetGender?: 'male' | 'female'
): string {
  let t = text;
  const isFemale = playerGender === 'female';
  const isTargetFemale = targetGender === 'female';

  // Limpiar aclaración de sujetador para hombres
  if (!isFemale) {
    t = t.replace(/\s*\(o sujetador si llevas y te sientes cómodo\/a\)/gi, '');
  } else {
    t = t.replace(/\(o sujetador si llevas y te sientes cómodo\/a\)/gi, '(o sujetador si llevas y te sientes cómoda)');
  }

  // Prendas duales del jugador
  t = t.replace(/\btu camisa o blusa\b/gi, isFemale ? 'tu blusa' : 'tu camisa');
  t = t.replace(/\blos calzoncillos\/bragas\b/gi, isFemale ? 'las bragas' : 'los calzoncillos');
  t = t.replace(/\bcalzoncillos\/bragas\b/gi, isFemale ? 'bragas' : 'calzoncillos');

  // Pronombres clíticos hacia {target}
  if (targetGender) {
    t = t.replace(/\bmíralo\/a\b/gi, isTargetFemale ? 'mírala' : 'míralo');
    t = t.replace(/\bbésalo\/a\b/gi, isTargetFemale ? 'bésala' : 'bésalo');
    t = t.replace(/\bbesarlo\/a\b/gi, isTargetFemale ? 'besarla' : 'besarlo');
    t = t.replace(/\babrázalo\/a\b/gi, isTargetFemale ? 'abrázala' : 'abrázalo');
    t = t.replace(/\btócalo\/a\b/gi, isTargetFemale ? 'tócala' : 'tócalo');
    t = t.replace(/\bacércalo\/a\b/gi, isTargetFemale ? 'acércala' : 'acércalo');
    t = t.replace(/\binvítalo\/a\b/gi, isTargetFemale ? 'invítala' : 'invítalo');
    t = t.replace(/\bdéjalo\/a\b/gi, isTargetFemale ? 'déjala' : 'déjalo');
    t = t.replace(/\bél\/ella\b/gi, isTargetFemale ? 'ella' : 'él');
    t = t.replace(/\btu compañero\/a\b/gi, isTargetFemale ? 'tu compañera' : 'tu compañero');
  }

  // Adjetivos con barra o paréntesis referidos al jugador en turno
  const playerSlashReplacements: Array<[RegExp, string, string]> = [
    [/\bborracho\/a\b/gi, 'borracho', 'borracha'],
    [/\bloco\/a\b/gi, 'loco', 'loca'],
    [/\bloco\(a\)/gi, 'loco', 'loca'],
    [/\bcómodo\/a\b/gi, 'cómodo', 'cómoda'],
    [/\batractivo\/a\b/gi, 'atractivo', 'atractiva'],
    [/\blisto\/a\b/gi, 'listo', 'lista'],
    [/\bsolo\/a\b/gi, 'solo', 'sola'],
    [/\bmismo\/a\b/gi, 'mismo', 'misma'],
    [/\bdesnudo\/a\b/gi, 'desnudo', 'desnuda'],
    [/\bsentado\/a\b/gi, 'sentado', 'sentada'],
    [/\bpegado\/a\b/gi, 'pegado', 'pegada'],
    [/\bpegado\(a\)/gi, 'pegado', 'pegada'],
    [/\bvendado\/a\b/gi, 'vendado', 'vendada'],
    [/\bcallado\/a\b/gi, 'callado', 'callada'],
    [/\bquieto\/a\b/gi, 'quieto', 'quieta'],
    [/\bexcitado\/a\b/gi, 'excitado', 'excitada'],
    [/\benamorado\/a\b/gi, 'enamorado', 'enamorada'],
    [/\bavergonzado\/a\b/gi, 'avergonzado', 'avergonzada'],
    [/\bdispuesto\/a\b/gi, 'dispuesto', 'dispuesta'],
    [/\borgulloso\/a\b/gi, 'orgulloso', 'orgullosa'],
    [/\bseductor\/a\b/gi, 'seductor', 'seductora'],
    [/\btentador\/a\b/gi, 'tentador', 'tentadora'],
    [/\bganador\/a\b/gi, 'ganador', 'ganadora'],
    [/\bun\/a\b/gi, 'un', 'una'],
    [/\bamigo\/a\b/gi, 'amigo', 'amiga'],
    [/\bamigos\/as\b/gi, 'amigos', 'amigas'],
    [/\bebrio\/a\b/gi, 'ebrio', 'ebria'],
    [/\bprofesor\/a\b/gi, 'profesor', 'profesora'],
    [/\bhonesto\/a\b/gi, 'honesto', 'honesta'],
    [/\bhonesto\(a\)/gi, 'honesto', 'honesta'],
    [/\bbesador\/a\b/gi, 'besador', 'besadora'],
    [/\bdormido\/a\b/gi, 'dormido', 'dormida'],
    [/\bsobrio\/a\b/gi, 'sobrio', 'sobria'],
    [/\bsoltero\/a\b/gi, 'soltero', 'soltera'],
    [/\badicto\(a\)/gi, 'adicto', 'adicta'],
    [/\bjefe\/a\b/gi, 'jefe', 'jefa'],
    [/\benfermo\/a\b/gi, 'enfermo', 'enferma'],
    [/\bbueno\/a\b/gi, 'bueno', 'buena'],
    [/\bcompañero\/a\b/gi, 'compañero', 'compañera'],
  ];

  for (const [rx, maleForm, femaleForm] of playerSlashReplacements) {
    t = t.replace(rx, isFemale ? femaleForm : maleForm);
  }

  // Adaptación de adjetivos en masculino dirigidos a jugadora mujer
  if (isFemale) {
    t = t.replace(/\bestando borracho\b/gi, 'estando borracha');
    t = t.replace(/\borgulloso de ti mismo\b/gi, 'orgullosa de ti misma');
    t = t.replace(/\bdispuesto a\b/gi, 'dispuesta a');
    t = t.replace(/\bmás avergonzado\b/gi, 'más avergonzada');
    t = t.replace(/\bestás enamorado\b/gi, 'estás enamorada');
    t = t.replace(/\bsentado en\b/gi, 'sentada en');
    t = t.replace(/\bpegado a\b/gi, 'pegada a');
    t = t.replace(/\bcomo un seductor\b/gi, 'como una seductora');
    t = t.replace(/\bquedarte callado\b/gi, 'quedarte callada');
    t = t.replace(/\bquedarte quieto\b/gi, 'quedarte quieta');
  }

  t = t.replace(/([a-záéíóúñ]+)o(?:\/a|\(a\))\b/gi, (_, stem) => `${stem}${isFemale ? 'a' : 'o'}`);
  t = t.replace(/([a-záéíóúñ]+r)(?:\/a|\(a\))\b/gi, (_, stem) => (isFemale ? `${stem}a` : stem));

  return t;
}

// ── 4. Resolución estricta de interacciones y objetivos según configuración ──
export interface InteractionContext {
  romanticTargets: Player[];
  socialTargets: Player[];
  allowsGroupRomantic: boolean;
  allowsGroupSocial: boolean;
}

export function resolveInteractionContext(
  player: Player,
  otherPlayers: Player[],
  allowedPairings?: string[]
): InteractionContext {
  if (otherPlayers.length === 0) {
    return {
      romanticTargets: [],
      socialTargets: [],
      allowsGroupRomantic: false,
      allowsGroupSocial: false,
    };
  }

  const pairings = allowedPairings && allowedPairings.length > 0 ? allowedPairings : ['MF'];

  // Si únicamente seleccionaron SOLO ("Solo Individual / Sin contacto"), cero interacciones
  if (pairings.includes('SOLO') && pairings.length === 1) {
    return {
      romanticTargets: [],
      socialTargets: [],
      allowsGroupRomantic: false,
      allowsGroupSocial: false,
    };
  }

  const allowsMF = pairings.includes('MF');
  const allowsMM = pairings.includes('MM');
  const allowsFF = pairings.includes('FF');
  const allowsGroup = pairings.includes('GROUP');

  // Objetivos que cumplen estrictamente las combinaciones de género seleccionadas (MF, MM, FF)
  const pairedTargets = otherPlayers.filter((target) => {
    if (player.gender === 'male' && target.gender === 'female') return allowsMF;
    if (player.gender === 'female' && target.gender === 'male') return allowsMF;
    if (player.gender === 'male' && target.gender === 'male') return allowsMM;
    if (player.gender === 'female' && target.gender === 'female') return allowsFF;
    return false;
  });

  let romanticTargets = pairedTargets;
  if (romanticTargets.length === 0 && !allowsMF && !allowsMM && !allowsFF && allowsGroup) {
    romanticTargets = otherPlayers.filter((t) => t.gender !== player.gender);
  }

  const socialTargets = allowsGroup ? otherPlayers : pairedTargets;

  const isMultiPlayerGroup = otherPlayers.length >= 2;
  const allowsGroupSocial = isMultiPlayerGroup && (allowsGroup || pairedTargets.length > 0);
  const allowsGroupRomantic = isMultiPlayerGroup && romanticTargets.length > 0 && (allowsGroup || romanticTargets.length >= 1);

  return {
    romanticTargets,
    socialTargets,
    allowsGroupRomantic,
    allowsGroupSocial,
  };
}

function chooseTargetForChallenge(
  c: StoredChallenge,
  context: InteractionContext
): Player | undefined {
  const iType = c.interactionType || 'solo';
  if (iType === 'solo') return undefined;

  const basePool =
    iType === 'target_romantic' || iType === 'group_romantic'
      ? context.romanticTargets
      : context.socialTargets;

  if (basePool.length === 0) return undefined;

  const genderFiltered =
    c.targetGender && c.targetGender !== 'any'
      ? basePool.filter((p) => p.gender === c.targetGender)
      : basePool;

  const finalPool = genderFiltered.length > 0 ? genderFiltered : basePool;
  return finalPool[Math.floor(Math.random() * finalPool.length)];
}

const usedPunishments = new Set<number>();

function getPunishment(
  mode: GameMode,
  intensity: Intensity,
  playerGender: 'male' | 'female',
  language: LanguageCode,
  localeData: LocaleData | null,
  target?: Player
): string {
  const intNum = intensityMap[intensity] ?? 3;
  const modeId = mode.id;

  let available = INDEXED_PUNISHMENTS.filter(
    (p) =>
      p.modo === modeId ||
      (mode.category === 'family' && (p.modo === 'family' || p.modo === 'kids' || p.modo === 'soft'))
  );

  if (available.length === 0) {
    available = INDEXED_PUNISHMENTS;
  }

  // Si no hay target válido (ej. puros hombres con MF), evitar castigos que obliguen a interactuar con otro jugador
  if (!target) {
    const soloPunishments = available.filter(
      (p) => !/tu compañero|la persona|besa|abraza|déjate dar|en el cuello|en la boca/i.test(p.texto)
    );
    if (soloPunishments.length > 0) {
      available = soloPunishments;
    }
  }

  let unused = available.filter((p) => !usedPunishments.has(p._idx));
  if (unused.length === 0) {
    available.forEach((p) => usedPunishments.delete(p._idx));
    unused = available;
  }

  const matchIntensity = unused.filter((p) => p.intensidad === intNum);
  const pool = matchIntensity.length > 0 ? matchIntensity : unused;

  const picked = pool[Math.floor(Math.random() * pool.length)];
  usedPunishments.add(picked._idx);

  let pText =
    language !== 'es' && localeData?.punishments?.[picked._idx]
      ? localeData.punishments[picked._idx]
      : picked.texto;

  const t = createTranslator(language);
  if (target) {
    pText = pText.replace(/tu compañero\/a/gi, target.name);
    pText = pText.replace(/\{target\}/g, target.name);
  } else {
    pText = pText.replace(/tu compañero\/a/gi, t('group_fallback'));
    pText = pText.replace(/\{target\}/g, t('group_fallback'));
  }

  if (language === 'es') {
    return adaptGenderGrammar(pText, playerGender, target?.gender);
  }
  return pText;
}

function getCustomChallenges(): StoredChallenge[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem('vor_custom_challenges');
    return raw ? JSON.parse(raw) : [];
  } catch (_) {
    return [];
  }
}

// ── 5. Fetch Challenge con Clasificación Estricta de Interacciones y Género ──
export async function fetchChallenge(
  type: 'truth' | 'dare',
  player: Player,
  mode: GameMode,
  intensity: Intensity,
  _history: string[],
  language: string,
  otherPlayers: Player[],
  allowedPairings?: string[]
): Promise<Challenge> {
  const lang = ((language?.split('-')[0] || 'es').toLowerCase()) as LanguageCode;
  const localeData = await preloadLocale(lang);

  const playerCount = otherPlayers.length + 1;
  const targetMode = mode.id;
  const historyCount = sessionUsedChallenges.size;

  let intNum = intensityMap[intensity] ?? 3;
  if (intensity === 'progressive') {
    if (historyCount < 4) intNum = 1;
    else if (historyCount < 8) intNum = 2;
    else if (historyCount < 13) intNum = 3;
    else if (historyCount < 18) intNum = 4;
    else intNum = 5;
  }

  const context = resolveInteractionContext(player, otherPlayers, allowedPairings);
  const romanticGenders = new Set<'male' | 'female'>(context.romanticTargets.map((p) => p.gender));
  const socialGenders = new Set<'male' | 'female'>(context.socialTargets.map((p) => p.gender));

  function isChallengeAllowedByInteraction(c: StoredChallenge): boolean {
    const iType: InteractionType =
      c.interactionType ||
      (c.text.includes('{target}')
        ? ROMANTIC_MODES.has(c.modeId)
          ? 'target_romantic'
          : 'target_social'
        : 'solo');

    if (iType === 'solo') {
      return isValidForGender(c, player.gender);
    }

    if (iType === 'target_romantic') {
      if (context.romanticTargets.length === 0) return false;
      return isValidForGender(c, player.gender, romanticGenders);
    }

    if (iType === 'target_social') {
      if (context.socialTargets.length === 0) return false;
      return isValidForGender(c, player.gender, socialGenders);
    }

    if (iType === 'group_romantic') {
      if (playerCount < 3 || !context.allowsGroupRomantic) return false;
      return isValidForGender(c, player.gender, romanticGenders);
    }

    if (iType === 'group_social') {
      if (playerCount < 3 || !context.allowsGroupSocial) return false;
      return isValidForGender(c, player.gender, socialGenders);
    }

    return true;
  }

  // ── PASO 1: Procesar Retos Personalizados Creados por el Usuario ──────────
  const customList = getCustomChallenges();
  const validCustom = customList.filter((c) => {
    if (c.type !== type) return false;
    const matchesMode = !c.modeId || c.modeId === 'all' || c.modeId === 'custom' || c.modeId === targetMode;
    if (!matchesMode) return false;
    return isChallengeAllowedByInteraction(c);
  });

  const unplayedCustom = validCustom.filter((c) => !sessionUsedChallenges.has(normalizeKey(c.text)));

  if (unplayedCustom.length > 0) {
    const highPriority = unplayedCustom.filter((c) => c.priority === 'high');
    const normalPriority = unplayedCustom.filter((c) => !c.priority || c.priority === 'normal');
    const climaxPriority = unplayedCustom.filter((c) => c.priority === 'climax');

    let shouldPickCustom = false;
    let poolToPickFrom: StoredChallenge[] = [];

    if (highPriority.length > 0 && (Math.random() < 0.65 || historyCount % 2 === 0)) {
      shouldPickCustom = true;
      poolToPickFrom = highPriority;
    } else if (normalPriority.length > 0 && Math.random() < 0.40) {
      shouldPickCustom = true;
      poolToPickFrom = normalPriority;
    } else if (climaxPriority.length > 0 && (historyCount >= 4 || intNum >= 3) && Math.random() < 0.50) {
      shouldPickCustom = true;
      poolToPickFrom = climaxPriority;
    } else if (unplayedCustom.length > 0 && historyCount % 3 === 0) {
      shouldPickCustom = true;
      poolToPickFrom = unplayedCustom;
    }

    if (shouldPickCustom && poolToPickFrom.length > 0) {
      const selected = poolToPickFrom[Math.floor(Math.random() * poolToPickFrom.length)];
      sessionUsedChallenges.add(normalizeKey(selected.text));

      const target = chooseTargetForChallenge(selected, context);
      let finalText = selected.text;
      if (target) {
        finalText = finalText.replace(/\{target\}/g, target.name);
      }
      finalText = finalText.replace(/\{player\}/g, player.name);
      if (lang === 'es') {
        finalText = adaptGenderGrammar(finalText, player.gender, target?.gender);
      }

      if (finalText.length > 0 && !finalText.toLowerCase().includes(player.name.toLowerCase())) {
        finalText = `${player.name}: ${finalText}`;
      }

      const parsedTimer = extractDynamicTimer(finalText, selected.timer || 0);

      return {
        id: 'custom_' + Math.random().toString(36).substring(2, 9),
        type,
        text: finalText,
        intensity,
        punishment: getPunishment(mode, intensity, player.gender, lang, localeData, target),
        timer: parsedTimer,
      };
    }
  }

  // ── PASO 2: Filtrar Retos Predeterminados por Modo, Género e Interacción ───
  let candidates = ALL_CHALLENGES.filter((c) => {
    if (c.type !== type) return false;
    const matchesMode = c.modeId === targetMode || c.modeId === 'custom' || c.modeId === 'all' || !c.modeId;
    if (!matchesMode) return false;
    return isChallengeAllowedByInteraction(c);
  });

  // Filtrar por intensidad (exacta si hay suficientes, o adyacente ±1)
  const exactInt = candidates.filter((c) => c.intensity === intNum);
  if (exactInt.length >= 5) {
    candidates = exactInt;
  } else {
    const adjInt = candidates.filter((c) => Math.abs(c.intensity - intNum) <= 1);
    if (adjInt.length >= 3) candidates = adjInt;
  }

  // ── PASO 3: Anti-Repetición Global Estricta ──────────────────────────────
  let unplayedCandidates = candidates.filter((c) => !sessionUsedChallenges.has(normalizeKey(c.text)));

  if (unplayedCandidates.length === 0 && candidates.length > 0) {
    candidates.forEach((c) => sessionUsedChallenges.delete(normalizeKey(c.text)));
    unplayedCandidates = candidates;
  }

  if (unplayedCandidates.length === 0) {
    const category = mode.category === 'adult' ? 'adult' : 'family';
    const list = OFFLINE_CHALLENGES[type][category];
    const rawText = list[Math.floor(Math.random() * list.length)];
    const adapted = lang === 'es' ? adaptGenderGrammar(rawText, player.gender) : rawText;
    return {
      id: 'fallback_' + Math.random(),
      type,
      text: `${player.name}: ${adapted}`,
      intensity,
      punishment: getPunishment(mode, intensity, player.gender, lang, localeData, undefined),
      timer: extractDynamicTimer(rawText, 0),
      isFallback: true,
    };
  }

  // Balancear retos de interacción vs individuales cuando sí existen objetivos válidos
  const interactivePool = unplayedCandidates.filter((c) => c.interactionType && c.interactionType !== 'solo');
  const soloPool = unplayedCandidates.filter((c) => !c.interactionType || c.interactionType === 'solo');

  let finalPool = unplayedCandidates;
  if (interactivePool.length > 0 && soloPool.length > 0) {
    const interWeight = ROMANTIC_MODES.has(targetMode) ? 0.70 : 0.50;
    finalPool = Math.random() < interWeight ? interactivePool : soloPool;
  }

  const selected = finalPool[Math.floor(Math.random() * finalPool.length)];
  sessionUsedChallenges.add(normalizeKey(selected.text));

  const target = chooseTargetForChallenge(selected, context);
  const localizedRaw =
    lang !== 'es' && selected._idx !== undefined && localeData?.challenges?.[selected._idx]
      ? localeData.challenges[selected._idx]
      : selected.text || '';

  let finalText: string = localizedRaw;

  if (target) {
    finalText = finalText.replace(/\{target\}/g, target.name);
  }
  finalText = finalText.replace(/\{player\}/g, player.name);

  if (lang === 'es') {
    finalText = adaptGenderGrammar(finalText, player.gender, target?.gender);
  }

  if (finalText.length > 0 && !finalText.toLowerCase().includes(player.name.toLowerCase())) {
    finalText = `${player.name}: ${finalText}`;
  }

  // Extract timer from original Spanish text so timers like "30 segundos" always work in every language
  const calculatedTimer = extractDynamicTimer(selected.text, selected.timer || 0);

  return {
    id: 'local_' + Math.random().toString(36).substring(2, 9),
    type,
    text: finalText || '...',
    intensity,
    punishment: getPunishment(mode, intensity, player.gender, lang, localeData, target),
    timer: calculatedTimer,
  };
}

export function clearCache() {
  sessionUsedChallenges.clear();
}
