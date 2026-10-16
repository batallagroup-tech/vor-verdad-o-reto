const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../src/data/challenges.json');
const rawChallenges = JSON.parse(fs.readFileSync(filePath, 'utf-8'));

console.log('Initial count:', rawChallenges.length);

const ROMANTIC_MODES = new Set(['couples', 'fwb', 'dirty', 'extreme', 'casual']);

// 1. Filter out broken multi-step fragments (Paso 2, Paso 3, Parte 2) or unwanted same-sex forced dares
function shouldDropChallenge(text) {
  if (/(?:Paso [234]|Parte [234])/i.test(text)) return true;
  if (/^(?:Ahora di|Si es así,|Y dinos qué|Terminen dándose)/i.test(text.trim())) return true;
  if (/mismo sexo/i.test(text)) return true; // Avoid forcing same-sex questions/dares when not explicitly generated via MM/FF target
  return false;
}

// 2. Clean synthetic prefixes/suffixes
function cleanSyntheticText(text) {
  let t = text.trim();
  t = t.replace(/^(?:Súper\s+)?(?:Nivel|Reto)\s+Progresivo\s*[-–—]\s*(?:Paso|Parte)\s*1\s*:\s*/i, '');
  t = t.replace(/\s*\((?:Nivel|Lvl|Opción|Confesión|Momento|Parte|Reto|Pregunta|Variante|Caso|Ronda|Intento|Versión|Secreto)[^)]*\d+[^)]*\)\s*$/i, '');
  t = t.replace(/\s+número\s+\d+\?/i, '?');
  t = t.replace(/^(?:Toma la iniciativa y|Mirando a los ojos a \{target\},|Con toda la actitud y confianza,|De forma sensual y atrevida,|Sin dudarlo un segundo,)\s+/i, '');
  if (t.length > 0) {
    t = t.charAt(0).toUpperCase() + t.slice(1);
  }
  return t;
}

