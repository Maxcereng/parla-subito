/* =====================================================================
   js/data.js — Concentrador modular (Semanas en js/weeks/ + Gramática + Lecturas + Memes)
   ===================================================================== */

import { S1_ITEMS } from "./weeks/s1.js";
import { S2_ITEMS } from "./weeks/s2.js";
import { S3_ITEMS } from "./weeks/s3.js";
import { S4_ITEMS } from "./weeks/s4.js";
import { S5_ITEMS } from "./weeks/s5.js";
import { S6_ITEMS } from "./weeks/s6.js";
import { S7_ITEMS } from "./weeks/s7.js";
import { S8_ITEMS } from "./weeks/s8.js";
import { S9_ITEMS } from "./weeks/s9.js";
import { S10_ITEMS } from "./weeks/s10.js";

export const WEEKS_PLAN = [
  { id: "S1", level: "N1", title: "Saludos, cortesía y números", desc: "Romper el hielo, cuentas, precios y primeras reacciones" },
  { id: "S2", level: "N1", title: "Ubicación, tiempo y essere/avere", desc: "Direcciones, horarios, tener/ser y frases base" },
  { id: "S3", level: "N2", title: "Verbos de movimiento y conectores", desc: "Andare, fare, volere, potere y falsos amigos clave" },
  { id: "S4", level: "N2", title: "Bar, antro, shots, cigarro y música", desc: "Pedir tragos, shots, encendedor, bailar y pista" },
  { id: "S5", level: "N2", title: "Fútbol real y jerga de cancha", desc: "Partita, rigore, fuorigioco, reclamos y celebración" },
  { id: "S6", level: "N3", title: "Universidad, chisme y memes", desc: "Esame, appunti, pettegolezzo, meme, sbatti y figuraccia" },
  { id: "S7", level: "N3", title: "Partículas comodín: Ci y Ne", desc: "Ci sta, ci sto, ne voglio due, non ci posso credere" },
  { id: "S8", level: "N4", title: "Pasado próximo y verbos -isc-", desc: "Ho fatto, sono andato, capisco, finisco en plática real" },
  { id: "S9", level: "N4", title: "Falsos amigos y pronunciación fina", desc: "Dobles consonantes, C/G/H/GN/GLI y trampas del español" },
  { id: "S10", level: "N5", title: "Fluidez total: calle, fiesta y cancha", desc: "Modismos avanzados, ironía y reto social completo" }
];

export const SUBLEVELS_META = [
  { id: "N1", label: "N1 · Vocabulario y oído", desc: "Palabras clave y frases directas" },
  { id: "N2", label: "N2 · Contexto social", desc: "Reacciones reales en la calle, bar o cancha" },
  { id: "N3", label: "N3 · Oído y mecánica", desc: "Desafíos de audio y reglas del idioma" },
  { id: "N4", label: "N4 · Armar oraciones", desc: "Ordena las palabras y conjuga sin pistas" },
  { id: "N5", label: "N5 · Jefe de Semana", desc: "Reto mixto rápido de toda la semana" }
];

export const BADGES_CATALOG = [
  { id: "first_che_gol", icon: "⚽", title: "Primer Che gol!", desc: "Acierta tu primera frase de fútbol en cancha" },
  { id: "streak_7", icon: "🔥", title: "Racha de 7", desc: "Mantén 7 días seguidos practicando" },
  { id: "boss_s5", icon: "🛡️", title: "Sobreviví al jefe S5", desc: "Completa los 5 niveles de la Semana 5" },
  { id: "no_bestemmia", icon: "😇", title: "No usé la bestemmia", desc: "Completa el módulo Parolacce con sustitutos seguros" },
  { id: "street_spy", icon: "👂", title: "Oído de calle", desc: "Guarda 3 frases reales oídas con amigos" },
  { id: "boss_s10", icon: "👑", title: "Jefe Final Social", desc: "Completa las 10 semanas (50 niveles)" }
];

