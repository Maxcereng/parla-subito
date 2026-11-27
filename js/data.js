/* =====================================================================
   js/data.js — Banco completo (N1, N2, N3, Parolacce + Escenas Ordenar/Conjugar)
   ===================================================================== */

export const WEEKS_PLAN = [
  { id: "S1", level: "N1", title: "Saludos, cortesía y números", desc: "Romper el hielo, pedir la cuenta y precios" },
  { id: "S2", level: "N1", title: "Preguntas, direcciones y essere/avere", desc: "Ubicar el baño, preguntar cuánto cuesta" },
  { id: "S3", level: "N1", title: "Verbos clave, conectores y falsos amigos", desc: "Andare, fare, volere + cuidado con burro/largo" },
  { id: "S4", level: "N2", title: "Bar, restaurante y salida de noche", desc: "Pedir cerveza, brindar y despedirse" },
  { id: "S5", level: "N2", title: "Fútbol básico + groserías (comprensión)", desc: "Partita, rigore, fuorigioco + sustitutos seguros" },
  { id: "S6", level: "N2", title: "Vida de estudiantes y universidad", desc: "Esame, appunti, mensa, salto lezione" },
  { id: "S7", level: "N3", title: "Jerga avanzada y fútbol caliente", desc: "Mica, figurati, che gol!, che sfiga!" },
  { id: "S8", level: "N3", title: "Falsos amigos y pronunciación fina", desc: "Dobles consonantes y sonidos C/G" },
  { id: "S9", level: "N3", title: "Conversación fluida y frases hechas", desc: "In bocca al lupo, non vedo l'ora, ci sto" },
  { id: "S10", level: "N3", title: "Consolidación + Jefe Final Social", desc: "Reto completo de cancha, bar y amigos" }
];

export const BADGES_CATALOG = [
  { id: "first_che_gol", icon: "⚽", title: "Primer Che gol!", desc: "Acierta tu primera frase de fútbol en cancha" },
  { id: "streak_7", icon: "🔥", title: "Racha de 7", desc: "Mantén 7 días seguidos practicando" },
  { id: "boss_s5", icon: "🛡️", title: "Sobreviví al jefe S5", desc: "Supera la Semana 5 (fútbol y cancha) con ≥ 80%" },
  { id: "no_bestemmia", icon: "😇", title: "No usé la bestemmia", desc: "Completa el módulo Parolacce con sustitutos seguros" },
  { id: "street_spy", icon: "👂", title: "Oído de calle", desc: "Guarda 3 frases reales oídas con amigos" },
  { id: "boss_s10", icon: "👑", title: "Jefe Final Social", desc: "Completa las 10 semanas de Parla Subito" }
];