// 3. Convert implicit 1-on-1 references to {target} (avoiding \b on accented Spanish characters)
function normalizeTargetReferences(text, modeId, type) {
  let t = text;

  // First-person couples/fwb dares & truths -> {target}
  if (modeId === 'couples' || modeId === 'fwb') {
    t = t.replace(/^Dame un beso/i, 'Dale un beso a {target}');
    t = t.replace(/^Dale 5 besos en lugares diferentes de su cuerpo/i, 'Dale 5 besos a {target} en lugares diferentes de su cuerpo');
    t = t.replace(/^Entrelacen sus manos fuertemente/i, 'Entrelaza tus manos fuertemente con {target}');
    t = t.replace(/algo que nunca me hayas dicho/gi, 'algo que nunca le hayas dicho a {target}');
    t = t.replace(/que me has dado/gi, 'que le has dado a {target}');
    t = t.replace(/de mis manos/gi, 'de las manos de {target}');
    t = t.replace(/cuando paso mis labios/gi, 'cuando {target} pasa sus labios');
    t = t.replace(/que te gustaría que hagamos juntos/gi, 'que te gustaría hacer con {target}');
    t = t.replace(/de la última vez que estuvimos solos/gi, 'de la última vez que estuviste a solas con {target}');
    t = t.replace(/detalle íntimo mío/gi, 'detalle íntimo de {target}');
    t = t.replace(/^Bésame/i, 'Besa a {target}');
    t = t.replace(/^Mírame a los ojos/i, 'Mira a los ojos a {target}');
    t = t.replace(/^Susúrrame al oído/i, 'Susúrrale al oído a {target}');
    t = t.replace(/^Cántame una canción/i, 'Cántale una canción a {target}');
    t = t.replace(/^Escríbeme una nota/i, 'Escríbele una nota a {target}');
    t = t.replace(/^Prométeme algo/i, 'Prométele algo a {target}');
    t = t.replace(/^Báilame una canción/i, 'Báilale una canción a {target}');
    t = t.replace(/^Muérdeme suavemente/i, 'Muérdele suavemente a {target}');
    t = t.replace(/^Siéntate en mis piernas/i, 'Siéntate en las piernas de {target}');
    t = t.replace(/^Acaricia mi cara/i, 'Acaricia la cara de {target}');
    t = t.replace(/^Dame un abrazo/i, 'Dale un abrazo a {target}');
    t = t.replace(/^Quítame una prenda/i, 'Quítale una prenda a {target}');
    t = t.replace(/^Hazme una lista/i, 'Hazle una lista a {target}');
    t = t.replace(/^Escribe en mi pecho/i, 'Escribe en el pecho de {target}');
    t = t.replace(/^Dame el beso más largo/i, 'Dale a {target} el beso más largo');
    t = t.replace(/^Dime /i, 'Dile a {target} ');
    t = t.replace(/^Enséñame /i, 'Enséñale a {target} ');
    t = t.replace(/^Líame con las manos/i, 'Deja que {target} te sujete las manos');
    t = t.replace(/^Hazme un/i, 'Hazle a {target} un');
    t = t.replace(/^Hazme una/i, 'Hazle a {target} una');
    t = t.replace(/^Hazme cosquillas/i, 'Hazle cosquillas a {target}');
    t = t.replace(/^Pon tu mano sobre mi corazón/i, 'Pon tu mano sobre el corazón de {target}');
    t = t.replace(/^Dibuja un corazón en mi palma/i, 'Dibuja un corazón en la palma de {target}');
    t = t.replace(/^Choca esos cinco y dime/i, 'Choca esos cinco con {target} y dile');
    t = t.replace(/por todo mi cuello/gi, 'por todo el cuello de {target}');
    t = t.replace(/de mi cuerpo/gi, 'del cuerpo de {target}');
    t = t.replace(/para hacerme reír/gi, 'para hacer reír a {target}');
    t = t.replace(/conmigo/gi, 'con {target}');
    t = t.replace(/de mí(?![a-z])/gi, 'de {target}');
    t = t.replace(/por mí(?![a-z])/gi, 'por {target}');
    t = t.replace(/a tu pareja/gi, 'a {target}');
    t = t.replace(/de tu pareja/gi, 'de {target}');
    t = t.replace(/que tu pareja te/gi, 'que {target} te');
    t = t.replace(/tu pareja/gi, '{target}');
  }

  // Replace all positional / choice / opposite-sex player phrases with {target}
  const targetPhrases = [
    /(?:la persona|el jugador)\s+del\s+sexo\s+opuesto\s+que\s+esté\s+más\s+cerca\s+de\s+ti/gi,
    /(?:la persona|el jugador)\s+del\s+sexo\s+opuesto\s+más\s+cercana/gi,
    /alguien\s+del\s+sexo\s+opuesto/gi,
    /(?:la persona|el jugador)\s+que\s+tienes\s+(?:enfrente|al\s+lado|a\s+tu\s+derecha|a\s+tu\s+izquierda)/gi,
    /(?:la persona|el jugador)\s+(?:a\s+tu\s+derecha|de\s+tu\s+derecha|a\s+tu\s+izquierda|de\s+tu\s+izquierda|de\s+enfrente|frente\s+a\s+ti|a\s+tu\s+lado|de\s+al\s+lado|más\s+cercana)/gi,
    /(?:la persona|el jugador)\s+(?:que\s+tú\s+elijas|que\s+elijas|a\s+tu\s+elección|de\s+tu\s+elección)/gi,
    /una\s+persona\s+de\s+tu\s+elección/gi,
    /(?:la persona|el jugador)\s+que\s+más\s+te\s+(?:guste|atraiga)(?:\s+del\s+grupo|\s+de\s+aquí)?/gi,
    /(?:la persona|el jugador)\s+que\s+consideres\s+que\s+mejor\s+besa\s+de\s+aquí/gi,
    /(?:la persona|el jugador)\s+que\s+consideres\s+más\s+sexy/gi,
    /la\s+persona\s+más\s+sexy\s+de\s+la\s+sala/gi,
    /la\s+persona\s+que\s+esté\s+más\s+sobria\s+en\s+este\s+momento/gi,
    /a\s+quien\s+(?:tú\s+)?(?:elijas|quieras\s+en\s+la\s+sala|elija\s+el\s+grupo)/gi,
    /para\s+el\s+jugador\s+que\s+el\s+grupo\s+decida/gi,
    /de\s+otro\s+jugador/gi,
    /a\s+otro\s+jugador/gi,
    /con\s+otro\s+jugador/gi,
    /de\s+otra\s+persona/gi,
    /a\s+otra\s+persona/gi,
    /con\s+otra\s+persona/gi,
  ];

  for (const rx of targetPhrases) {
    t = t.replace(rx, (match) => {
      if (/^a\s+/i.test(match)) return 'a {target}';
      if (/^para\s+/i.test(match)) return 'para {target}';
      if (/^de\s+/i.test(match)) return 'de {target}';
      if (/^con\s+/i.test(match)) return 'con {target}';
      return '{target}';
    });
  }

  // In dares, convert remaining "alguien (del grupo)" when it refers to a player in the room
  if (type === 'dare' && !/alguien\s+que\s+no\s+esté/i.test(t)) {
    t = t.replace(/alguien\s+del\s+grupo/gi, '{target}');
    t = t.replace(/alguien\s+más/gi, '{target}');
    t = t.replace(/de\s+alguien/gi, 'de {target}');
    t = t.replace(/a\s+alguien/gi, 'a {target}');
    t = t.replace(/con\s+alguien/gi, 'con {target}');
    t = t.replace(/que\s+alguien\s+te/gi, 'que {target} te');
    t = t.replace(/que\s+alguien\s+(?:ponga|elija|escriba|derrame|vierta|sople|use)/gi, (m) => m.replace(/alguien/i, '{target}'));
    t = t.replace(/usando\s+a\s+una\s+persona\s+como/gi, 'usando a {target} como');
  }

  return t;
}

