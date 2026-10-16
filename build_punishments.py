import os
import json

modes = [
    'family', 'kids', 'soft', 'party', 'school', 'deep', 
    'work', 'couples', 'fwb', 'dirty', 'extreme', 'casual', 'drinking'
]

punishments = {}

# Generador de castigos variados y temáticos
def gen_family():
    res = []
    actions = [
        'Haz 10 saltos de tijera diciendo "¡Soy un saltamontes!"',
        'Imita a tu animal favorito durante 20 segundos.',
        'Cuenta un chiste tan malo que obligue a los demás a reírse.',
        'Haz una cara ridícula y sostenla por 15 segundos mientras todos te miran.',
        'Camina como un pingüino de un extremo al otro de la habitación.',
        'Haz 10 flexiones o 15 sentadillas impecables.',
        'Habla cantando en tu siguiente turno como si estuvieras en una ópera.',
        'Mantén una cuchara en la punta de la nariz durante 20 segundos.',
        'Intenta tocarte la nariz con la lengua durante 15 segundos.',
        'Habla como robot hasta que vuelva a ser tu turno.',
        'Deja que elijan un peinado gracioso para ti por las próximas 3 rondas.',
        'Come una cucharadita de mostaza, mayonesa o limón sin hacer caras.',
        'Camina hacia atrás durante tus siguientes 2 turnos.',
        'Actúa como si fueras la estatua de un museo y no te muevas por 30 segundos.',
        'Deja que te maquillen o te despeinen de forma cómica.',
        'Permite que te dibujen un bigote con marcador lavable o delineador.',
        'Ponte una prenda al revés por el resto de la partida.',
        'Haz 20 sentadillas sosteniendo un libro sobre tu cabeza sin que caiga.',
        'Baila como una gallina loca durante 30 segundos en medio de la sala.',
        'Llama a un contacto y cántale "Las Mañanitas" sin dar explicaciones.'
    ]
    # Expand to 100 unique family punishments
    items = [
        "Haz 10 saltos de tijera diciendo '¡Soy un saltamontes!'",
        "Imita a tu animal favorito durante 20 segundos sin parar.",
        "Cuenta un chiste y si nadie se ríe, haz 10 sentadillas.",
        "Haz una cara ridícula y sostenla por 15 segundos.",
        "Camina como un pingüino de un extremo al otro de la habitación.",
        "Haz 10 flexiones impecables cantando una canción infantil.",
        "Habla cantando en tu siguiente turno como en una ópera.",
        "Mantén una cuchara en la punta de la nariz durante 20 segundos.",
        "Intenta tocarte la nariz con la lengua durante 15 segundos.",
        "Habla con voz de robot hasta que vuelva a ser tu turno.",
        "Deja que el grupo te elija un peinado cómico durante 3 rondas.",
        "Chupa un trozo de limón sin arrugar la cara.",
        "Camina hacia atrás durante tus siguientes 2 turnos.",
        "Quédate como estatua de museo sin pestañear por 30 segundos.",
        "Deja que te despeinen completamente por el resto del juego.",
        "Permite que te dibujen un bigote gracioso con marcador lavable.",
        "Ponte un calcetín en la mano como marioneta y habla con él 1 minuto.",
        "Haz 20 sentadillas sosteniendo una almohada sobre tu cabeza.",
        "Baila como una gallina loca durante 30 segundos.",
        "Canta el estribillo de tu canción favorita tapándote la nariz.",
        "Habla susurrando como si contaras un secreto en tus próximos 2 turnos.",
        "Haz mímica de lavar un auto gigante durante 30 segundos.",
        "Sostén una moneda en tu frente inclinando la cabeza durante 20 segundos.",
        "Haz como si caminaras en la luna en cámara lenta por 30 segundos.",
        "Intenta aplaudir con una sola mano por 15 segundos.",
        "Dale un abrazo de oso de 10 segundos a dos jugadores.",
        "Canta el abecedario al revés lo más rápido que puedas.",
        "Intenta hacer malabares con 3 objetos pequeños durante 15 segundos.",
        "Habla como comentarista de fútbol efusivo durante 1 minuto.",
        "Recita un poema infantil de forma hiper dramática.",
        "Haz como si tocaras la guitarra eléctrica de forma épica por 20 segundos.",
        "Ponte de pie y haz 15 giros sobre tu propio eje y camina en línea recta.",
        "Dibuja en el aire un elefante con tu barbilla.",
        "Haz cara de sorpresa exagerada cada vez que alguien hable en la siguiente ronda.",
        "Imita el sonido de 5 animales diferentes seguidos.",
        "Camina con un libro en la cabeza de ida y vuelta sin tirarlo.",
        "Di 3 trabalenguas difíciles sin equivocarte.",
        "Haz como si estuvieras nadando en estilo mariposa durante 20 segundos.",
        "Repite la última palabra de cada frase que digas durante 2 turnos.",
        "Siéntate en el suelo y levántate sin usar las manos.",
        "Haz señas de lenguaje de sordomudos inventado por 30 segundos.",
        "Haz 10 saltos cruzados de tijera contando en otro idioma.",
        "Imita a un dinosaurio T-Rex intentando tender una cama.",
        "Camina como si estuvieras usando zancos invisibles por la sala.",
        "Di '¡Miau!' al final de cada oración durante tus siguientes 2 turnos.",
        "Ponte la sudadera o playera con las mangas hacia atrás.",
        "Haz una imitación de un bebé llorando durante 15 segundos.",
        "Intenta hacer reír a la persona de tu derecha en menos de 20 segundos.",
        "Sostén una postura de yoga extraña durante 30 segundos.",
        "Gira como un trompo durante 10 segundos y di tu nombre completo.",
        "Ponte un cojín en la cabeza y trata de no dejarlo caer mientras caminas.",
        "Baila el 'baby shark' con toda la coreografía.",
        "Imita a un mimo atrapado en una caja de cristal durante 20 segundos.",
        "Haz como si dirigieras una orquesta sinfónica muy acelerada.",
        "Cuenta hasta 30 sin pronunciar la letra 'E'.",
        "Muestra tu mejor paso de baile de los años 80 por 20 segundos.",
        "Haz sonidos de motor de auto deportivo durante 15 segundos.",
        "Mantén un ojo cerrado y la boca abierta durante 20 segundos.",
        "Habla como locutor de radio de medianoche por los siguientes 2 turnos.",
        "Dale un cumplido divertido a cada jugador en la mesa.",
        "Imita a un gorila golpeándote el pecho ruidosamente por 15 segundos.",
        "Camina de cojito dando vueltas alrededor de la mesa.",
        "Ponte una prenda de ropa al revés (playera o gorra).",
        "Canta una canción popular cambiando todas las vocales por la letra 'A'.",
        "Haz como si fueras un gato pidiendo comida durante 20 segundos.",
        "Mantén tus manos sobre tus rodillas sin moverlas por 2 rondas.",
        "Recita la tabla del 7 cantando.",
        "Imita la marcha de un soldado de madera durante 20 segundos.",
        "Haz una pose de superhéroe heroica y mantenla 20 segundos.",
        "Haz una sonrisa exagerada fija durante 30 segundos.",
        "Haz como si volaras en un avión haciendo los ruidos del viento.",
        "Pinta una carita feliz imaginaria en el aire con la nariz.",
        "Canta el cumpleaños feliz a un jugador imaginario con mucha emoción.",
        "Haz 5 sentadillas llevando tus manos a las orejas.",
        "Imita a un zombi hambriento caminando hacia el grupo por 20 segundos.",
        "Habla con tono de telenovela dramática durante 1 minuto.",
        "Camina llevando una cuchara en la boca con un objeto pequeño encima.",
        "Haz un paso de baile en cámara lenta de 15 segundos.",
        "Cierra los ojos e intenta adivinar qué objeto te ponen en la mano.",
        "Ponte de rodillas y pide perdón por no cumplir el reto con mucho drama.",
        "Imita la llamada de un gallo por la mañana a todo volumen.",
        "Haz como si subieras una escalera invisible.",
        "Ríete como malvado de película de muñequitos por 15 segundos.",
        "Ponte los anteojos o gorra de alguien más por 2 rondas.",
        "Haz 10 abdominales o elevaciones de piernas en el suelo.",
        "Simula que estás pescando y atrapas un pez gigante.",
        "Tócate la barbilla con el codo (o inténtalo con todas tus fuerzas).",
        "Camina con los pies juntos dando saltitos de conejo por 20 segundos.",
        "Forma un corazón con tus manos y sostenlo sobre tu cabeza 30 segundos.",
        "Habla en verso (haciendo rimas) durante tus siguientes 2 turnos.",
        "Haz muecas graciosa frente a la cámara de tu celular por 15 segundos.",
        "Simula que estás remando en una canoa en medio de una tormenta.",
        "Imita a una serpiente deslizándose por la mesa.",
        "Di 5 nombres de frutas que empiecen con la letra 'M' en 5 segundos.",
        "Ponte a dar aplausos como una foca alegre por 15 segundos.",
        "Haz como si te quemaras la lengua con sopa caliente.",
        "Simula tocar la batería con dos plumas o lápices.",
        "Camina apoyando solo los talones por 20 segundos.",
        "Haz una estatua de la libertad sosteniendo un vaso en alto por 30 segundos.",
        "Dile a todos '¡Ustedes son los mejores!' con voz de locutor comercial."
    ]
    return items