export const GRAMMAR_MODULES = [
  {
    id: "gram_pron",
    tag: "Mecánica 1 · Sonido",
    title: "Código de Pronunciación: C, G, H, GN y GLI",
    summary: "El italiano se lee exactamente como se escribe si dominas 4 interruptores.",
    rules: [
      "C / G + E, I suenan suaves: 'cena' (chena), 'giro' (yiro), 'ci sta' (chi sta).",
      "La H es un escudo duro: mete una H después de C o G para que suene fuerte: 'che' (ke), 'chi' (ki), 'spaghetti' (espagueti).",
      "GN suena como Ñ ('bagno' = baño, 'gnocchi' = ñoquis) y GLI suena como LL suave ('maglia' = malia, 'figlio' = filio).",
      "Las consonantes dobles se alargan medio segundo y cambian el sentido: 'pala' (pala) vs 'palla' (balón), 'note' (notas) vs 'notte' (noche)."
    ],
    drills: [
      {
        prompt: "Transforma el sonido suave a duro: ¿Cómo escribes '¿Quién es?' (sonido 'ki è')?",
        speak: "Chi è?", phonetic: "KI è",
        targetTokens: ["Chi", "è"], extraTokens: ["Ci", "Che"],
        note: "Con H ('Chi') suena 'ki' (quién). Sin H ('Ci') suena 'chi' (nos/ahí)."
      },
      {
        prompt: "Arma la frase marcando GN y GLI: 'Me pongo la playera y voy al baño'",
        speak: "Metto la maglia e vado in bagno", phonetic: "MET-to la MA-lia e VA-do in BA-ño",
        targetTokens: ["Metto", "la", "maglia", "e", "vado", "in", "bagno"], extraTokens: ["malia", "baño"],
        note: "'maglia' (gli = ll) y 'bagno' (gn = ñ)."
      }
    ]
  },
  {
    id: "gram_prep",
    tag: "Mecánica 2 · Fusión",
    title: "Cámara de Fusión: Preposiciones + Artículos",
    summary: "En español solo fusionas 'al' y 'del'. En italiano se fusionan casi todas.",
    rules: [
      "A + il = AL ('Vado al bar'), A + la = ALLA ('Alla salute!'), A + i = AI ('Ai ragazzi').",
      "IN + il = NEL ('Nel locale' = en el club), IN + la = NELLA ('Nella borsa'), IN + i = NEI.",
      "DI + il = DEL ('Il prezzo del biglietto'), DI + la = DELLA ('La fine della partita').",
      "SU + il = SUL ('Sul tavolo' = sobre la mesa), SU + la = SULLA ('Sulla pista' = en la pista)."
    ],
    drills: [
      {
        prompt: "Fusiona (in + il = nel): 'Hay mucha gente en el club esta noche'",
        speak: "C'è tanta gente nel locale stasera", phonetic: "chè TAN-ta YEN-te nel lo-KA-le sta-SE-ra",
        targetTokens: ["C'è", "tanta", "gente", "nel", "locale", "stasera"], extraTokens: ["in il", "sul"],
        note: "'in + il' siempre se fusiona en 'nel'."
      },
      {
        prompt: "Fusiona (su + la = sulla): 'El encendedor está sobre la mesa'",
        speak: "L'accendino è sulla tavola", phonetic: "lat-chen-DI-no è SUL-la TA-vo-la",
        targetTokens: ["L'accendino", "è", "sulla", "tavola"], extraTokens: ["su la", "della"],
        note: "'su + la' se fusiona en 'sulla'."
      }
    ]
  },
  {
    id: "gram_cine",
    tag: "Mecánica 3 · Comodines",
    title: "Las Partículas Comodín: CI vs NE",
    summary: "El secreto para sonar italiano nativo y dejar de repetir sustantivos.",
    rules: [
      "CI = 'ahí / en eso / con eso'. Reemplaza un lugar o un plan: 'Vado a Roma' → 'Ci vado domani' (Voy allá mañana).",
      "Por eso existen 'Ci sta!' (cabe en eso = me late), 'Ci sto!' (estoy en eso = le entro), 'Ci vediamo' (nos vemos ahí).",
      "NE = 'de eso / unos cuantos'. Se usa siempre que dices una cantidad: 'Quanti shot vuoi?' → 'Ne voglio due' (De esos quiero dos).",
      "También en 'Che ne so?' (¿Qué sé yo de eso?) y 'Non ne posso più' (Ya no aguanto más de esto)."
    ],
    drills: [
      {
        prompt: "Usa NE para responder con cantidad: '¿Cigarros? De esos tengo tres'",
        speak: "Sigarette? Ne ho tre", phonetic: "si-ga-RET-te? ne HO TRE",
        targetTokens: ["Sigarette?", "Ne", "ho", "tre"], extraTokens: ["Ci", "hanno"],
        note: "Siempre que cuentas cuántos tienes/quieres de algo mencionado, va 'Ne'."
      },
      {
        prompt: "Usa CI para reemplazar el lugar: '¿Vas al antro? Sí, voy ahí a medianoche'",
        speak: "Sì ci vado a mezzanotte", phonetic: "SÌ chi VA-do a med-dza-NOT-te",
        targetTokens: ["Sì", "ci", "vado", "a", "mezzanotte"], extraTokens: ["ne", "ando"],
        note: "'Ci' reemplaza 'in discoteca / al locale'."
      }
    ]
  },
  {
    id: "gram_isc",
    tag: "Mecánica 4 · Verbos",
    title: "Los Verbos con Escudo -ISC- (Capire, Finire, Preferire)",
    summary: "Un grupo enorme de verbos en -IRE mete '-isc-' en 4 personas.",
    rules: [
      "Aplica a: capire (entender), finire (terminar), preferire (preferir), pulire (limpiar), spedire (enviar).",
      "Singular + Ellos llevan -ISC-: io capisco, tu capisci, lui capisce, loro capiscono.",
      "Nosotros y Ustedes NO llevan -ISC-: noi capiamo, voi capite.",
      "Ejemplo de calle: 'Non capisco niente!' (¡No entiendo nada!) vs 'Capiamo tutto' (Entendemos todo)."
    ],
    drills: [
      {
        prompt: "Conjuga 'capire' para ti: 'Disculpa, no entiendo cuando hablas rápido'",
        speak: "Scusa non capisco quando parli veloce", phonetic: "SKU-za non ka-PIS-ko KUAN-do PAR-li ve-LO-che",
        targetTokens: ["Scusa", "non", "capisco", "quando", "parli", "veloce"], extraTokens: ["capo", "capiamo"],
        note: "Io capisco (con -isc-)."
      },
      {
        prompt: "Conjuga 'finire' para nosotros: 'Terminamos el partido y vamos al bar'",
        speak: "Finiamo la partita e andiamo al bar", phonetic: "fi-NIA-mo la par-TI-ta e an-DIA-mo al bar",
        targetTokens: ["Finiamo", "la", "partita", "e", "andiamo", "al", "bar"], extraTokens: ["Finischiamo", "Vado"],
        note: "En 'noi' desaparece el -isc-: 'Finiamo'."
      }
    ]
  },
  {
    id: "gram_passato",
    tag: "Mecánica 5 · Pasado",
    title: "El Pasado Real: AVERE vs ESSERE (Passato Prossimo)",
    summary: "En la calle casi nunca se usa el pretérito simple; todo va compuesto.",
    rules: [
      "Fórmula: [Avere o Essere en presente] + [Participio: -ato / -uto / -ito].",
      "Usa ESSERE con movimiento o cambio (andare, venire, uscire, tornare, arrivare, stare) y concuerda género/número: 'Sono andato' (hombre) / 'Siamo andati' (grupo).",
      "Usa AVERE para casi todo lo demás (mangiare, bere, fare, vedere, giocare): 'Ho bevuto due birre' (Tomé dos cervezas).",
      "Participios irregulares top: fare → fatto, dire → detto, vedere → visto, bere → bevuto, prendere → preso."
    ],
    drills: [
      {
        prompt: "Pasa a pasado con ESSERE: 'Ayer fuimos al antro todos juntos'",
        speak: "Ieri siamo andati in discoteca tutti insieme", phonetic: "IE-ri SIA-mo an-DA-ti in dis-ko-TE-ka TUT-ti in-SIE-me",
        targetTokens: ["Ieri", "siamo", "andati", "in", "discoteca", "tutti", "insieme"], extraTokens: ["abbiamo", "andato"],
        note: "Movimiento con 'noi' → 'siamo andati' (termina en -i por plural)."
      },
      {
        prompt: "Pasa a pasado con AVERE: '¿Viste qué golazo metió?'",
        speak: "Hai visto che gol ha fatto?", phonetic: "hai VIS-to ke GOL ha FAT-to",
        targetTokens: ["Hai", "visto", "che", "gol", "ha", "fatto?"], extraTokens: ["Sei", "veduto"],
        note: "Vedere → 'hai visto'; fare → 'ha fatto'."
      }
    ]
  }
];