// 4. Strict Gender & Target Gender Classification
function classifyGenders(text, currentPlayerGender) {
  const norm = text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

  let playerGender = currentPlayerGender || 'any';
  let targetGender = 'any';

  // Strict Female Player indicators
  if (
    /\b(orgasmo multiple|squirting|clitoris|vagina|menstrua|embarazada|ponerte humeda|ponen sensible y humeda|tu blusa|tu falda|tu vestido|tu sosten|tu brasier|tu sujetador|tu tanga|tus bragas|tu escote|tu lenceria|tus tacones|tu labial|tu maquillaje|baja los tirantes|quitate el sosten|quitate el brasier|quitate el sujetador|desabrocha tu blusa|prenda de lenceria)\b/i.test(norm) ||
    /(?:que aroma o perfume en un hombre te vuelve loca|nunca le has contado a ningun hombre|prefieres: un hombre rudo|que prenda de el te gustaria|ropa o lenceria mia)/i.test(norm) ||
    /(?:sientate a horcajadas|haz un movimiento sensual de caderas? sobre el regazo de \{target\}|sientate en el regazo de \{target\} y haz movimientos)/i.test(norm)
  ) {
    playerGender = 'female';
  }

  // Strict Male Player indicators
  if (
    /\b(ereccion|se te ha bajado|tu pene|tus testiculos|tu bulto|tu barba|tu bigote|tus boxers|en boxers|tu calzoncillo|primer round en la cama|aguantar mas tiempo dando el maximo placer|cuerpo femenino te resulta|llama la atencion del cuerpo de una mujer|fantasias con dos mujeres|excitar a una mujer|caricia de una mujer te hace|que una mujer sea sumisa)\b/i.test(norm) ||
    /(?:carga a \{target\}|cargala|acercala hacia ti|acercala a tu cuerpo|acercala firmemente|sientala en tu regazo)/i.test(norm)
  ) {
    playerGender = 'male';
  }

  // Target Gender indicators
  if (
    /(?:sientala|acercala|besala|abrazala|mirala|cuerpo de una mujer|cuerpo femenino|dos mujeres|excitar a una mujer|que una mujer sea|caricia de una mujer|sujetador de \{target\}|brasier de \{target\}|blusa de \{target\}|falda de \{target\}|los tirantes a \{target\}|bajale los tirantes)/i.test(norm)
  ) {
    targetGender = 'female';
  } else if (
    /(?:sientalo|acercalo(?![a-z\/\(])|besalo(?![a-z\/\(])|abrazalo(?![a-z\/\(])|miralo(?![a-z\/\(])|perfume en un hombre|un hombre rudo|ningun hombre|prenda de el\b|barba de \{target\}|boxer de \{target\})/i.test(norm)
  ) {
    targetGender = 'male';
  }

  if (/(?:usando el sujetador de \{target\}|desabrocha el sujetador de \{target\}|te desabroche el sujetador)/i.test(norm)) {
    if (norm.includes('te desabroche el sujetador')) {
      playerGender = 'female';
    } else {
      targetGender = 'female';
    }
  }

  return { playerGender, targetGender };
}

// 5. Classify Interaction Type
function classifyInteractionType(text, modeId, type, audience) {
  const norm = text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const isRomanticMode = ROMANTIC_MODES.has(modeId);

  if (text.includes('{target}')) {
    if (isRomanticMode) return 'target_romantic';
    if (/(?:beso|besa|besar|labios|lengua|cuello|oreja|lobulo|regazo|piernas|cintura|cadera|pecho|espalda desnuda|abdomen|ombligo|muslo|nalgas|trasero|ropa interior|prenda|desabrocha|desabotona|quita|striptease|lap dance|baile sensual|baile erotico|baile pegado|body shot|shot de cuerpo|atractiv|sexy|caliente|acostarias|cama|noche loca|sexting|coquet)/i.test(norm)) {
      return 'target_romantic';
    }
    return 'target_social';
  }

  const mentionsRoomPeople = /(?:quien de aqui|quien de esta sala|quien de esta mesa|quien de los presentes|quien del grupo|alguien de aqui|alguien en este grupo|alguien de esta mesa|alguien de esta sala|alguien del grupo|personas? en la sala|personas? de la mesa|personas? en esta ronda|tres personas|2 personas|cada jugador|cada persona|todos en la mesa|todos los demas|frente al grupo|al grupo completo|quien te esta besando|de este grupo|en este juego)/i.test(norm);

  const hasRomanticOrSexualContent = /(?:beso|besa|besar|besarias|atractiv|sexy|sexualmente|sexo|sexting|acostarias|noche loca|cama|ligar|prenda|ropa interior|desnud|nalgas|trasero|pecho|pezon|genitales|entrepierna|labios|lengua|striptease|lap dance|perrito|azote|nalgada|toquen|chupet|gemir|orgasmo|climax|seductor|erotic|caliente)/i.test(norm);

  if (mentionsRoomPeople) {
    if (hasRomanticOrSexualContent || isRomanticMode) {
      if (/(?:tres personas|cada jugador|cada persona|todos los jugadores|todos en la mesa|todos los demas|frente al grupo|al grupo completo|dales un trago)/i.test(norm)) {
        return 'group_romantic';
      }
      return 'target_romantic';
    }
    return 'group_social';
  }

  if (audience === 'group' || /(?:todos los que|el grupo decide|el grupo elija|en circulo|por turnos|vota el grupo)/i.test(norm)) {
    return (hasRomanticOrSexualContent || isRomanticMode) ? 'group_romantic' : 'group_social';
  }

  if (isRomanticMode && /\b(nuestro|nuestra|nosotros|lo nuestro|mi cuerpo|mi mirada|mi inteligencia|tengo yo)\b/i.test(norm)) {
    return 'target_romantic';
  }

  return 'solo';
}

const processed = [];
const seenKeys = new Set();

function addChallenge(item, skipNormalize = false) {
  if (!item.text || shouldDropChallenge(item.text)) return;
  let text = cleanSyntheticText(item.text);
  if (!skipNormalize) {
    text = normalizeTargetReferences(text, item.modeId, item.type);
  }

  const dedupeKey = `${item.modeId}|${item.type}|${text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '')}`;
  if (seenKeys.has(dedupeKey)) return;
  seenKeys.add(dedupeKey);

  const { playerGender, targetGender } = classifyGenders(text, item.playerGender);
  const interactionType = item.interactionType || classifyInteractionType(text, item.modeId, item.type, item.audience);

  processed.push({
    modeId: item.modeId,
    type: item.type,
    intensity: item.intensity || 3,
    audience: interactionType.startsWith('group') ? 'group' : (item.audience || 'any'),
    playerGender,
    targetGender: item.targetGender || targetGender,
    interactionType,
    text,
    timer: item.timer || 0
  });
}

for (const item of rawChallenges) {
  addChallenge(item, false);
}

// ── 6. Add Rich Solo & Target Challenges for Modes that Need Balance ────────
const EXTRA_CHALLENGES = [
  // FWB - Solo Dares
  { modeId: 'fwb', type: 'dare', intensity: 1, interactionType: 'solo', text: 'Muestra la última foto que te tomaste en el espejo o en galería y explica a quién se la mandaste.' },
  { modeId: 'fwb', type: 'dare', intensity: 1, interactionType: 'solo', text: 'Envía un mensaje de WhatsApp a tu último ligue diciendo "¿Qué haces hoy por la noche? 😏".' },
  { modeId: 'fwb', type: 'dare', intensity: 1, interactionType: 'solo', text: 'Haz tu mirada más seductora y coqueta frente a la cámara o espejo durante 15 segundos.', timer: 15 },
  { modeId: 'fwb', type: 'dare', intensity: 1, interactionType: 'solo', text: 'Muestra los últimos 3 perfiles que buscaste en la lupa de Instagram.' },
  { modeId: 'fwb', type: 'dare', intensity: 2, interactionType: 'solo', text: 'Lee en voz alta el último mensaje coqueto o picante que hayas enviado o recibido en Instagram o WhatsApp.' },
  { modeId: 'fwb', type: 'dare', intensity: 2, interactionType: 'solo', text: 'Graba una nota de voz diciendo "Hoy amanecí con ganas de portarme mal" con tu tono más sensual.' },
  { modeId: 'fwb', type: 'dare', intensity: 2, interactionType: 'solo', text: 'Baila de forma sensual durante 20 segundos tu canción favorita para salir de fiesta.', timer: 20 },
  { modeId: 'fwb', type: 'dare', intensity: 2, interactionType: 'solo', text: 'Desabrocha el primer botón de tu prenda superior o quítate una prenda de abrigo durante las próximas 2 rondas.' },
  { modeId: 'fwb', type: 'dare', intensity: 3, interactionType: 'solo', text: 'Muestra el perfil de Instagram de la persona externa con la que tendrías una aventura sin compromiso hoy mismo.' },
  { modeId: 'fwb', type: 'dare', intensity: 3, interactionType: 'solo', text: 'Envía el emoji "🔥👀" a la tercera persona que aparezca en tus chats recientes de Instagram o WhatsApp.' },
  { modeId: 'fwb', type: 'dare', intensity: 3, interactionType: 'solo', text: 'Quítate una prenda de ropa (que no sean zapatos ni accesorios) y juega así por 2 rondas.' },
  { modeId: 'fwb', type: 'dare', intensity: 3, interactionType: 'solo', text: 'Describe con lujo de detalles cómo sería tu noche perfecta de amigos con derechos de principio a fin.' },
  { modeId: 'fwb', type: 'dare', intensity: 3, interactionType: 'solo', text: 'Toma un trago sin usar las manos mientras haces tu gesto más provocador.' },
  { modeId: 'fwb', type: 'dare', intensity: 4, interactionType: 'solo', text: 'Haz una pasarela sensual de 15 segundos quitándote una prenda con actitud provocadora.', timer: 15 },
  { modeId: 'fwb', type: 'dare', intensity: 4, interactionType: 'solo', text: 'Manda un audio a un ligue o ex diciendo "Me acordé de la última vez que nos vimos..." y muestra si responde.' },
  { modeId: 'fwb', type: 'dare', intensity: 4, interactionType: 'solo', text: 'Ponte un cubito de hielo en el cuello y pecho durante 15 segundos sin quejarte.', timer: 15 },
  { modeId: 'fwb', type: 'dare', intensity: 4, interactionType: 'solo', text: 'Muestra cuál es el contacto que tienes guardado con un apodo secreto o clave en tu celular.' },
  { modeId: 'fwb', type: 'dare', intensity: 5, interactionType: 'solo', text: 'Quítate dos prendas de ropa exterior y mantente así durante las siguientes 3 rondas.' },
  { modeId: 'fwb', type: 'dare', intensity: 5, interactionType: 'solo', text: 'Llama por teléfono a un ligue o contacto atractivo y dile que soñaste con esa persona anoche.' },
  { modeId: 'fwb', type: 'dare', intensity: 5, interactionType: 'solo', text: 'Muestra la foto más atrevida o sugerente que tengas guardada en tu teléfono.' },

  // COUPLES - Solo Dares
  { modeId: 'couples', type: 'dare', intensity: 1, interactionType: 'solo', text: 'Dedica una canción romántica cantando el coro con todo el sentimiento durante 15 segundos.', timer: 15 },
  { modeId: 'couples', type: 'dare', intensity: 1, interactionType: 'solo', text: 'Cuenta con lujo de detalles cómo sería tu cita romántica soñada paso a paso.' },
  { modeId: 'couples', type: 'dare', intensity: 1, interactionType: 'solo', text: 'Muestra el último regalo, carta o captura bonita que hayas guardado en tu teléfono.' },
  { modeId: 'couples', type: 'dare', intensity: 2, interactionType: 'solo', text: 'Muestra la foto más romántica o especial que tengas en tu galería y cuenta la historia detrás.' },
  { modeId: 'couples', type: 'dare', intensity: 2, interactionType: 'solo', text: 'Graba un mensaje de voz diciendo las 3 cosas que más te enamoran en una relación.' },
  { modeId: 'couples', type: 'dare', intensity: 2, interactionType: 'solo', text: 'Di en 20 segundos cuáles son tus 3 lenguajes del amor principales y da un ejemplo real.', timer: 20 },
  { modeId: 'couples', type: 'dare', intensity: 3, interactionType: 'solo', text: 'Haz un baile lento y sensual de 20 segundos como si estuvieras en una noche romántica privada.', timer: 20 },
  { modeId: 'couples', type: 'dare', intensity: 3, interactionType: 'solo', text: 'Escribe un mensaje apasionado y envíaselo por WhatsApp a la persona que te gusta.' },
  { modeId: 'couples', type: 'dare', intensity: 3, interactionType: 'solo', text: 'Recrea con gestos y voz cómo actúas cuando quieres seducir en una cita.' },
  { modeId: 'couples', type: 'dare', intensity: 4, interactionType: 'solo', text: 'Quítate una prenda de vestir de forma lenta y seductora en 15 segundos.', timer: 15 },
  { modeId: 'couples', type: 'dare', intensity: 4, interactionType: 'solo', text: 'Confiesa en voz alta y con tono seductor las 3 caricias que más te vuelven loco/a en la intimidad.' },
  { modeId: 'couples', type: 'dare', intensity: 4, interactionType: 'solo', text: 'Pasa un cubito de hielo por tu cuello y labios durante 15 segundos sin cerrar los ojos.', timer: 15 },
  { modeId: 'couples', type: 'dare', intensity: 5, interactionType: 'solo', text: 'Quítate dos prendas de ropa y juega las próximas 2 rondas así.' },
  { modeId: 'couples', type: 'dare', intensity: 5, interactionType: 'solo', text: 'Describe durante 30 segundos tu fantasía romántica y erótica más intensa sin omitir detalles.', timer: 30 },

  // EXTREME - Solo Dares
  { modeId: 'extreme', type: 'dare', intensity: 1, interactionType: 'solo', text: 'Deja tu teléfono desbloqueado sobre la mesa durante 30 segundos mostrando tu pantalla de inicio.', timer: 30 },
  { modeId: 'extreme', type: 'dare', intensity: 2, interactionType: 'solo', text: 'Come una cucharada de salsa picante, mostaza o limón puro sin hacer gestos durante 15 segundos.', timer: 15 },
  { modeId: 'extreme', type: 'dare', intensity: 2, interactionType: 'solo', text: 'Haz 20 sentadillas o lagartijas mientras confiesas tus 3 mayores defectos en la cama.', timer: 25 },
  { modeId: 'extreme', type: 'dare', intensity: 3, interactionType: 'solo', text: 'Publica en tu estado de WhatsApp o historia de Instagram "Tengo una confesión que hacer..." durante 10 minutos.' },
  { modeId: 'extreme', type: 'dare', intensity: 3, interactionType: 'solo', text: 'Muestra tu historial completo de búsqueda de Google y de Instagram de los últimos 3 días.' },
  { modeId: 'extreme', type: 'dare', intensity: 4, interactionType: 'solo', text: 'Ponte un hielo dentro de la ropa interior o pantalón y aguanta durante 20 segundos.', timer: 20 },
  { modeId: 'extreme', type: 'dare', intensity: 4, interactionType: 'solo', text: 'Llama al quinto contacto de tu WhatsApp y dile "Necesito esconder algo urgente, ¿me ayudas?" sin reírte.' },
  { modeId: 'extreme', type: 'dare', intensity: 5, interactionType: 'solo', text: 'Envía un mensaje a tu último ex diciendo "Todavía guardo algo tuyo..." y enseña la pantalla.' },
  { modeId: 'extreme', type: 'dare', intensity: 5, interactionType: 'solo', text: 'Tómate un shot doble o bebe un vaso completo sin usar las manos en menos de 20 segundos.', timer: 20 },

  // DIRTY - Solo Dares
  { modeId: 'dirty', type: 'dare', intensity: 1, interactionType: 'solo', text: 'Haz tu mejor pose de portada de revista sexy durante 15 segundos.', timer: 15 },
  { modeId: 'dirty', type: 'dare', intensity: 1, interactionType: 'solo', text: 'Susurra en voz alta cuál es la frase más sucia o provocadora que te gusta escuchar en la cama.' },
  { modeId: 'dirty', type: 'dare', intensity: 2, interactionType: 'solo', text: 'Muestra cuál es la última cuenta atractiva a la que le diste like en Instagram o TikTok.' },
  { modeId: 'dirty', type: 'dare', intensity: 2, interactionType: 'solo', text: 'Come un bocado o bebe de tu vaso de la forma más lenta y provocativa posible durante 15 segundos.', timer: 15 },
  { modeId: 'dirty', type: 'dare', intensity: 3, interactionType: 'solo', text: 'Pasa un cubito de hielo por tus propios labios y cuello durante 15 segundos con actitud sensual.', timer: 15 },
  { modeId: 'dirty', type: 'dare', intensity: 4, interactionType: 'solo', text: 'Envía un mensaje directo con el emoji "🥵🔥" a tu crush de Instagram.' },
  { modeId: 'dirty', type: 'dare', intensity: 5, interactionType: 'solo', text: 'Haz un striptease de 20 segundos quitándote dos prendas al ritmo de la música.', timer: 20 },

  // KIDS - Target Social
  { modeId: 'kids', type: 'truth', intensity: 1, interactionType: 'target_social', text: '¿Qué personaje de caricatura o superhéroe crees que sería {target} en la vida real?' },
  { modeId: 'kids', type: 'truth', intensity: 1, interactionType: 'target_social', text: '¿Cuál es el recuerdo o juego más divertido que has compartido con {target}?' },
  { modeId: 'kids', type: 'truth', intensity: 2, interactionType: 'target_social', text: 'Si {target} y tú viajaran al espacio en un cohete, ¿quién sería el piloto y quién el explorador?' },
  { modeId: 'kids', type: 'dare', intensity: 1, interactionType: 'target_social', text: 'Juega una batalla de pulgares o piedra, papel o tijera al mejor de 3 con {target}.' },
  { modeId: 'kids', type: 'dare', intensity: 2, interactionType: 'target_social', text: 'Haz una competencia de caras graciosas frente a {target} durante 15 segundos; el primero en reír pierde.', timer: 15 },
  { modeId: 'kids', type: 'dare', intensity: 2, interactionType: 'target_social', text: 'Inventa un saludo secreto súper divertido con {target} que incluya un salto y un choque de manos.' },
  { modeId: 'kids', type: 'dare', intensity: 3, interactionType: 'target_social', text: 'Imita cómo camina y cómo se ríe {target} durante 15 segundos.', timer: 15 },

  // FAMILY - Target Social
  { modeId: 'family', type: 'truth', intensity: 1, interactionType: 'target_social', text: '¿Cuál fue tu primera impresión de {target} y cómo ha cambiado hasta hoy?' },
  { modeId: 'family', type: 'truth', intensity: 2, interactionType: 'target_social', text: 'Si tuvieras que cambiar de vida con {target} por una semana, ¿qué es lo primero que harías?' },
  { modeId: 'family', type: 'dare', intensity: 2, interactionType: 'target_social', text: 'Haz un duelo de miradas sin parpadear ni reírte contra {target} durante 20 segundos.', timer: 20 },
  { modeId: 'family', type: 'dare', intensity: 3, interactionType: 'target_social', text: 'Imita la frase o gesto más típico de {target} de forma exagerada.' },
];

for (const item of EXTRA_CHALLENGES) {
  addChallenge(item, true);
}

console.log('Final count after enrichment:', processed.length);

const stats = {};
for (const c of processed) {
  if (!stats[c.modeId]) {
    stats[c.modeId] = {
      truth_solo: 0,
      truth_inter: 0,
      dare_solo: 0,
      dare_inter: 0
    };
  }
  const isSolo = c.interactionType === 'solo';
  if (c.type === 'truth') {
    if (isSolo) stats[c.modeId].truth_solo++;
    else stats[c.modeId].truth_inter++;
  } else {
    if (isSolo) stats[c.modeId].dare_solo++;
    else stats[c.modeId].dare_inter++;
  }
}
console.table(stats);

fs.writeFileSync(filePath, JSON.stringify(processed, null, 2), 'utf-8');
console.log('Saved updated challenges.json successfully!');

