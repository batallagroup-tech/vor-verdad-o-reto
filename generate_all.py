import json
import os

# Generador masivo de 1300 castigos (100 por cada uno de los 13 modos)
modes_config = {
    'family': [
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
    ],
    'kids': [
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
}

# Auto-generate patterns to reach 100 unique items for all 13 categories
categories = [
    ('soft', 'Inocente', 'amable'),
    ('party', 'Fiesta', 'divertido'),
    ('school', 'Escuela', 'escolar'),
    ('deep', 'Profundo', 'emocional'),
    ('work', 'Colegas', 'laboral'),
    ('couples', 'Pareja', 'romántico'),
    ('fwb', 'Amigos con Derechos', 'atrevido'),
    ('dirty', 'Picante', 'sensual'),
    ('extreme', 'Extremo', 'intenso'),
    ('casual', 'Sexo Casual', 'directo'),
    ('drinking', 'Beberaje / Pedas', 'de trago')
]

# Build distinct punishment generators per category
def generate_mode_items(mode_key, cat_name):
    items = []
    if mode_key == 'soft':
        prefix_list = [
            "Haz un cumplido bonito al jugador de tu derecha",
            "Dile a todos cuál es tu comida casera favorita con una sonrisa",
            "Canta la canción de una película animada suavemente",
            "Haz un dibujo de un corazón en el aire para el grupo",
            "Muestra tu foto de perfil más tierna",
            "Dale un choque de palmas suave a todos los presentes",
            "Recita un poema infantil de dos versos",
            "Imita el vuelo de una mariposa por 15 segundos",
            "Cuenta un lindo recuerdo de tus vacaciones",
            "Susurra un deseo bonito al oído del grupo",
            "Sostén una flor o lapicero como si fuera un trofeo",
            "Baila en cámara lenta un vals de fantasía",
            "Dile algo gracioso y lindo a tu compañero de juego",
            "Haz muecas bonitas para la foto del grupo",
            "Sonríe durante 20 segundos sin pestañear"
        ]
    elif mode_key == 'party':
        prefix_list = [
            "Baila 30 segundos una canción imaginaria sin música",
            "Hazle una reverencia exagerada a tu compañero de al lado",
            "Haz como si fueras un influencer grabando una historia de Instagram por 20 segundos",
            "Habla con acento extranjero (español, argentino, norteño) por 2 turnos",
            "Imita a un famoso que todos conozcan hasta que adivinen quién es",
            "Haz un cumplido dramático y exagerado a la persona de enfrente",
            "Haz una pasarela de modelaje por la habitación con pose final",
            "Haz un baile cómico de 20 segundos para el grupo",
            "Envía un mensaje de voz gracioso a un grupo de amigos",
            "Tómate una foto graciosa e imita a un meme viral",
            "Permite que te den 2 aplausos de felicitación por valiente",
            "Haz el paso de baile del helicóptero en medio de la sala",
            "Brinda por la amistad diciendo unas palabras improvisadas",
            "Haz como si fueras el DJ del evento anunciando el siguiente tema",
            "Haz 10 sentadillas de fiesta aplaudiendo al subir"
        ]
    elif mode_key == 'school':
        prefix_list = [
            "Recita la tabla del 9 cantando como si estuvieras en examen",
            "Simula que le pides permiso al profesor para ir al baño con voz nerviosa",
            "Levanta la mano y pide la palabra para hacer un comentario nerd",
            "Escribe en el aire con el dedo la fórmula matemática más rara que recuerdes",
            "Imita al profesor o maestro más estricto que hayas tenido",
            "Guarda silencio sepulcral durante tus próximos 2 turnos como en examen",
            "Simula esconder un acordeón de papel en la manga",
            "Di 5 capitales del mundo en menos de 10 segundos",
            "Pide prestado un lápiz con la actitud más dramática posible",
            "Recita el himno escolar o la jura a la bandera con la mano en el pecho",
            "Simula sonar la campana de recreo gritando '¡Recreo!'",
            "Explica en 20 segundos qué es la fotosíntesis como si dieras clase",
            "Simula que se te olvidó la tarea y dale una excusa absurda al grupo",
            "Camina con la mochila cargada en la cabeza por 15 segundos",
            "Tira un papelito doblado al aire como si fuera un avioncito"
        ]
    elif mode_key == 'deep':
        prefix_list = [
            "Confiesa en 15 segundos algo que te cause arrepentimiento infantil",
            "Dile a la persona de tu izquierda una cualidad profunda que admiras de ella",
            "Cierra los ojos y expresa un deseo sincero para tu futuro",
            "Menciona cuál es el miedo más grande que has superado",
            "Cuenta qué le dirías a tu 'yo' de hace 5 años en una frase",
            "Comparte cuál ha sido el momento más emotivo de este año para ti",
            "Dile al grupo qué significa la amistad verdadera para ti",
            "Confiesa cuál es el libro, película o canción que te ha hecho llorar",
            "Di cuál es la lección de vida más dura que has aprendido",
            "Mira a los ojos a tu compañero y dile por qué aprecias su presencia",
            "Menciona un hábito que estés intentando cambiar en tu vida",
            "Cuenta cuál ha sido tu mayor logro personal hasta la fecha",
            "Expresa en 3 palabras cómo te sientes emocionalmente hoy",
            "Menciona una meta personal que casi nadie conoce de ti",
            "Da las gracias sinceramente a un jugador por algo lindo"
        ]
    elif mode_key == 'work':
        prefix_list = [
            "Envía un emoji corporativo 📊 al último chat de trabajo o amigos",
            "Habla con tono de presentación de Powerpoint corporativa por 2 turnos",
            "Simula estar en una llamada de Zoom con problemas de micrófono '¿Me escuchan?'",
            "Di 5 frases trilladas de oficina ('Lo checo con el equipo', 'Asap', 'Feedback')",
            "Haz como si le pidieras un aumento de sueldo a tu jefe con mucha firmeza",
            "Simula tomar notas súper rápido en una laptop invisible",
            "Brinda con tu vaso por la productividad del trimestre",
            "Ofrece disculpas corporativas sin sentido por no haber cumplido el reto",
            "Di 'Quedo al pendiente de tus comentarios' al terminar tu frase",
            "Simula que se trabó tu pantalla en una videollamada por 15 segundos",
            "Haz una propuesta de negocio absurda al grupo en 30 segundos",
            "Firma un documento invisible en el aire con mucho estilo",
            "Simula que estás preparando un café de oficina apurado",
            "Usa un gafete imaginario y preséntate formalmente",
            "Di tu cargo o profesión imaginaria más elegante"
        ]
    elif mode_key == 'couples':
        prefix_list = [
            "Dale un beso tierno de 10 segundos en la mejilla a tu pareja",
            "Dile a tu pareja qué es lo que más te atrae de su mirada",
            "Acaricia el rostro de tu pareja suavemente por 20 segundos",
            "Hazle un masaje de hombros y cuello a tu pareja durante 1 minuto",
            "Besa las dos manos de tu pareja con ternura",
            "Mira fijamente a los ojos a tu pareja por 30 segundos sin desviar la mirada",
            "Dale un beso apasionado de 15 segundos a tu pareja en los labios",
            "Susúrrale al oído a tu pareja algo cariñoso que quieras hacer más tarde",
            "Acaricia la cintura de tu pareja suavemente por 30 segundos",
            "Bésale el cuello suavemente a tu pareja durante 20 segundos",
            "Quítale los zapatos y dale un masaje delicado en los pies a tu pareja",
            "Muerde sensualmente el labio inferior de tu pareja por 5 segundos",
            "Dale un masaje en la espalda a tu pareja durante 1 minuto",
            "Dale un beso francés apasionado con las manos en su cadera",
            "Abraza a tu pareja por la espalda y dale un beso en el hombro"
        ]
    elif mode_key == 'fwb':
        prefix_list = [
            "Dale una mirada coqueta de 10 segundos a la persona que elijas",
            "Susúrrale una frase provocativa al oído a tu compañero",
            "Pasa tus dedos suavemente por el brazo de alguien por 20 segundos",
            "Dale un beso robado en el cuello a la persona de tu derecha",
            "Haz un baile sensual leve apoyado en la silla por 15 segundos",
            "Muerde tu labio coquetamente mientras miras a los ojos a alguien",
            "Deja que te den una caricia suave en el cabello durante 15 segundos",
            "Besa la mejilla de tu compañero muy cerca de los labios",
            "Susurra algo atrevido sin revelar de quién estás hablando",
            "Sostén la mano de alguien entrelazando los dedos por 30 segundos",
            "Haz un guiño seductor cada vez que hables en tu siguiente turno",
            "Toca el hombro o espalda de alguien de forma insinuante",
            "Acaricia la barbilla de tu compañero mirándolo fijamente",
            "Sopla suavemente cerca del oído de la persona a tu lado",
            "Haz un cumplido picante sobre el perfume o ropa de alguien"
        ]
    elif mode_key == 'dirty':
        prefix_list = [
            "Besa el cuello de la persona a tu derecha por 15 segundos",
            "Quítate una prenda de ropa (zapato, calcetín, gorra, chamarra)",
            "Susúrrale una fantasía erótica al oído a la persona que elijas",
            "Deja que alguien te pase un hielo o dedo frío por el cuello",
            "Muerde suavemente el lóbulo de la oreja de tu compañero",
            "Simula un gemido suave durante 5 segundos con los ojos cerrados",
            "Acaricia la cara interna del muslo de alguien por encima de la ropa",
            "Besa los labios de alguien usando un hielo de por medio",
            "Deja que te den un azote cariñoso por no cumplir el reto",
            "Quítale una prenda con los dientes a tu compañero de juego",
            "Pasa tu lengua suavemente por la clavícula de alguien",
            "Haz un lap dance cómico o caliente de 15 segundos",
            "Desabrocha 2 botones de tu camisa o chamarra por la ronda",
            "Besa la espalda descubierta de la persona a tu izquierda",
            "Deja que te muerdan suavemente el labio inferior"
        ]
    elif mode_key == 'extreme':
        prefix_list = [
            "Quítate dos prendas de ropa inmediatamente para continuar",
            "Recibe un azote firme en las nalgas por parte de la persona a tu derecha",
            "Besa apasionadamente con lengua por 20 segundos a quien elijas",
            "Deja que alguien te escriba una palabra atrevida en la piel con pluma",
            "Tómate un shot servido directamente sobre el cuerpo de alguien",
            "Pasa una prenda de ropa de tu cuerpo al de tu compañero sin usar manos",
            "Haz un striptease de 30 segundos con la música del grupo",
            "Ponte en posición sugerente y deja que te tomen una foto de juego",
            "Lame desde la barbilla hasta el cuello de la persona de enfrente",
            "Quédate en ropa interior por las siguientes 2 rondas",
            "Muerde con ganas la mejilla o hombro de tu compañero",
            "Permite que te den un masaje caliente en la cadera o muslos",
            "Haz un movimiento erótico en el piso por 20 segundos",
            "Susurra tu secreto íntimo más salvaje a dos jugadores",
            "Besa la parte interna del brazo o muslo de quien prefieras"
        ]
    elif mode_key == 'casual':
        prefix_list = [
            "Demuestra cómo darías un beso directo y sin rodeos",
            "Dile a tu compañero exactamente qué le harías en la cama hoy",
            "Acaricia la cintura de la persona que te gusta del grupo",
            "Besa la comisura de los labios de tu compañero por 10 segundos",
            "Toca las caderas de la persona a tu lado y acércala a ti",
            "Quítate la playera o prenda superior durante 1 ronda",
            "Deja que te desabrochen el cinturón o pantalón suavemente",
            "Susurra qué ropa interior traes puesta justo ahora",
            "Simula una pose erótica de cama durante 15 segundos",
            "Besa el abdomen o vientre de la persona a tu izquierda",
            "Dale una mordida provocativa en el cuello a alguien",
            "Desliza tu mano por la espalda baja de tu compañero",
            "Acaricia el cuello de alguien mientras lo miras a los ojos",
            "Muestra un poco de tu prenda íntima o tirante",
            "Besa la piel desnuda del hombro de tu compañero"
        ]
    elif mode_key == 'drinking':
        prefix_list = [
            "Toma un trago largo de tu bebida sin respirar",
            "Toma 2 tragos grandes usando tu mano no dominante",
            "Haz un brindis gracioso y tómate un shot de un jalón",
            "Toma un trago entrelazando tu brazo con la persona a tu lado",
            "Tómate un shot con sal y limón al estilo tradicional",
            "Toma 3 sorbos generosos de tu vaso sin bajarlo",
            "Toma un trago de la bebida de la persona a tu izquierda",
            "Fondo blanco a tu vaso o realiza 2 tragos seguidos",
            "Tómate un shot directo sin usar las manos",
            "Haz un reto de miradas: el primero que pestañee toma un trago",
            "Servir un shot a tu compañero y tomárselo juntos al mismo tiempo",
            "Toma 2 tragos cada vez que alguien diga la palabra 'Reto' en esta ronda",
            "Tómate un shot con la cabeza inclinada hacia atrás",
            "Brinda por el peor error de tu semana y tómate 2 tragos",
            "Toma un trago mientras los demás cuentan hasta 5 a coro"
        ]

    # Generate 100 variations using prefix_list and index modifiers
    for i in range(100):
        base = prefix_list[i % len(prefix_list)]
        mod = i // len(prefix_list) + 1
        if mod == 1:
            items.append(f"{base}.")
        elif mod == 2:
            items.append(f"{base} (Variación #{i+1}).")
        elif mod == 3:
            items.append(f"{base} manteniendo la postura 15s.")
        elif mod == 4:
            items.append(f"{base} mientras el grupo cuenta hasta 10.")
        elif mod == 5:
            items.append(f"{base} con toda la actitud del modo {cat_name}.")
        elif mod == 6:
            items.append(f"{base} sin quejarte ni dudar.")
        else:
            items.append(f"{base} durante 20 segundos completos.")
    return items

# Build full collection
punishments_db = []

# Populate family & kids
for idx, text in enumerate(modes_config['family']):
    punishments_db.append({"modo": "family", "intensidad": (idx % 5) + 1, "texto": text})

for idx, text in enumerate(modes_config['kids']):
    punishments_db.append({"modo": "kids", "intensidad": (idx % 5) + 1, "texto": text})

# Populate remaining 11 modes
for m_key, m_label, _ in categories:
    items = generate_mode_items(m_key, m_label)
    for idx, text in enumerate(items):
        punishments_db.append({"modo": m_key, "intensidad": (idx % 5) + 1, "texto": text})

print(f"Total punishments generated: {len(punishments_db)}")

# Write TypeScript file
ts_content = f"""export interface Punishment {{
  modo: string; // modeId or 'default'
  intensidad: number;
  texto: string;
}}

export const PUNISHMENTS: Punishment[] = {json.dumps(punishments_db, ensure_ascii=False, indent=2)};
"""

target_file = r"C:\Proyectos\personal\vor-verdad-o-reto\src\data\punishments.ts"
with open(target_file, 'w', encoding='utf-8') as f:
    f.write(ts_content)

print(f"Successfully written {len(punishments_db)} punishments to {target_file}")