export const READINGS_BANK = [
  {
    id: "read_chat_fiesta",
    tag: "💬 Chat de WhatsApp · Viernes 22:30",
    title: "Armando la salida al antro",
    glossary: {
      "che si fa": "¿qué se hace?",
      "ci sto": "le entro / va",
      locale: "club / antro",
      cicchetti: "shots",
      accendino: "encendedor"
    },
    messages: [
      { sender: "Marco", side: "left", text: "Raga, allora che si fa stasera? Restiamo in centro o andiamo in discoteca?" },
      { sender: "Giulia", side: "left", text: "Dai, andiamo al locale nuovo vicino alla stazione! C'è un DJ set figo e fino a mezzanotte si entra gratis." },
      { sender: "Tu (Max)", side: "right", text: "Ci sto! Però arrivo verso le undici e mezza, non voglio fare figuracce arrivando tardi." },
      { sender: "Marco", side: "left", text: "Tranquillo, ti aspettiamo fuori. Portati un accendino che il mio è scarico e ci prendiamo due cicchetti appena entriamo!" }
    ],
    questions: [
      {
        prompt: "¿Por qué Giulia propone ir al club nuevo antes de medianoche?",
        options: ["Porque hasta las 12 se entra gratis y hay buen DJ", "Porque cierra a las 12", "Porque regalan comida", "Porque está al lado de la cancha"],
        optionNotes: [
          "¡Exacto! 'Fino a mezzanotte si entra gratis' significa que hasta medianoche la entrada es libre.",
          "Incorrecto: a medianoche apenas empieza lo bueno y se acaba la entrada gratis.",
          "Incorrecto: no menciona comida, habla de un 'DJ set figo' (chido).",
          "Incorrecto: dice 'vicino alla stazione' (cerca de la estación)."
        ],
        answer: 0
      },
      {
        prompt: "¿Qué le pide Marco que lleve porque el suyo ya no sirve ('è scarico')?",
        options: ["Un encendedor", "Un balón", "Los apuntes", "Efectivo"],
        optionNotes: [
          "¡Correcto! 'Portati un accendino che il mio è scarico' = tráete un encendedor que el mío se quedó sin gas.",
          "Incorrecto: van de fiesta, no a jugar.",
          "Incorrecto: 'appunti' son apuntes de clase.",
          "Incorrecto: 'contanti' es efectivo; aquí pide un 'accendino'."
        ],
        answer: 0
      },
      {
        prompt: "¿Qué van a pedir apenas entren al lugar?",
        options: ["Dos shots ('due cicchetti')", "Dos cafés sin azúcar", "La cuenta", "Una pizza para llevar"],
        optionNotes: [
          "¡Así es! 'Ci prendiamo due cicchetti' = nos echamos dos shots.",
          "Incorrecto: en el antro van por shots, no por café.",
          "Incorrecto: apenas van entrando.",
          "Incorrecto: no mencionan pizza en este chat."
        ],
        answer: 0
      }
    ]
  },
  {
    id: "read_cronica_partido",
    tag: "⚽ Crónica exprés · Liga Universitaria",
    title: "Empate agónico en el minuto 90",
    glossary: {
      partitaccia: "partido malísimo / durísimo",
      sotto: "abajo en el marcador",
      rigore: "penal",
      portiere: "portero",
      pareggio: "empate",
      "che sfiga": "¡qué mala suerte!"
    },
    messages: [
      { sender: "Crónica", side: "left", text: "Che partitaccia ieri sera! Nel primo tempo siamo andati sotto di due gol perché abbiamo sbagliato troppi passaggi." },
      { sender: "Crónica", side: "left", text: "Nella ripresa però abbiamo cambiato ritmo: al settantesimo Luca ha segnato un golazo all'incrocio!" },
      { sender: "Crónica", side: "left", text: "All'ultimo minuto l'arbitro ci ha dato un calcio di rigore. Il loro portiere ha toccato la palla, ma è entrata lo stesso: pareggio 2-2!" },
      { sender: "Marco", side: "right", text: "Mamma mia che ansia! Peccato per il palo nel finale, altrimenti vincevamo 3-2. Che sfiga!" }
    ],
    questions: [
      {
        prompt: "¿Cómo terminó el primer tiempo para el equipo?",
        options: ["Perdiendo por dos goles ('sotto di due gol')", "Ganando 2-0", "Empatados sin goles", "Suspendido por lluvia"],
        optionNotes: [
          "¡Correcto! 'Siamo andati sotto di due gol' significa que iban abajo por dos goles.",
          "Incorrecto: iban perdiendo, no ganando.",
          "Incorrecto: el empate 2-2 llegó hasta el minuto 90.",
          "Incorrecto: no hubo lluvia."
        ],
        answer: 0
      },
      {
        prompt: "¿Cómo cayó el gol del empate 2-2 en el último minuto?",
        options: ["De penal ('calcio di rigore'), aunque el portero la tocó", "De tiro libre directo", "Autogol del defensa", "De cabeza en un córner"],
        optionNotes: [
          "¡Exacto! El árbitro marcó 'calcio di rigore' y el balón entró pese al roce del 'portiere'.",
          "Incorrecto: fue penal, no tiro libre.",
          "Incorrecto: lo cobraron ellos de penal.",
          "Incorrecto: no fue en tiro de esquina."
        ],
        answer: 0
      },
      {
        prompt: "¿Por qué Marco dice al final 'Che sfiga!'?",
        options: ["Porque pegaron un balón en el poste al final y pudieron ganar 3-2", "Porque perdieron el partido", "Porque expulsaron al portero", "Porque se perdió su mochila"],
        optionNotes: [
          "¡Bien leído! 'Peccato per il palo nel finale' = lástima por el poste al final.",
          "Incorrecto: empataron 2-2.",
          "Incorrecto: no hubo expulsados.",
          "Incorrecto: habla del balón al poste."
        ],
        answer: 0
      }
    ]
  },
  {
    id: "read_chat_chisme",
    tag: "🤫 Chat · Domingo por la tarde",
    title: "El chisme del sábado y el meme del grupo",
    glossary: {
      pettegolezzo: "chisme",
      limonando: "besándose / fajando",
      figuraccia: "oso / papelón",
      "mi fa morire": "me mata de risa",
      sbatti: "flojera / hueva"
    },
    messages: [
      { sender: "Sara", side: "left", text: "Raga, avete visto il meme che ha mandato Leo sul gruppo? Mi fa morire!" },
      { sender: "Tu (Max)", side: "right", text: "Sì ahaha! Ma poi com'è finita ieri sera? Ho sentito un pettegolezzo assurdo..." },
      { sender: "Sara", side: "left", text: "Non ci puoi credere: Matteo e Chiara stavano limonando davanti all'entrata e proprio in quel momento è uscito il professore di economia!" },
      { sender: "Tu (Max)", side: "right", text: "Nooo, che figuraccia! Domani in aula sarà un drama totale. Che sbatti andare a lezione alle otto!" }
    ],
    questions: [
      {
        prompt: "¿Qué pasó afuera de la entrada que provocó tanta pena?",
        options: ["Matteo y Chiara se estaban besando justo cuando salió su profesor", "Se pelearon con el guardia", "Perdieron las llaves del coche", "Se cayó la mesa de bebidas"],
        optionNotes: [
          "¡Exacto! 'Stavano limonando... è uscito il professore' = estaban fajando cuando salió el profe.",
          "Incorrecto: no hubo pelea.",
          "Incorrecto: no menciona llaves.",
          "Incorrecto: no se cayó ninguna mesa."
        ],
        answer: 0
      },
      {
        prompt: "¿Qué significa la reacción 'Che figuraccia!'?",
        options: ["¡Qué oso / qué papelón!", "¡Qué buena figura!", "¡Qué suerte!", "¡Qué buena idea!"],
        optionNotes: [
          "¡Correcto! 'Fare una figuraccia' es hacer el ridículo o pasar mucha pena.",
          "Incorrecto: es un falso amigo; no habla de físico sino de vergüenza.",
          "Incorrecto: mala suerte sería 'Che sfiga!'.",
          "Incorrecto: es una situación vergonzosa."
        ],
        answer: 0
      }
    ]
  }
];