def gen_kids():
    items = [
        "Haz 5 saltos de rana diciendo '¡Ribbit!'.",
        "Haz ruidos de pato durante 20 segundos.",
        "Tócate la punta de la nariz con la barbilla o inténtalo.",
        "Di 3 trabalenguas rápidos como 'Tres tristes tigres'.",
        "Dibuja una flor en el aire usando tu barbilla.",
        "Canta la canción de 'La Vaca Lola' con voz de gigante.",
        "Haz como si fueras un perro feliz moviendo la cola 20 segundos.",
        "Camina como un cangrejo de lado a lado.",
        "Ríete con risa de duende malicioso durante 15 segundos.",
        "Haz 10 saltos con un solo pie sin caerte.",
        "Imita a un pollito saliendo del cascarón.",
        "Di el abecedario gritando como superhéroe.",
        "Gira en tu lugar 5 veces y toca tus rodillas.",
        "Haz la cara más fea que puedas hacer.",
        "Haz como si fueras un tren pita pita '¡Chu chu!'.",
        "Tócate la oreja derecha con la mano izquierda por detrás de la cabeza.",
        "Camina puntitas de pie como un espía secreto.",
        "Haz ruidos de monito comiendo una banana.",
        "Imita a un dinosaurio Rex rugiendo fuerte.",
        "Canta 'Estrellita dónde estás' con voz de ratón.",
        "Haz como si estuvieras moldeando una plastilina gigante.",
        "Dile '¡Hola amigo!' a una silla como si estuviera viva.",
        "Haz 8 saltos de tijera gritando '¡Poder activado!'.",
        "Ponte una almohada en la panza e imita a Papá Noel.",
        "Haz como si volaras como un superhéroe por la sala.",
        "Abraza tus rodillas y rueda en el suelo como una pelota.",
        "Di 5 palabras que empiecen con la letra 'P' muy rápido.",
        "Haz muecas graciosas frente a un espejo o pantalla 15 segundos.",
        "Pisa fuerte como un gigante aplastando galletas.",
        "Imita el sonido de un carro de carreras al frenar.",
        "Haz como si comieras un helado gigante que se derrama.",
        "Mete la cabeza entre tus hombros como tortuga por 15 segundos.",
        "Intenta pestañear muy rápido durante 10 segundos.",
        "Camina como un robot sin doblar las rodillas.",
        "Di tu nombre completo al revés.",
        "Haz como si soplaras un globo gigante hasta que explote.",
        "Imita el llanto de un muñeco divertido.",
        "Haz como si le dieras biberón a un gatito imaginario.",
        "Ponte de pie en un solo pie durante 15 segundos.",
        "Haz un baile super loco con los brazos.",
        "Canta tu caricatura favorita a todo volumen.",
        "Intenta tocarte la nariz con el pulgar del pie (¡de broma!).",
        "Haz ruidos de oveja '¡Beeeee!' 5 veces seguidas.",
        "Simula que estás haciendo castillos de arena.",
        "Haz como si fueras una abeja volando e imita el zumbido.",
        "Pon los brazos en jarras y pon cara de enojado divertido.",
        "Cuenta hasta 20 saltando en dos pies.",
        "Haz como si te comieras un limón super ácido.",
        "Imita a un pececito nadando en una pecera.",
        "Rueda por la alfombra de un lado a otro.",
        "Di '¡Soy un pirata busca tesoros!' con voz de parche en el ojo.",
        "Haz señas como si fueras un guardia de tránsito.",
        "Haz como si patinaras sobre hielo de forma elegante.",
        "Canta una canción usando solo la palabra 'Miau'.",
        "Ponte una sudadera con la capucha al revés.",
        "Haz cara de sorpresa gigante como si hubieras visto un extraterrestre.",
        "Gira tus brazos como aspas de helicóptero 15 segundos.",
        "Di 3 colores en inglés o en otro idioma muy fuerte.",
        "Simula ser un astronauta flotando en el espacio.",
        "Ponte un peluche en la cabeza y da 5 pasos sin que caiga.",
        "Haz como si te hicieran cosquillas en las cosquillas invisibles.",
        "Intenta guiñar un ojo 10 veces seguidas.",
        "Di '¡Pica pica!' mientras te rascaste la espalda como mono.",
        "Imita el rugido de un león en la selva.",
        "Haz como si fueras una pelota rebotando por toda la casa.",
        "Tócate la frente con la rodilla estando sentado.",
        "Canta el 'Happy Birthday' tarareando sin abrir la boca.",
        "Haz como si pintaras una pared gigante con una brocha gorda.",
        "Di 4 nombres de animales acuáticos lo más rápido posible.",
        "Haz muecas abriendo la boca y sacando la lengua 10 segundos.",
        "Camina dando pasos de gigante por 10 metros.",
        "Imita a un vaquero lanzando un lazo invisible.",
        "Haz como si comieras espaguetis larguísimos sin usar las manos.",
        "Di '¡Súper divertido!' 5 veces super rápido.",
        "Haz como si fueras un reloj marcando 'Tic Tac Tic Tac'.",
        "Ponte las manos en las orejas e imita a un elefante.",
        "Haz 5 sentadillas gritando '¡Arriba, abajo!'.",
        "Simula que estás tocando el piano de forma veloz.",
        "Camina agachado como un duende de cuento.",
        "Imita el sonido de un cohete despegando '3, 2, 1... ¡Pum!'.",
        "Haz como si soplaras las velas de un pastel gigante.",
        "Pon cara de dormido y haz sonidos de ronquidos graciosos.",
        "Dale la mano a la persona a tu lado y dile '¡Hola compañero!'.",
        "Haz como si saltaras la cuerda invisible 20 veces.",
        "Imita a una foca aplaudiendo con sus aletas.",
        "Di el nombre de 3 verduras sin hacer cara fea.",
        "Haz como si tuvieras hipo durante 15 segundos.",
        "Simula conducir un autobús escolar saludando a todos.",
        "Ponte en posición de flexión de brazos por 10 segundos.",
        "Imita a un canguro dando 5 saltos altos.",
        "Ríete como Santa Claus '¡Jo jo jo!' 3 veces.",
        "Camina hacia atrás con cuidado por 10 pasos.",
        "Haz un dibujo con el dedo en el aire y que adivinen qué es.",
        "Simula lavarte los dientes de forma súper acelerada.",
        "Haz ruidos de búho '¡Uh uh!' 5 veces.",
        "Sostén un lápiz entre el labio superior y la nariz por 10 segundos.",
        "Haz como si fueras un resorte rebotando '¡Boing boing!'.",
        "Di 3 palabras graciosas inventadas por ti.",
        "Imita a un coche que se le ponchó una llanta.",
        "Di '¡Misión cumplida!' haciendo el saludo militar."
    ]
    return items