export const ITEMS_BANK = [
  // =====================================================================
  // NIVEL N1: SOPRAVVIVENZA (S1 - S3)
  // =====================================================================
  { id: "n1_01", level: "N1", week: "S1", topic: "saludos", type: "context", skill: "produccion", modes: ["normal", "noche"], prompt: "Llegas a cenar con tus amigos italianos a las 8 PM. ¿Qué dices?", speak: "Buonasera raga, tutto bene?", phonetic: "buo-na-SE-ra RA-ga", glossary: { raga: "chavos / banda (corto de ragazzi)", "tutto bene": "¿todo bien?" }, options: ["Buonasera raga!", "Buongiorno!", "Arrivederci!", "Prego!"], answer: 0, note: "Después de las 5-6 PM ya se usa 'Buonasera'." },
  { id: "n1_02", level: "N1", week: "S1", topic: "cortesia", type: "mcq", skill: "comprension", modes: ["normal", "noche"], prompt: "Le dices 'Grazie mille!' al mesero y te responde 'Figurati!'. ¿Qué quiso decir?", speak: "Figurati!", phonetic: "fi-GU-ra-ti", glossary: { "grazie mille": "mil gracias" }, options: ["No hay de qué / ni lo menciones", "Fíjate bien", "Son mil euros", "Perdón"], answer: 0, note: "Falso amigo: 'Figurati' significa 'de nada / cómo crees'." },
  { id: "n1_03", level: "N1", week: "S1", topic: "numeros", type: "translate", skill: "comprension", modes: ["normal", "noche"], prompt: "El bartender te dice: 'Sono quindici euro'. ¿Cuánto es?", speak: "Sono quindici euro", phonetic: "SO-no KUIN-di-chi EU-ro", glossary: { sono: "son", quindici: "15" }, options: ["15 euros", "50 euros", "5 euros", "14 euros"], answer: 0, note: "15 = quindici ('kuíndichi'), 50 = cinquanta." },
  { id: "n1_04", level: "N1", week: "S1", topic: "saludos", type: "context", skill: "produccion", modes: ["normal", "cancha"], prompt: "Te despides después de jugar fútbol y los ves mañana. ¿Qué sueltas?", speak: "A domani, ciao!", phonetic: "a do-MA-ni, CHAO", glossary: { domani: "mañana" }, options: ["A domani!", "Buonanotte!", "Scusa tanto", "Magari"], answer: 0, note: "'A domani' = hasta mañana. 'A dopo' = nos vemos al rato." },
  { id: "n1_05", level: "N1", week: "S1", topic: "cortesia", type: "context", skill: "produccion", modes: ["normal", "noche"], prompt: "Pides la cuenta al mesero después de cenar con tus amigos:", speak: "Il conto, per favore", phonetic: "il KON-to, per fa-VO-re", glossary: { "il conto": "la cuenta", "per favore": "por favor" }, options: ["Il conto, per favore", "Il denaro, grazie", "Il prezzo, prego", "Quanto sei?"], answer: 0, note: "'Il conto' = la cuenta; 'il prezzo' = el precio." },
  { id: "n1_06", level: "N1", week: "S1", topic: "numeros", type: "mcq", skill: "comprension", modes: ["normal", "noche"], prompt: "La cancha cuesta 'quaranta euro' entre todos. ¿Cuánto es en total?", speak: "Costa quaranta euro", phonetic: "KOS-ta kua-RAN-ta EU-ro", glossary: { costa: "cuesta", quaranta: "40" }, options: ["40 euros", "14 euros", "4 euros", "50 euros"], answer: 0, note: "40 = quaranta, 14 = quattordici." },
  { id: "n1_07", level: "N1", week: "S1", topic: "cortesia", type: "context", skill: "produccion", modes: ["normal", "cancha"], prompt: "Chocas sin querer con alguien en la entrada y te disculpas rápido:", speak: "Scusa, colpa mia!", phonetic: "SKU-za, KOL-pa MI-a", glossary: { scusa: "perdón / disculpa", "colpa mia": "culpa mía" }, options: ["Scusa!", "Prego!", "Bene!", "Anche!"], answer: 0, note: "'Scusa' entre amigos o gente joven; 'Mi scusi' si es alguien mayor." },
  { id: "n1_08", level: "N1", week: "S1", topic: "saludos", type: "mcq", skill: "comprension", modes: ["normal", "noche"], prompt: "Tu amigo te escribe 'Ci vediamo stasera!'. ¿Cuándo se ven?", speak: "Ci vediamo stasera!", phonetic: "chi ve-DIA-mo sta-SE-ra", glossary: { "ci vediamo": "nos vemos", stasera: "esta noche / hoy en la tarde-noche" }, options: ["Esta noche", "Ayer por la tarde", "Mañana temprano", "La próxima semana"], answer: 0, note: "'Stasera' = questa sera (esta noche)." },

  { id: "n1_09", level: "N1", week: "S2", topic: "direcciones", type: "fill", skill: "produccion", modes: ["normal", "noche"], prompt: "Estás en un bar y preguntas rápido dónde está el baño: 'Scusa, ___ il bagno?'", speak: "Scusa, dov'è il bagno?", phonetic: "SKU-za, do-VÈ il BA-ño", glossary: { "il bagno": "el baño" }, options: ["dov'è", "quanto è", "chi è", "cos'è"], answer: 0, note: "'Dove + è' se contrae siempre a 'dov'è' (¿dónde está?)." },
  { id: "n1_10", level: "N1", week: "S2", topic: "precios", type: "translate", skill: "produccion", modes: ["normal", "noche"], prompt: "¿Cómo preguntas '¿Cuánto cuesta?' sin darle vueltas?", speak: "Quanto costa?", phonetic: "KUAN-to KOS-ta", glossary: { quanto: "cuánto" }, options: ["Quanto costa?", "Come mai?", "Che cos'è?", "Dov'è il denaro?"], answer: 0, note: "Directo al grano: 'Quanto costa?' o 'Quant'è?'." },
  { id: "n1_11", level: "N1", week: "S2", topic: "verbos", type: "conjugate", skill: "produccion", modes: ["normal"], prompt: "Completa con 'avere' (tener): 'Noi ___ una partita stasera.'", speak: "Noi abbiamo una partita stasera", phonetic: "noi ab-BIA-mo", glossary: { partita: "partido", stasera: "esta noche" }, options: ["abbiamo", "siamo", "hanno", "avete"], answer: 0, note: "Io ho, tu hai, lui ha, noi abbiamo. Ojo con la doble 'b'." },
  { id: "n1_12", level: "N1", week: "S2", topic: "tiempo", type: "mcq", skill: "comprension", modes: ["normal", "cancha"], prompt: "Tu amigo pregunta: 'Giochi oggi o domani?'. ¿Qué te está preguntando?", speak: "Giochi oggi o domani?", phonetic: "YO-ki OD-yi o do-MA-ni", glossary: { giochi: "¿juegas?", oggi: "hoy", domani: "mañana" }, options: ["¿Juegas hoy o mañana?", "¿Jugaste ayer?", "¿Siempre juegas?", "¿Nunca juegas?"], answer: 0, note: "Oggi = hoy, ieri = ayer, domani = mañana, sempre = siempre, mai = nunca." },
  { id: "n1_13", level: "N1", week: "S2", topic: "verbos", type: "conjugate", skill: "produccion", modes: ["normal", "noche"], prompt: "Completa con 'essere' (ser/estar): 'Io ___ messicano.'", speak: "Io sono messicano", phonetic: "IO SO-no mes-si-KA-no", glossary: { messicano: "mexicano" }, options: ["sono", "ho", "sei", "siamo"], answer: 0, note: "'Sono' sirve para 'yo soy/estoy' y para 'ellos son/están'." },
  { id: "n1_14", level: "N1", week: "S2", topic: "lugares", type: "mcq", skill: "comprension", modes: ["normal", "cancha"], prompt: "Te mandan ubicación y dicen: 'Siamo già qui!'. ¿Dónde están?", speak: "Siamo già qui!", phonetic: "SIA-mo YA KUI", glossary: { siamo: "estamos", già: "ya", "qui / qua": "aquí / acá" }, options: ["Ya están aquí", "Ya se fueron", "Están lejos", "Llegan ayer"], answer: 0, note: "'Qui' y 'qua' significan exactamente lo mismo: aquí." },
  { id: "n1_15", level: "N1", week: "S2", topic: "tiempo", type: "fill", skill: "produccion", modes: ["normal", "cancha"], prompt: "Quieres decir 'Nunca falto al partido' (mai): 'Non manco ___ alla partita.'", speak: "Non manco mai alla partita", phonetic: "non MAN-ko MAI", glossary: { "non ... mai": "nunca", partita: "partido" }, options: ["mai", "sempre", "ieri", "oggi"], answer: 0, note: "En italiano la doble negación es obligatoria: 'Non + verbo + mai'." },
  { id: "n1_16", level: "N1", week: "S2", topic: "precios", type: "mcq", skill: "comprension", modes: ["normal"], prompt: "Si alguien dice 'Non ho abbastanza denaro', ¿qué le falta?", speak: "Non ho abbastanza denaro", phonetic: "ab-bas-TAN-tsa de-NA-ro", glossary: { abbastanza: "suficiente", denaro: "dinero (efectivo)" }, options: ["No tiene suficiente dinero", "No tiene tiempo", "No tiene hambre", "No tiene llaves"], answer: 0, note: "'Denaro' = dinero (en la calle también oirás 'soldi')." },

  { id: "n1_17", level: "N1", week: "S3", topic: "verbos", type: "conjugate", skill: "produccion", modes: ["normal", "noche"], prompt: "Quieres decir 'Voy al bar' (andare): '___ al bar, vieni?'", speak: "Vado al bar, vieni?", phonetic: "VA-do al bar, VIE-ni", glossary: { vieni: "¿vienes?" }, options: ["Vado", "Ando", "Vai", "Vanno"], answer: 0, note: "'Andare' es irregular: io vado, tu vai, lui va, noi andiamo." },
  { id: "n1_18", level: "N1", week: "S3", topic: "conectores", type: "fill", skill: "produccion", modes: ["normal", "noche"], prompt: "Pides un café sin azúcar: 'Un caffè ___ zucchero, per favore.'", speak: "Un caffè senza zucchero, per favore", phonetic: "un kaf-FÈ SEN-tsa TSUK-ke-ro", glossary: { zucchero: "azúcar" }, options: ["senza", "con", "anche", "più"], answer: 0, note: "'Senza' = sin, 'con' = con, 'anche' = también." },
  { id: "n1_19", level: "N1", week: "S3", topic: "falsos_amigos", type: "false_friend", skill: "comprension", modes: ["normal"], prompt: "En el desayuno te pasan el 'burro'. ¿Qué te están dando?", speak: "Passami il burro", phonetic: "PAS-sa-mi il BUR-ro", glossary: { passami: "pásame" }, options: ["La mantequilla", "Un burro", "El aceite", "La sal"], answer: 0, note: "Clásico falso amigo: 'burro' en italiano es mantequilla." },
  { id: "n1_20", level: "N1", week: "S3", topic: "verbos", type: "context", skill: "produccion", modes: ["normal", "cancha"], prompt: "Quieres decir 'No sé' rápido cuando te preguntan a qué hora empieza:", speak: "Non lo so", phonetic: "non lo SO", glossary: { sapere: "saber" }, options: ["Non lo so", "Non posso", "Non voglio", "Non vedo"], answer: 0, note: "Del verbo 'sapere': 'Non lo so' (no lo sé) o coloquial 'Boh!'." },
  { id: "n1_21", level: "N1", week: "S3", topic: "verbos", type: "context", skill: "produccion", modes: ["normal", "noche"], prompt: "Tu amigo te invita a otra ronda y respondes 'Quiero otra cerveza' (volere):", speak: "Voglio un'altra birra", phonetic: "VO-lio u-NAL-tra BIR-ra", glossary: { "un'altra": "otra", birra: "cerveza" }, options: ["Voglio un'altra birra", "Posso un'altra birra", "So un'altra birra", "Dico un'altra birra"], answer: 0, note: "Volere = querer (io voglio), Potere = poder (io posso)." },
  { id: "n1_22", level: "N1", week: "S3", topic: "verbos", type: "conjugate", skill: "produccion", modes: ["normal", "noche"], prompt: "Preguntas '¿Qué hacemos hoy?' usando el verbo 'fare': 'Che ___ oggi?'", speak: "Che facciamo oggi?", phonetic: "ke fat-CHA-mo OD-yi", glossary: { che: "qué", oggi: "hoy" }, options: ["facciamo", "faremo", "siamo", "diciamo"], answer: 0, note: "'Fare' (hacer): io faccio, tu fai, lui fa, noi facciamo." },
  { id: "n1_23", level: "N1", week: "S3", topic: "verbos", type: "mcq", skill: "comprension", modes: ["normal", "noche"], prompt: "Cuando alguien dice 'Mangiamo una pizza insieme?', ¿qué propone?", speak: "Mangiamo una pizza insieme?", phonetic: "man-YA-mo ... in-SIE-me", glossary: { mangiare: "comer", insieme: "juntos" }, options: ["¿Comemos una pizza juntos?", "¿Pedimos la cuenta?", "¿Vamos al estadio?", "¿Compramos agua?"], answer: 0, note: "Mangiare = comer; 'mangiamo' = comemos / comamos." },
  { id: "n1_24", level: "N1", week: "S3", topic: "verbos", type: "fill", skill: "produccion", modes: ["normal", "cancha"], prompt: "No alcanzas a ver el marcador desde lejos (vedere): 'Non ___ il risultato.'", speak: "Non vedo il risultato", phonetic: "non VE-do il ri-zul-TA-to", glossary: { risultato: "marcador / resultado" }, options: ["vedo", "dico", "posso", "vado"], answer: 0, note: "Vedere = ver (io vedo), Dire = decir (io dico)." },
  { id: "n1_25", level: "N1", week: "S3", topic: "conectores", type: "fill", skill: "produccion", modes: ["normal", "noche"], prompt: "Tu amigo pide una cerveza y tú dices 'Yo también!' (anche): '___ io!'", speak: "Anch'io!", phonetic: "an-KI-o", glossary: { "anche + io": "yo también" }, options: ["Anch'io!", "Senza io!", "Molto io!", "Ma io!"], answer: 0, note: "'Anche + io' se contrae casi siempre a 'Anch'io!'." },

  // =====================================================================
  // NIVEL N2: VITA QUOTIDIANA (S4 - S6)
  // =====================================================================
  { id: "n2_01", level: "N2", week: "S4", topic: "bar", type: "context", skill: "produccion", modes: ["normal", "noche"], prompt: "Llegas a la barra con otro amigo y pides dos cervezas:", speak: "Due birre, per favore!", phonetic: "DU-e BIR-re, per fa-VO-re", glossary: { birre: "cervezas" }, options: ["Due birre, per favore!", "Due burri, grazie!", "Il conto, subitissimo", "Un altro tavolo"], answer: 0, note: "Birra (singular) → birre (plural). Pronuncia bien la doble 'r'." },
  { id: "n2_02", level: "N2", week: "S4", topic: "jerga", type: "context", skill: "produccion", modes: ["normal", "noche"], prompt: "Tu amigo propone ir por unas chelas después de entrenar. Te late el plan:", speak: "Ci sta! Andiamo!", phonetic: "chi STA! an-DIA-mo", glossary: { andiamo: "vamos" }, options: ["Ci sta!", "Che noia!", "Meno male", "Boh"], answer: 0, note: "'Ci sta!' es el equivalente exacto del 'va / me late' mexicano." },
  { id: "n2_03", level: "N2", week: "S4", topic: "jerga", type: "mcq", skill: "comprension", modes: ["normal", "noche"], prompt: "Casi se te cae el vaso pero lo atrapas en el aire y tu amigo dice 'Meno male!'. Significa:", speak: "Meno male!", phonetic: "ME-no MA-le", options: ["¡Menos mal! / ¡Qué alivio!", "¡Qué mal!", "¡Ni modo!", "¡Qué asco!"], answer: 0, note: "'Meno male' = menos mal." },
  { id: "n2_04", level: "N2", week: "S4", topic: "jerga", type: "context", skill: "produccion", modes: ["normal", "noche"], prompt: "No alcanzas mesa en el bar y dices 'Ni modo, vamos a otro lado':", speak: "Vabbè, andiamo da un'altra parte", phonetic: "vab-BÈ", glossary: { "un'altra parte": "otro lado / otra parte" }, options: ["Vabbè", "Magari", "Che figata", "Guarda"], answer: 0, note: "'Vabbè' (va bene) sirve para decir 'bueno, ni modo, equis'." },
  { id: "n2_05", level: "N2", week: "S4", topic: "jerga", type: "mcq", skill: "comprension", modes: ["normal", "noche"], prompt: "Preguntas '¿Crees que hoy ganemos?' y te contestan 'Magari!'. ¿Qué quiere decir?", speak: "Magari!", phonetic: "ma-GA-ri", options: ["¡Ojalá! / ¡Ya quisiéramos!", "Nunca", "Seguro sí", "Tal vez mañana"], answer: 0, note: "'Magari' significa '¡ojalá!' o '¡estaría increíble!'." },
  { id: "n2_06", level: "N2", week: "S4", topic: "bar", type: "context", skill: "produccion", modes: ["normal", "noche"], prompt: "Levantan los vasos para brindar antes del primer trago:", speak: "Cin cin! Alla salute!", phonetic: "chin CHIN! al-la sa-LU-te", glossary: { salute: "salud" }, options: ["Cin cin! / Alla salute!", "Buon appetito!", "A domani!", "Prego!"], answer: 0, note: "En Italia se brinda diciendo 'Cin cin!' o 'Alla salute!'." },
  { id: "n2_07", level: "N2", week: "S4", topic: "jerga", type: "mcq", skill: "comprension", modes: ["normal", "noche"], prompt: "Al despedirse del grupo a medianoche, todos dicen 'Ci vediamo, a dopo!'. ¿Qué significa 'Ci vediamo'?", speak: "Ci vediamo!", phonetic: "chi ve-DIA-mo", options: ["Nos vemos", "Nos llamamos", "Nos vamos", "Nos sentamos"], answer: 0, note: "Es la despedida casual más común entre amigos." },
  { id: "n2_08", level: "N2", week: "S4", topic: "transporte", type: "mcq", skill: "comprension", modes: ["normal"], prompt: "En la estación escuchas: 'Il treno è in ritardo di dieci minuti'. ¿Qué pasa?", speak: "Il treno è in ritardo", phonetic: "in ri-TAR-do", glossary: { treno: "tren", minuti: "minutos" }, options: ["El tren viene retrasado 10 minutos", "El tren salió hace 10 minutos", "El boleto cuesta 10 euros", "El tren está cancelado"], answer: 0, note: "'In ritardo' = retrasado; 'in orario' = puntual." },
  { id: "n2_09", level: "N2", week: "S4", topic: "compras", type: "context", skill: "produccion", modes: ["normal"], prompt: "En la caja te preguntan si pagas en efectivo o con tarjeta ('contanti o carta?'):", speak: "Pago con la carta", phonetic: "PA-go kon la KAR-ta", glossary: { contanti: "efectivo", carta: "tarjeta" }, options: ["Pago con la carta", "Pago con il burro", "Pago il bagno", "Pago domani"], answer: 0, note: "'Contanti' = efectivo, 'carta' = tarjeta." },

  { id: "n2_10", level: "N2", week: "S5", topic: "futbol", type: "mcq", skill: "comprension", modes: ["normal", "cancha"], prompt: "En la cancha gritan 'Fuorigioco!'. ¿Qué marcaron?", speak: "Fuorigioco!", phonetic: "fuo-ri-YO-ko", glossary: { fuori: "fuera", gioco: "juego" }, options: ["Fuera de lugar", "Penal", "Tiro de esquina", "Falta"], answer: 0, note: "'Rigore' = penal, 'fuorigioco' = fuera de lugar." },
  { id: "n2_11", level: "N2", week: "S5", topic: "futbol", type: "context", skill: "produccion", modes: ["normal", "cancha"], prompt: "Pides que te la pasen al espacio o animas al equipo a meterle ritmo:", speak: "Dai raga, dai!", phonetic: "DAI RA-ga, DAI", options: ["Dai raga!", "Boh raga!", "Meno male!", "Magari!"], answer: 0, note: "'Dai!' es la palabra multiusos #1: '¡Dale! / ¡Venga! / ¡No manches!'." },
  { id: "n2_12", level: "N2", week: "S5", topic: "futbol", type: "translate", skill: "comprension", modes: ["normal", "cancha"], prompt: "¿Quién es el 'portiere' en tu equipo?", speak: "Il portiere", phonetic: "il por-TIE-re", options: ["El portero", "El delantero", "El árbitro", "El defensa"], answer: 0, note: "Portiere = portero, attaccante = delantero, arbitro = árbitro." },
  { id: "n2_13", level: "N2", week: "S5", topic: "futbol", type: "mcq", skill: "comprension", modes: ["normal", "cancha"], prompt: "El partido quedó 2-2. En italiano eso es un:", speak: "È finita in pareggio", phonetic: "pa-RED-yo", glossary: { "è finita": "terminó" }, options: ["Pareggio (empate)", "Rigore (penal)", "Sconfitta (derrota)", "Vittoria (victoria)"], answer: 0, note: "Pareggio = empate, vittoria = victoria, sconfitta = derrota." },
  { id: "n2_14", level: "N2", week: "S5", topic: "futbol", type: "mcq", skill: "comprension", modes: ["normal", "cancha"], prompt: "Cuando el árbitro señala el punto blanco dentro del área, marcó:", speak: "Calcio di rigore!", phonetic: "KAL-cho di ri-GO-re", options: ["Un penal (rigore)", "Un saque de banda", "Un gol olímpico", "Medio tiempo"], answer: 0, note: "'Rigore' = penal. 'Capocannoniere' = campeón de goleo." },
  { id: "n2_15", level: "N2", week: "S5", topic: "futbol", type: "mcq", skill: "comprension", modes: ["normal", "cancha"], prompt: "Tus amigos hablan del 'derby' del domingo y de la 'curva' del estadio. ¿Qué es la 'curva'?", speak: "Andiamo in curva!", phonetic: "an-DIA-mo in KUR-va", glossary: { derby: "clásico entre equipos de la misma ciudad" }, options: ["La grada de la porra / afición más intensa", "El tiro de esquina", "El vestidor", "La banca de suplentes"], answer: 0, note: "En los estadios italianos, las cabeceras donde va la barra se llaman 'la curva'." },
  { id: "n2_16", level: "N2", week: "S5", topic: "futbol", type: "context", skill: "produccion", modes: ["normal", "cancha"], prompt: "Le preguntas a un amigo italiano a qué equipo le va ('¿A qué equipo apoyas?'):", speak: "Per che squadra tifi?", phonetic: "per ke SKUAD-ra TI-fi", glossary: { squadra: "equipo", tifoso: "aficionado / hincha" }, options: ["Per che squadra tifi?", "Chi è l'arbitro?", "Dov'è il pallone?", "Quanto dura?"], answer: 0, note: "'Tifare per...' = irle a un equipo. 'Tifoso' = aficionado." },
  { id: "n2_17", level: "N2", week: "S5", topic: "jerga", type: "mcq", skill: "comprension", modes: ["normal", "cancha"], prompt: "Tu amigo ve una jugada increíble y suelta: 'Che figata!'. Significa:", speak: "Che figata!", phonetic: "ke fi-GA-ta", options: ["¡Qué chingón / qué pasada!", "¡Qué mala suerte!", "¡Qué aburrido!", "¡Qué caro!"], answer: 0, note: "'Che figata!' = algo genial/buenísimo." },

  { id: "n2_18", level: "N2", week: "S6", topic: "estudiantes", type: "mcq", skill: "comprension", modes: ["normal"], prompt: "Un compañero te pide 'gli appunti' de la clase de ayer. ¿Qué quiere?", speak: "Mi passi gli appunti?", phonetic: "li ap-PUN-ti", options: ["Los apuntes", "Las fotocopias", "La tarea", "El examen"], answer: 0, note: "Appunti = apuntes, fotocopie = fotocopias, compito = tarea." },
  { id: "n2_19", level: "N2", week: "S6", topic: "estudiantes", type: "context", skill: "produccion", modes: ["normal", "noche"], prompt: "Hoy no entran a clase para irse a tomar un café ('saltarse la clase'):", speak: "Oggi saltiamo lezione", phonetic: "sal-TIA-mo le-TSIO-ne", glossary: { lezione: "clase" }, options: ["Saltiamo lezione", "Facciamo il ponte", "Sgobbiare tanto", "Bocciamo l'esame"], answer: 0, note: "'Saltare lezione' = irse de pinta / saltarse clase." },
  { id: "n2_20", level: "N2", week: "S6", topic: "estudiantes", type: "mcq", skill: "comprension", modes: ["normal"], prompt: "Te cuentan que un examen estuvo 'tosto' y que el profe suele 'bocciare'. ¿Qué pasó?", speak: "Esame tosto, mi ha bocciato", phonetic: "e-ZA-me TOS-to", options: ["Examen pesado y lo reprobó", "Examen regalado y sacó 10", "Se canceló la clase", "Perdió sus copias"], answer: 0, note: "'Tosto' = difícil/duro. 'Bocciare' = reprobar, 'promuovere' = aprobar." },
  { id: "n2_21", level: "N2", week: "S6", topic: "estudiantes", type: "mcq", skill: "comprension", modes: ["normal"], prompt: "En la uni italiana la nota máxima es 'trenta e lode'. ¿Qué significa?", speak: "Ha preso trenta e lode!", phonetic: "TREN-ta e LO-de", glossary: { voto: "calificación" }, options: ["30 con mención honorífica (10 perfecto)", "Reprobado por 30 puntos", "30 créditos pendientes", "Examen oral"], answer: 0, note: "En Italia las calificaciones universitarias van de 18 a 30 e lode." },
  { id: "n2_22", level: "N2", week: "S6", topic: "estudiantes", type: "mcq", skill: "comprension", modes: ["normal"], prompt: "Al mediodía te dicen: 'Andiamo in mensa?'. ¿A dónde van?", speak: "Andiamo in mensa?", phonetic: "an-DIA-mo in MEN-sa", glossary: { aula: "salón de clases", pausa: "descanso" }, options: ["Al comedor universitario", "A la biblioteca", "A sacar copias", "A la cancha"], answer: 0, note: "'Mensa' = comedor estudiantil." },
  { id: "n2_23", level: "N2", week: "S6", topic: "estudiantes", type: "mcq", skill: "comprension", modes: ["normal"], prompt: "Un amigo admite que usó un 'bigliettino' en el examen porque no pudo 'sgobbare'. ¿Qué hizo?", speak: "Ho usato un bigliettino", phonetic: "bi-liet-TI-no", glossary: { sgobbare: "machetear / estudiar durísimo", copiare: "copiar" }, options: ["Usó un acordeón / papelito para copiar", "Entregó la tesis", "Pidió beca", "Hizo puente"], answer: 0, note: "'Bigliettino' = acordeón/chuleta; 'secchione' = nerd/matado." },
  { id: "n2_24", level: "N2", week: "S6", topic: "estudiantes", type: "mcq", skill: "comprension", modes: ["normal", "noche"], prompt: "Como el jueves es festivo, dicen 'Facciamo il ponte!'. ¿Qué van a hacer?", speak: "Facciamo il ponte!", phonetic: "fat-CHA-mo il PON-te", options: ["Hacer puente (tomarse el viernes libre)", "Construir una maqueta", "Estudiar todo el finde", "Cambiar de aula"], answer: 0, note: "Igual que en México: 'fare il ponte' = hacer puente." },
  { id: "n2_25", level: "N2", week: "S6", topic: "estudiantes", type: "mcq", skill: "comprension", modes: ["normal"], prompt: "¿Quién es una 'matricola' en la universidad?", speak: "È una matricola", phonetic: "ma-TRI-ko-la", glossary: { "fuori corso": "estudiante atrasado de semestre", CFU: "créditos universitarios" }, options: ["Estudiante de primer ingreso / novato", "El rector", "Un profesor visitante", "Alguien ya graduado"], answer: 0, note: "'Matricola' = de nuevo ingreso; 'fuori corso' = quien tarda más años en acabar." },

  // =====================================================================
  // NIVEL N3: CONVERSAZIONE COLLOQUIALE (S7 - S10)
  // =====================================================================
  { id: "n3_01", level: "N3", week: "S7", topic: "jerga", type: "mcq", skill: "comprension", modes: ["normal", "noche"], prompt: "Te preguntan 'Sei stanco?' y respondes 'Mica tanto!'. ¿Qué dijiste?", speak: "Mica tanto!", phonetic: "MI-ka TAN-to", glossary: { stanco: "cansado" }, options: ["Para nada / no tanto", "Muchísimo", "Un poquito", "Casi siempre"], answer: 0, note: "'Mica' refuerza la negación: 'Non è mica male' = no está nada mal." },
  { id: "n3_02", level: "N3", week: "S7", topic: "futbol", type: "context", skill: "produccion", modes: ["normal", "cancha"], prompt: "Tu amigo clava un golazo al ángulo. ¿Qué le gritas?", speak: "Che gol! Sei un fenomeno!", phonetic: "ke GOL! sei un fe-NO-me-no", options: ["Che gol! Sei un fenomeno!", "Che sfiga!", "Partitaccia!", "Non vale!"], answer: 0, note: "'Che gol!' o 'Che bomber!' (qué goleador/crack)." },
  { id: "n3_03", level: "N3", week: "S7", topic: "futbol", type: "context", skill: "produccion", modes: ["normal", "cancha"], prompt: "El balón pega en los dos postes y sale. Sueltas un seguro '¡Qué mala suerte!':", speak: "Che sfiga!", phonetic: "ke SFI-ga", options: ["Che sfiga!", "Che figata!", "Ci siamo!", "In bocca al lupo!"], answer: 0, note: "Contraste clave: 'Che figata!' = ¡qué chingón!, 'Che sfiga!' = ¡qué mala suerte!" },
  { id: "n3_04", level: "N3", week: "S7", topic: "jerga", type: "mcq", skill: "comprension", modes: ["normal", "noche"], prompt: "Cuando alguien dice 'Non ci posso credere!', está expresando:", speak: "Non ci posso credere!", phonetic: "non chi POS-so KRE-de-re", options: ["¡No me la puedo creer!", "No te creo nada", "No puedo ir", "No importa"], answer: 0, note: "Muy usada cuando pasa algo increíble en el partido o la plática." },
  { id: "n3_05", level: "N3", week: "S7", topic: "futbol", type: "mcq", skill: "comprension", modes: ["normal", "cancha"], prompt: "Si alguien dice 'Oggi abbiamo giocato una partitaccia e lui ha fatto un fallaccio', se refiere a:", speak: "Partitaccia e fallaccio", phonetic: "par-ti-TAT-cha", options: ["Un partido malísimo y una falta durísima", "Un partidazo y un golazo", "Una final de campeonato", "Un empate aburrido"], answer: 0, note: "El sufijo '-accia/-accio' indica algo malo, feo o pesado." },
  { id: "n3_06", level: "N3", week: "S7", topic: "futbol", type: "context", skill: "produccion", modes: ["normal", "cancha"], prompt: "El delantero mete 3 goles y lo felicitas llamándolo goleador/crack:", speak: "Grande! Che bomber!", phonetic: "GRAN-de! ke BOM-ber", options: ["Grande! Che bomber!", "Che noia!", "Mica vero!", "Che ne so?"], answer: 0, note: "'Bomber' en Italia es el apodo clásico para el delantero goleador." },
  { id: "n3_07", level: "N3", week: "S7", topic: "jerga", type: "mcq", skill: "comprension", modes: ["normal", "noche"], prompt: "Cuando un italiano empieza una frase con 'Tipo...' o 'Praticamente...', ¿cómo suena?", speak: "Tipo, praticamente è così", phonetic: "TI-po, pra-ti-ka-MEN-te", options: ["Como nuestro 'O sea / tipo / prácticamente...'", "Está enojado", "Está pidiendo permiso", "Se está despidiendo"], answer: 0, note: "Muletillas cotidianas idénticas al 'tipo...' del español." },

  { id: "n3_08", level: "N3", week: "S8", topic: "falsos_amigos", type: "false_friend", skill: "comprension", modes: ["normal"], prompt: "En la tienda dicen 'Questa maglia è troppo larga'. ¿Cómo queda la playera?", speak: "È troppo larga", phonetic: "è TROP-po LAR-ga", glossary: { maglia: "playera / camiseta", troppo: "demasiado" }, options: ["Demasiado ancha/holgada", "Demasiado larga de altura", "Muy apretada", "Muy cara"], answer: 0, note: "Largo = ancho. Si es larga de longitud se dice 'lunga'." },
  { id: "n3_09", level: "N3", week: "S8", topic: "falsos_amigos", type: "false_friend", skill: "comprension", modes: ["normal", "cancha"], prompt: "Al salir de la cancha dicen 'Prendi la tua roba'. ¿Qué te piden agarrar?", speak: "Prendi la tua roba", phonetic: "PREN-di la TU-a RO-ba", glossary: { prendi: "agarra / toma" }, options: ["Tus cosas / pertenencias", "Solo tu ropa", "Tu balón", "Tu bebida"], answer: 0, note: "'Roba' = cosas en general (mochila, llaves, ropa). Ropa es 'vestiti'." },
  { id: "n3_10", level: "N3", week: "S8", topic: "falsos_amigos", type: "false_friend", skill: "comprension", modes: ["normal"], prompt: "En un trámite te piden 'la tua firma' y luego en el restaurante 'una tavola per quattro'. ¿Qué son?", speak: "La firma e la tavola", phonetic: "FIR-ma / TA-vo-la", options: ["Tu rúbrica/firma y una mesa", "Tu empresa y una tabla de madera", "Tu foto y una silla", "Tu teléfono y la cuenta"], answer: 0, note: "'Firma' = rúbrica (empresa es 'azienda'); 'tavola/tavolo' = mesa." },
  { id: "n3_11", level: "N3", week: "S8", topic: "pronunciacion", type: "pronunciation", skill: "produccion", modes: ["normal"], prompt: "¿Cómo suena la 'c' en 'calcio' y 'ci vediamo'?", speak: "Calcio, ci vediamo", phonetic: "KAL-cho, chi ve-DIA-mo", options: ["Como 'ch' en español (kalcho / chi)", "Como 'k' fuerte (kalkio / ki)", "Como 's' suave", "Es muda"], answer: 0, note: "C + E/I suena como 'CH'. Para que suene 'K' lleva H (che, chi)." },
  { id: "n3_12", level: "N3", week: "S8", topic: "pronunciacion", type: "pronunciation", skill: "produccion", modes: ["normal"], prompt: "¿Cómo suena 'gn' en 'bagno' y 'gli' en 'maglia'?", speak: "Bagno, maglia", phonetic: "BA-ño, MA-lia", options: ["'gn' como Ñ (baño) y 'gli' como LL suave (malia)", "Se pronuncian letra por letra", "Suenan como G fuerte", "Son mudas"], answer: 0, note: "Clave de pronunciación: GN = Ñ, GLI = LL." },
  { id: "n3_13", level: "N3", week: "S8", topic: "pronunciacion", type: "pronunciation", skill: "produccion", modes: ["normal"], prompt: "¿Por qué importa marcar la doble 'l' en 'palla' (balón) vs 'pala' (pala)?", speak: "Passa la palla!", phonetic: "PAS-sa la PAL-la", options: ["Porque cambia el significado de la palabra", "No importa, suenan igual", "La doble L suena como Y", "La segunda L es muda"], answer: 0, note: "En italiano las consonantes dobles se alargan un instante (palla, birra, notte)." },

  { id: "n3_14", level: "N3", week: "S9", topic: "jerga", type: "context", skill: "produccion", modes: ["normal", "noche"], prompt: "Tu amigo tiene un examen difícil mañana. Le deseas mucha suerte:", speak: "In bocca al lupo!", phonetic: "in BOK-ka al LU-po", options: ["In bocca al lupo!", "Fa niente!", "Che noia!", "Che ne so?"], answer: 0, note: "Si te lo dicen a ti, se responde 'Crepi il lupo!' o 'Viva il lupo!'." },
  { id: "n3_15", level: "N3", week: "S9", topic: "jerga", type: "context", skill: "produccion", modes: ["normal", "noche"], prompt: "Ya estás muertísimo de ganas de que llegue el viaje o el partido del sábado:", speak: "Non vedo l'ora!", phonetic: "non VE-do LO-ra", options: ["Non vedo l'ora!", "Non ci siamo!", "Fa niente!", "Tipo così"], answer: 0, note: "'Non vedo l'ora' = muero de ganas / ya quiero que llegue." },
  { id: "n3_16", level: "N3", week: "S9", topic: "jerga", type: "mcq", skill: "comprension", modes: ["normal", "noche"], prompt: "Tu amigo bosteza en una reunión eterna y susurra 'Che noia!'. ¿Qué siente?", speak: "Che noia!", phonetic: "ke NO-ia", options: ["¡Qué aburrimiento / qué flojera!", "¡Qué emoción!", "¡Qué susto!", "¡Qué hambre!"], answer: 0, note: "'Noia' = aburrimiento / tedio." },
  { id: "n3_17", level: "N3", week: "S9", topic: "jerga", type: "context", skill: "produccion", modes: ["normal", "noche"], prompt: "Te preguntan algo de lo que no tienes ni idea ('¿Qué sé yo?'):", speak: "Che ne so?", phonetic: "ke ne SO", options: ["Che ne so?", "Ci sto!", "Meno male!", "Ci siamo!"], answer: 0, note: "'Che ne so?' = ¿qué sé yo? / ni idea." },
  { id: "n3_18", level: "N3", week: "S9", topic: "jerga", type: "mcq", skill: "comprension", modes: ["normal", "cancha"], prompt: "Están a punto de salir a la cancha o empezar algo esperado y gritan 'Ci siamo!'. Significa:", speak: "Dai raga, ci siamo!", phonetic: "chi SIA-mo", options: ["¡Ya estamos listos / llegó el momento!", "¿Dónde estamos?", "No podemos ir", "Ya nos vamos a dormir"], answer: 0, note: "'Ci siamo!' = ¡ya estamos! / ¡arrancamos!" },
  { id: "n3_19", level: "N3", week: "S9", topic: "jerga", type: "mcq", skill: "comprension", modes: ["normal", "noche"], prompt: "Cuando alguien se sorprende por algo exagerado y suelta 'Mamma mia!', expresa:", speak: "Mamma mia, che gol!", phonetic: "MAM-ma MI-a", options: ["Asombro, emoción o incredulidad", "Llama a su mamá", "Pide perdón", "Tiene sueño"], answer: 0, note: "En Italia se usa de verdad todos los días para sorpresa buena o mala." },

  { id: "n3_20", level: "N3", week: "S10", topic: "jerga", type: "context", skill: "produccion", modes: ["normal", "noche"], prompt: "Alguien tira tu bebida sin querer y te pide perdón. Le quitas importancia de buena onda:", speak: "Tranquillo, fa niente!", phonetic: "tran-KUIL-lo, fa NIEN-te", options: ["Fa niente!", "Che palle!", "Non vale!", "Mica vero!"], answer: 0, note: "'Fa niente' / 'Non fa niente' = no pasa nada, tranquilo." },
  { id: "n3_21", level: "N3", week: "S10", topic: "jerga", type: "context", skill: "produccion", modes: ["normal", "noche"], prompt: "Arman una reta para el domingo y te preguntan si le entras ('¿Te apuntas?'):", speak: "Ci sto! Contate su di me", phonetic: "chi STO!", glossary: { "contate su di me": "cuenten conmigo" }, options: ["Ci sto!", "Che ne so?", "Non rompere", "Mica tanto"], answer: 0, note: "'Ci sto!' = ¡le entro! / ¡va!" },
  { id: "n3_22", level: "N3", week: "S10", topic: "futbol", type: "context", skill: "produccion", modes: ["normal", "cancha"], prompt: "El árbitro marca un gol con la mano y protestas con tus amigos:", speak: "Ma dai, non vale!", phonetic: "ma DAI, non VA-le", options: ["Ma dai, non vale!", "Che figata!", "Figurati!", "In bocca al lupo!"], answer: 0, note: "'Non vale!' = ¡no se vale!" },
  { id: "n3_23", level: "N3", week: "S10", topic: "jerga", type: "context", skill: "produccion", modes: ["normal", "noche"], prompt: "Antes de contar un chisme o pedir atención en la mesa, dices:", speak: "Senti, ma poi com'è finita?", phonetic: "SEN-ti, ma poi...", glossary: { senti: "oye / escucha", "com'è finita": "¿cómo terminó?" }, options: ["Senti...", "Arrivederci...", "Magari...", "Prego..."], answer: 0, note: "'Senti' (oye) y 'Guarda' (mira) abren casi cualquier conversación." },
  { id: "n3_24", level: "N3", week: "S10", topic: "jerga", type: "mcq", skill: "comprension", modes: ["normal", "noche"], prompt: "Te preguntan 'Allora, che si fa stasera?'. ¿Qué están preguntando?", speak: "Allora, che si fa stasera?", phonetic: "al-LO-ra, ke si FA sta-SE-ra", glossary: { allora: "entonces / bueno", stasera: "esta noche" }, options: ["Entonces, ¿qué se hace esta noche?", "¿A qué hora desayunamos?", "¿Quién ganó ayer?", "¿Cuánto cuesta la entrada?"], answer: 0, note: "'Allora' = entonces / bueno." },
  { id: "n3_25", level: "N3", week: "S10", topic: "jerga", type: "context", skill: "produccion", modes: ["normal", "cancha", "noche"], prompt: "Cierre social: te piden el último penal del partido y dices con confianza '¡Va, le entro!':", speak: "Ci sto, lo tiro io!", phonetic: "chi STO, lo TI-ro IO", glossary: { "lo tiro io": "lo tiro yo" }, options: ["Ci sto, lo tiro io!", "Boh, che ne so?", "Che noia!", "Mica tanto!"], answer: 0, note: "Dominas N3: listo para bromear y hablar en la cancha y el bar." },

  // =====================================================================
  // EJERCICIOS VISUALES: ESCENA ANIMADA + ORDENAR PALABRAS Y CONJUGAR
  // =====================================================================
  {
    id: "vis_01",
    level: "N1",
    week: "S2",
    topic: "verbos",
    type: "sentence_builder",
    skill: "produccion",
    modes: ["normal", "cancha"],
    sceneSvg: `<svg viewBox="0 0 240 90" width="100%" height="90"><rect width="240" height="90" rx="12" fill="#064e3b"/><line x1="120" y1="0" x2="120" y2="90" stroke="#10b981" stroke-width="2"/><circle cx="120" cy="45" r="18" fill="none" stroke="#10b981" stroke-width="2"/><circle cx="70" cy="45" r="9" fill="#ffffff"><animate attributeName="cx" values="70;165;70" dur="2.2s" repeatCount="indefinite"/></circle><text x="12" y="20" fill="#a7f3d0" font-size="11" font-weight="bold">⚽ STASERA · NOI (AVERE)</text></svg>`,
    prompt: "Describe la escena ordenando y conjugando bien (avere): 'Nosotros tenemos un partido esta noche'",
    speak: "Noi abbiamo una partita stasera",
    phonetic: "noi ab-BIA-mo u-na par-TI-ta sta-SE-ra",
    targetTokens: ["Noi", "abbiamo", "una", "partita", "stasera"],
    extraTokens: ["siamo", "hanno"],
    options: ["Noi abbiamo una partita stasera"],
    answer: 0,
    note: "'Noi' usa 'abbiamo' (tenemos), no 'siamo' (somos) ni 'hanno' (tienen)."
  },
  {
    id: "vis_02",
    level: "N1",
    week: "S3",
    topic: "verbos",
    type: "sentence_builder",
    skill: "produccion",
    modes: ["normal", "noche"],
    sceneSvg: `<svg viewBox="0 0 240 90" width="100%" height="90"><rect width="240" height="90" rx="12" fill="#1e1b4b"/><text x="35" y="54" font-size="34">🚶‍♂️ ➔ 🍻</text><text x="12" y="20" fill="#c7d2fe" font-size="11" font-weight="bold">🍻 IO (ANDARE) AL BAR</text></svg>`,
    prompt: "Ordena la frase conjugando 'andare' para 'Yo voy al bar con amigos':",
    speak: "Io vado al bar con amici",
    phonetic: "IO VA-do al bar kon a-MI-chi",
    targetTokens: ["Io", "vado", "al", "bar", "con", "amici"],
    extraTokens: ["ando", "vai"],
    options: ["Io vado al bar con amici"],
    answer: 0,
    note: "Yo voy = 'Io vado' ('ando' no existe en italiano)."
  },
  {
    id: "vis_03",
    level: "N2",
    week: "S4",
    topic: "bar",
    type: "sentence_builder",
    skill: "produccion",
    modes: ["normal", "noche"],
    sceneSvg: `<svg viewBox="0 0 240 90" width="100%" height="90"><rect width="240" height="90" rx="12" fill="#312e81"/><text x="30" y="56" font-size="34">🍺 🍺 ✋</text><text x="12" y="20" fill="#e0e7ff" font-size="11" font-weight="bold">🍻 PEDIR EN LA BARRA (VOLERE)</text></svg>`,
    prompt: "Ordena y conjuga 'volere' para pedir: 'Queremos dos cervezas por favor'",
    speak: "Vogliamo due birre per favore",
    phonetic: "vo-LIA-mo DU-e BIR-re per fa-VO-re",
    targetTokens: ["Vogliamo", "due", "birre", "per", "favore"],
    extraTokens: ["Voglio", "birra"],
    options: ["Vogliamo due birre per favore"],
    answer: 0,
    note: "Nosotros queremos = 'Vogliamo', y como son dos, va en plural: 'birre'."
  },
  {
    id: "vis_04",
    level: "N2",
    week: "S5",
    topic: "futbol",
    type: "sentence_builder",
    skill: "produccion",
    modes: ["normal", "cancha"],
    sceneSvg: `<svg viewBox="0 0 240 90" width="100%" height="90"><rect width="240" height="90" rx="12" fill="#065f46"/><rect x="175" y="20" width="45" height="50" fill="none" stroke="#ffffff" stroke-width="2"/><circle cx="90" cy="60" r="8" fill="#fbbf24"><animate attributeName="cx" values="90;195" dur="1.4s" repeatCount="indefinite"/><animate attributeName="cy" values="60;32" dur="1.4s" repeatCount="indefinite"/></circle><text x="12" y="20" fill="#fef08a" font-size="11" font-weight="bold">🥅 ¡GOLAZO AL ÁNGULO!</text></svg>`,
    prompt: "Describe el golazo ordenando la reacción: '¡Qué gol, eres un fenómeno!'",
    speak: "Che gol sei un fenomeno",
    phonetic: "ke GOL sei un fe-NO-me-no",
    targetTokens: ["Che", "gol", "sei", "un", "fenomeno"],
    extraTokens: ["è", "siamo"],
    options: ["Che gol sei un fenomeno"],
    answer: 0,
    note: "Tú eres = 'tu sei' ('è' es para él/ella)."
  },
  {
    id: "vis_05",
    level: "N3",
    week: "S7",
    topic: "jerga",
    type: "sentence_builder",
    skill: "produccion",
    modes: ["normal", "noche"],
    sceneSvg: `<svg viewBox="0 0 240 90" width="100%" height="90"><rect width="240" height="90" rx="12" fill="#1e293b"/><text x="35" y="56" font-size="34">🤯 🙌</text><text x="12" y="20" fill="#38bdf8" font-size="11" font-weight="bold">🗣️ REACCIÓN DE ASOMBRO</text></svg>`,
    prompt: "Ordena la expresión completa: '¡No me lo puedo creer!'",
    speak: "Non ci posso credere",
    phonetic: "non chi POS-so KRE-de-re",
    targetTokens: ["Non", "ci", "posso", "credere"],
    extraTokens: ["puoi", "voglio"],
    options: ["Non ci posso credere"],
    answer: 0,
    note: "Yo puedo = 'io posso' ('tu puoi')."
  },
  {
    id: "vis_06",
    level: "N3",
    week: "S9",
    topic: "jerga",
    type: "sentence_builder",
    skill: "produccion",
    modes: ["normal", "noche"],
    sceneSvg: `<svg viewBox="0 0 240 90" width="100%" height="90"><rect width="240" height="90" rx="12" fill="#1e293b"/><text x="35" y="56" font-size="34">⏰ 🔥 ✈️</text><text x="12" y="20" fill="#34d399" font-size="11" font-weight="bold">🗣️ MUERO DE GANAS (VEDERE)</text></svg>`,
    prompt: "Ordena y conjuga 'vedere' para decir: '¡Muero de ganas / Ya quiero que llegue!'",
    speak: "Non vedo l'ora",
    phonetic: "non VE-do LO-ra",
    targetTokens: ["Non", "vedo", "l'ora"],
    extraTokens: ["vedi", "vediamo"],
    options: ["Non vedo l'ora"],
    answer: 0,
    note: "Yo veo = 'io vedo'."
  },

  // =====================================================================
  // MÓDULO PAROLACCE (SOLO COMPRENSIÓN + SUSTITUTOS SEGUROS)
  // =====================================================================
  { id: "par_01", level: "PAROLACCE", week: "S5", topic: "parolacce", type: "context", skill: "comprension", modes: ["parolacce"], isVulgar: true, prompt: "En la cancha un rival falla un gol solo y grita 'Cazzo!'. ¿Qué expresó y qué sustituto seguro usarías tú?", speak: "Cavolo! Che sfiga!", phonetic: "KA-vo-lo! ke SFI-ga", options: ["Expresó rabia/frustración; tú dices 'Cavolo!' o 'Porca miseria!'", "Te insultó a ti; tú respondes 'Grazie'", "Pidió cambio; tú dices 'Va bene'", "Celebró el gol; tú dices 'Grande!'"], answer: 0, note: "'Cazzo' se usa como interjección de enojo/sorpresa. Tú usa 'Cavolo!' o 'Mannaggia!'." },
  { id: "par_02", level: "PAROLACCE", week: "S5", topic: "parolacce", type: "mcq", skill: "comprension", modes: ["parolacce"], isVulgar: true, prompt: "Un compañero dice 'Che palle, piove!'. ¿Qué quiere decir?", speak: "Che palle!", phonetic: "ke PAL-le", glossary: { piove: "llueve" }, options: ["¡Qué flojera / qué fastidio, está lloviendo!", "¡Qué buenos balones!", "¡Qué emoción!", "¡Vamos a jugar!"], answer: 0, note: "'Che palle' = qué hueva / qué fastidio. Versión limpia: 'Che noia!'." },
  { id: "par_03", level: "PAROLACCE", week: "S5", topic: "parolacce", type: "context", skill: "comprension", modes: ["parolacce"], isVulgar: true, prompt: "Alguien en la jugada te grita 'Che cazzo fai?!'. ¿Qué te está reclamando?", speak: "Ma dai, che fai?!", phonetic: "ma DAI, ke FAI", options: ["'¿Qué demonios haces?!' (reclamo por una jugada)", "'¿Cómo te llamas?'", "'¿Quieres agua?'", "'¡Buen pase!'"], answer: 0, note: "Si quieres reclamar sin pasarte, di: 'Ma dai, che fai?!'." },
  { id: "par_04", level: "PAROLACCE", week: "S5", topic: "parolacce", type: "mcq", skill: "comprension", modes: ["parolacce"], isVulgar: true, prompt: "Si escuchas 'Non rompere!' (corto de 'non rompere le palle'), ¿qué te piden?", speak: "Non rompere!", phonetic: "non ROM-pe-re", options: ["Que no molestes / no estés fregando", "Que no rompas el balón", "Que corras más rápido", "Que pases la pelota"], answer: 0, note: "'Non rompere' = no molestes / ya párale." },
  { id: "par_05", level: "PAROLACCE", week: "S5", topic: "parolacce", type: "context", skill: "produccion", modes: ["parolacce", "cancha"], isVulgar: false, prompt: "Sustituto seguro: fallas un pase fácil y quieres soltar una exclamación apta para todo público:", speak: "Mannaggia! Porca miseria!", phonetic: "man-NAD-ya! POR-ka mi-ZE-ria", options: ["Mannaggia! / Porca miseria!", "Buonasera!", "Figurati!", "In bocca al lupo!"], answer: 0, note: "'Mannaggia!' y 'Porca miseria!' suenan 100% italianos y cero ofensivos." },
  { id: "par_06", level: "PAROLACCE", week: "S5", topic: "parolacce", type: "context", skill: "produccion", modes: ["parolacce", "cancha"], isVulgar: false, prompt: "El árbitro marca una falta dudosa y quieres protestar con un clásico seguro:", speak: "Ma dai! Non vale!", phonetic: "ma DAI! non VA-le", options: ["Ma dai! Non vale!", "Caspita, grazie!", "A domani!", "Meno male!"], answer: 0, note: "'Ma dai!' (¡no manches / venga ya!) + 'Non vale!' (¡no se vale!)." },
  { id: "par_07", level: "PAROLACCE", week: "S5", topic: "parolacce", type: "mcq", skill: "comprension", modes: ["parolacce"], isVulgar: true, prompt: "Si en una discusión caliente alguien manda a otro 'Vaffanculo / Fanculo', ¿qué nivel de grosería es?", speak: "Ma dai, lascia stare!", phonetic: "LA-sha STA-re", options: ["Insulto directo ('vete a la mierda'); tú nunca lo uses con amigos", "Un saludo amable", "Una felicitación", "Pedir tiempo fuera"], answer: 0, note: "Comprenderlo te evita malentendidos; para cortar una discusión usa 'Lascia stare!' (déjalo así)." },
  { id: "par_08", level: "PAROLACCE", week: "S5", topic: "parolacce", type: "mcq", skill: "comprension", modes: ["parolacce"], isVulgar: true, prompt: "Oyes a alguien quejarse diciendo 'Che stronzo' o 'Che coglione' por una entrada muy sucia. ¿Qué significa?", speak: "Che fallaccio, non si fa!", phonetic: "non si FA", options: ["'Qué cabrón / qué idiota' (insulto fuerte)", "'Qué buen árbitro'", "'Qué buen gol'", "'Qué buena jugada'"], answer: 0, note: "Ambos son insultos fuertes; en la cancha basta con decir 'Che fallaccio!'." }
];