export const MEMES_HUMOR_BANK = [
  {
    id: "meme_01",
    badge: "🍝 Drama Culinario",
    memeTop: "YO: *Parto los espaguetis a la mitad antes de echarlos al agua*",
    memeBottom: "MI AMIGO ITALIANO: *Llama a los Carabinieri*",
    punchlineIt: "Ma sei pazzo?! Non si spezzano gli spaghetti!",
    speak: "Ma sei pazzo?! Non si spezzano gli spaghetti!",
    explanation: "En Italia romper la pasta larga o ponerle piña a la pizza activa el modo drama teatral. Si quieres bromear con ellos, diles 'Tranquillo, stavo scherzando!' (Tranquilo, estaba bromeando)."
  },
  {
    id: "meme_02",
    badge: "😩 Sarcasmo Clásico",
    memeTop: "Llegas corriendo bajo la lluvia y el tren cierra las puertas en tu cara:",
    memeBottom: "✨ MAI UNA GIOIA ✨",
    punchlineIt: "Mai una gioia, proprio mai!",
    speak: "Mai una gioia!",
    explanation: "'Mai una gioia' (Ni una alegría / ni una buena) es el meme-frase #1 de los jóvenes italianos cuando todo sale ligeramente mal. Úsalo con tono dramático cuando fallas un tiro fácil."
  },
  {
    id: "meme_03",
    badge: "☕ Regla no escrita",
    memeTop: "Pides un cappuccino a las 4 de la tarde después de comer pasta:",
    memeBottom: "EL MESERO: *Te mira como si hubieras cometido un crimen*",
    punchlineIt: "Un cappuccino dopo pranzo?! Ma dai!",
    speak: "Un cappuccino dopo pranzo?!",
    explanation: "Para los italianos la leche caliente es solo de desayuno (hasta las 11 AM). Después de comer o cenar siempre piden 'Un caffè' (espresso solo) o 'Un caffè macchiato'."
  },
  {
    id: "meme_04",
    badge: "🤌 El gesto universal",
    memeTop: "Cuando alguien dice una tontería o llega 40 minutos tarde:",
    memeBottom: "🤌 MA CHE STAI DICENDO?! 🤌",
    punchlineIt: "Ma che cosa stai dicendo?!",
    speak: "Ma che cosa stai dicendo?",
    explanation: "La mano en piña moviéndose hacia ti no significa 'comida' ni 'dinero': significa '¿Pero qué estás diciendo? / ¿Qué onda contigo?'. Es el signo de interrogación físico."
  }
];