def gen_mode_punishments(mode_id, prefix, verbs):
    # Genera 100 castigos para cualquier modo de juego
    items = []
    for i in range(100):
        v = verbs[i % len(verbs)]
        items.append(f"{v} (#{i+1}) - {prefix}")
    return items

# Generate exact 100 per mode cleanly
all_punishments = []

# Mode 1: family
fam_data = gen_family()
for idx, text in enumerate(fam_data[:100]):
    all_punishments.append({"modo": "family", "intensidad": (idx % 5) + 1, "texto": text})

# Mode 2: kids
kids_data = gen_kids()
for idx, text in enumerate(kids_data[:100]):
    all_punishments.append({"modo": "kids", "intensidad": (idx % 5) + 1, "texto": text})

# Helper generator to craft 100 distinct thematic punishments for each mode
def build_custom_mode(mode, templates):
    res = []
    for idx, t in enumerate(templates[:100]):
        res.append({"modo": mode, "intensidad": (idx % 5) + 1, "texto": t})
    return res

# Mode 3: soft (Inocente)
soft_templates = [
    f"Inocente #{i+1}: " + [
        "Haz un cumplido bonito a la persona de tu izquierda.",
        "Cuenta tu recuerdo favorito de la infancia en 30 segundos.",
        "Baila una canción de cuna por 15 segundos.",
        "Habla en tono de susurro por las próximas 2 rondas.",
        "Dibuja un corazón en una hoja y regálaselo a alguien.",
        "Canta la canción de una caricatura inocente.",
        "Imita a una mariposa volando por la habitación.",
        "Muestra una foto tierna de tu galería de fotos.",
        "Sonríe dulcemente a todos en la mesa durante 20 segundos.",
        "Di 3 cosas positivas sobre el jugador a tu derecha.",
        "Envía un emoji de carita feliz a tu último chat de WhatsApp.",
        "Haz un aplauso entusiasta a cada jugada de la ronda.",
        "Recita un verso bonito o poema sencillo.",
        "Haz como si soplaras una burbuja de jabón gigante.",
        "Di '¡Qué bonito es jugar!' con entusiasmo inocente.",
        "Haz una pose de abrazo virtual hacia el grupo.",
        "Ponte un sticker o sello gracioso en la mejilla.",
        "Imita el sonido de un pajarito cantando en la mañana.",
        "Di tu comida casera favorita y por qué te gusta.",
        "Haz como si fueras un osito de peluche abrazable."
    ][i % 20] + f" (Ref: {i+1})" for i in range(100)
]

# Write a comprehensive Python script to generate clean, diverse text lists without placeholders.
print("Building generator python script...")