const PAROLACCE_ITEMS = [
  { id: "par_01", level: "PAROLACCE", week: "S5", subLevel: "N1", topic: "parolacce", type: "mcq", skill: "comprension", modes: ["parolacce"], isVulgar: true, prompt: "En la cancha un rival falla un gol solo y grita 'Cazzo!'. ¿Qué expresó y qué sustituto seguro usas tú?", speak: "Cavolo! Che sfiga!", phonetic: "KA-vo-lo! ke SFI-ga", options: ["Expresó rabia/frustración; tú dices 'Cavolo!' o 'Porca miseria!'", "Te insultó a ti; tú respondes 'Grazie'", "Pidió cambio; tú dices 'Va bene'", "Celebró el gol; tú dices 'Grande!'"], optionNotes: ["¡Exacto! 'Cazzo' es interjección de enojo; tus sustitutos seguros son 'Cavolo!' o 'Mannaggia!'.", "Incorrecto: no es un insulto dirigido a ti.", "Incorrecto: no pide cambio.", "Incorrecto: es frustración por fallar."], answer: 0, note: "Usa 'Cavolo!' o 'Mannaggia!'." },
  { id: "par_02", level: "PAROLACCE", week: "S5", subLevel: "N1", topic: "parolacce", type: "mcq", skill: "comprension", modes: ["parolacce"], isVulgar: true, prompt: "Un compañero dice 'Che palle, piove!'. ¿Qué quiere decir?", speak: "Che palle!", phonetic: "ke PAL-le", glossary: { piove: "llueve" }, options: ["¡Qué flojera / qué fastidio, está lloviendo!", "¡Qué buenos balones!", "¡Qué emoción!", "¡Vamos a jugar!"], optionNotes: ["¡Bien! 'Che palle' = qué hueva / fastidio (versión limpia: 'Che noia!').", "Falso amigo: aquí no habla de balones.", "Incorrecto: expresa fastidio.", "Incorrecto: se queja de la lluvia."], answer: 0, note: "Versión limpia: 'Che noia!'." },
  { id: "par_03", level: "PAROLACCE", week: "S5", subLevel: "N1", topic: "parolacce", type: "mcq", skill: "comprension", modes: ["parolacce"], isVulgar: true, prompt: "Alguien te grita 'Che cazzo fai?!'. ¿Qué te reclama?", speak: "Ma dai, che fai?!", phonetic: "ma DAI, ke FAI", options: ["'¿Qué demonios haces?!' (reclamo por una jugada)", "'¿Cómo te llamas?'", "'¿Quieres agua?'", "'¡Buen pase!'"], optionNotes: ["¡Exacto! Reclamo fuerte; tú puedes decir 'Ma dai, che fai?!' sin grosería.", "Incorrecto: nombre es 'Come ti chiami?'.", "Incorrecto: agua es 'acqua'.", "Incorrecto: es un reclamo."], answer: 0, note: "Versión limpia: 'Ma dai, che fai?!'." },
  { id: "par_04", level: "PAROLACCE", week: "S5", subLevel: "N1", topic: "parolacce", type: "mcq", skill: "comprension", modes: ["parolacce"], isVulgar: true, prompt: "Si escuchas 'Non rompere!', ¿qué te piden?", speak: "Non rompere!", phonetic: "non ROM-pe-re", options: ["Que no molestes / no estés fregando", "Que no rompas el balón", "Que corras más rápido", "Que pases la pelota"], optionNotes: ["¡Correcto! Corto de 'non rompere le palle' = no molestes.", "Incorrecto: no habla del balón.", "Incorrecto: correr es 'correre'.", "Incorrecto: pasar es 'passare'."], answer: 0, note: "'Non rompere!' = no molestes." },
  { id: "par_05", level: "PAROLACCE", week: "S5", subLevel: "N1", topic: "parolacce", type: "mcq", skill: "produccion", modes: ["parolacce", "cancha"], isVulgar: false, prompt: "Sustituto seguro: fallas un pase fácil y quieres soltar una exclamación apta para todo público:", speak: "Mannaggia! Porca miseria!", phonetic: "man-NAD-ya! POR-ka mi-ZE-ria", options: ["Mannaggia! / Porca miseria!", "Buonasera!", "Figurati!", "In bocca al lupo!"], optionNotes: ["¡Eso! Suenan 100% italianos y cero ofensivos.", "Eso es un saludo de noche.", "Eso significa 'de nada'.", "Eso desea buena suerte."], answer: 0, note: "'Mannaggia!' es seguro en cualquier lugar." },
  { id: "par_06", level: "PAROLACCE", week: "S5", subLevel: "N1", topic: "parolacce", type: "mcq", skill: "produccion", modes: ["parolacce", "cancha"], isVulgar: false, prompt: "El árbitro marca una falta dudosa y protestas con un clásico seguro:", speak: "Ma dai! Non vale!", phonetic: "ma DAI! non VA-le", options: ["Ma dai! Non vale!", "Caspita, grazie!", "A domani!", "Meno male!"], optionNotes: ["¡Bien! 'Ma dai! Non vale!' = ¡no manches, no se vale!", "Eso da las gracias.", "Eso dice hasta mañana.", "Eso dice menos mal."], answer: 0, note: "'Non vale!' = ¡no se vale!" },
  { id: "par_07", level: "PAROLACCE", week: "S5", subLevel: "N1", topic: "parolacce", type: "mcq", skill: "comprension", modes: ["parolacce"], isVulgar: true, prompt: "Si en una pelea alguien dice 'Vaffanculo / Fanculo', ¿qué nivel de grosería es?", speak: "Ma dai, lascia stare!", phonetic: "LA-sha STA-re", options: ["Insulto directo ('vete a la mierda'); tú nunca lo uses con amigos", "Un saludo amable", "Una felicitación", "Pedir tiempo fuera"], optionNotes: ["¡Exacto! Comprenderlo evita líos; tú usa 'Lascia stare!' (déjalo así).", "Incorrecto: es insulto fuerte.", "Incorrecto: es ofensivo.", "Incorrecto: no pide tiempo fuera."], answer: 0, note: "Sustituto seguro: 'Lascia stare!'." },
  { id: "par_08", level: "PAROLACCE", week: "S5", subLevel: "N1", topic: "parolacce", type: "mcq", skill: "comprension", modes: ["parolacce"], isVulgar: true, prompt: "Oyes 'Che stronzo' o 'Che coglione' tras una entrada sucia. ¿Qué significa?", speak: "Che fallaccio, non si fa!", phonetic: "non si FA", options: ["'Qué cabrón / qué idiota' (insulto fuerte)", "'Qué buen árbitro'", "'Qué buen gol'", "'Qué buena jugada'"], optionNotes: ["¡Correcto! Ambos son insultos fuertes; en cancha basta decir 'Che fallaccio!'.", "Incorrecto: es un insulto.", "Incorrecto: no celebra gol.", "Incorrecto: critica la falta."], answer: 0, note: "En la cancha usa 'Che fallaccio!'." }
];

export const ITEMS_BANK = [
  ...S1_ITEMS,
  ...S2_ITEMS,
  ...S3_ITEMS,
  ...S4_ITEMS,
  ...S5_ITEMS,
  ...S6_ITEMS,
  ...S7_ITEMS,
  ...S8_ITEMS,
  ...S9_ITEMS,
  ...S10_ITEMS,
  ...PAROLACCE_ITEMS
];
