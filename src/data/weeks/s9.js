/* =====================================================================
   js/weeks/s9.js — Semana 9: Falsos amigos avanzados, dobles consonantes
                      y pronunciación fina (50 ejercicios únicos)
   Distribución: 10 en N1, 10 en N2, 10 en N3, 10 en N4, 10 en N5
   ===================================================================== */

export const S9_ITEMS = [
  // =====================================================================
  // S9 · N1 (10 ejercicios: Falsos amigos trampa entre español e italiano)
  // =====================================================================
  {
    id: "S9_N1_1", week: "S9", subLevel: "N1", level: "N1", topic: "falsos_amigos", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "En una reunión con italianos alguien dice: 'Scusa, sono un po' imbarazzato'. ¿Qué le pasa?",
    speak: "Scusa, sono un po' imbarazzato", phonetic: "SO-no un PO im-ba-rat-TSA-to",
    glossary: { imbarazzato: "avergonzado / apenado", incinta: "embarazada" },
    options: ["Está avergonzado / apenado", "Está embarazado", "Está borracho", "Está enojado"],
    optionNotes: [
      "¡Exacto! Falso amigo clásico: 'imbarazzato' = avergonzado/apenado (embarazada se dice 'incinta').",
      "Embarazada se dice 'incinta'.",
      "Borracho se dice 'ubriaco'.",
      "Enojado se dice 'arrabbiato'."
    ],
    answer: 0, note: "Imbarazzato = avergonzado · Incinta = embarazada."
  },
  {
    id: "S9_N1_2", week: "S9", subLevel: "N1", level: "N1", topic: "falsos_amigos", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "En el restaurante piden 'gamberi' y 'aceto'. ¿Qué van a traer a la mesa?",
    speak: "Vorrei dei gamberi con olio e aceto", phonetic: "dei GAM-be-ri kon O-lio e a-CHE-to",
    glossary: { gamberi: "camarones / gambas", aceto: "vinagre" },
    options: ["Camarones y vinagre", "Gansos y aceite", "Cangrejos y ajo", "Almejas y limón"],
    optionNotes: [
      "¡Bien! 'Gamberi' = camarones, 'aceto' = vinagre (aceite es 'olio').",
      "Aceite se dice 'olio'.",
      "Cangrejo es 'granchio' y ajo es 'aglio'.",
      "Almejas es 'vongole'."
    ],
    answer: 0, note: "Olio = aceite · Aceto = vinagre · Gamberi = camarones."
  },
  {
    id: "S9_N1_3", week: "S9", subLevel: "N1", level: "N1", topic: "falsos_amigos", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "Te invitan a casa de un amigo y te dicen: 'Accomodati pure nella camera!'. ¿A dónde te invitan?",
    speak: "Accomodati pure nella camera!", phonetic: "ak-KO-mo-da-ti PU-re NEL-la KA-me-ra",
    glossary: { camera: "habitación / cuarto", "macchina fotografica": "cámara de fotos" },
    options: ["A la habitación / cuarto ('ponte cómodo en el cuarto')", "A tomarte una foto con cámara", "A la oficina", "Al jardín"],
    optionNotes: [
      "¡Correcto! 'Camera' = habitación/recámara (cámara fotográfica se dice 'macchina fotografica').",
      "Cámara de fotos es 'macchina fotografica'.",
      "Oficina es 'ufficio'.",
      "Jardín es 'giardino'."
    ],
    answer: 0, note: "Camera = habitación · Macchina fotografica = cámara."
  },
  {
    id: "S9_N1_4", week: "S9", subLevel: "N1", level: "N1", topic: "falsos_amigos", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "En el bar alguien pide 'un bicchiere d'acqua' y 'un piatto di salame'. ¿Qué es 'bicchiere'?",
    speak: "Un bicchiere d'acqua, per favore", phonetic: "un bik-KIE-re DAK-kua",
    glossary: { bicchiere: "vaso / copa", cucchiaio: "cuchara" },
    options: ["Un vaso", "Una cuchara", "Un tenedor", "Un cuchillo"],
    optionNotes: [
      "¡Exacto! 'Bicchiere' = vaso (cuchara es 'cucchiaio').",
      "Cuchara es 'cucchiaio'.",
      "Tenedor es 'forchetta'.",
      "Cuchillo es 'coltello'."
    ],
    answer: 0, note: "Bicchiere = vaso · Tazza = taza · Cucchiaio = cuchara."
  },
  {
    id: "S9_N1_5", week: "S9", subLevel: "N1", level: "N1", topic: "falsos_amigos", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "Tu compañero dice: 'Domani devo andare dal medico perché ho un dolore al collo'. ¿Qué le duele?",
    speak: "Ho un dolore al collo", phonetic: "ho un do-LO-re al KOL-lo",
    glossary: { collo: "cuello", spalla: "hombro" },
    options: ["El cuello", "El codo", "El hombro", "La espalda"],
    optionNotes: [
      "¡Bien! 'Collo' = cuello (y 'spalla' = hombro, no espalda).",
      "Codo se dice 'gomito'.",
      "Hombro es 'spalla'.",
      "Espalda es 'schiena'."
    ],
    answer: 0, note: "Collo = cuello · Spalla = hombro · Schiena = espalda."
  },
  {
    id: "S9_N1_6", week: "S9", subLevel: "N1", level: "N1", topic: "falsos_amigos", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "Si lees un letrero que dice 'Vietato calpestare l'erba' o 'Uscita di sicurezza', ¿qué significa 'vietato'?",
    speak: "È vietato fumare qui dentro", phonetic: "è vie-TA-to fu-MA-re KUI DEN-tro",
    glossary: { vietato: "prohibido", permesso: "permitido / con permiso" },
    options: ["Prohibido", "Abierto", "Gratis", "Obligatorio"],
    optionNotes: [
      "¡Correcto! 'Vietato' = prohibido (ej. 'Vietato fumare' = prohibido fumar).",
      "Abierto es 'aperto'.",
      "Gratis es 'gratis / gratuito'.",
      "Obligatorio es 'obbligatorio'."
    ],
    answer: 0, note: "'Vietato fumare' = prohibido fumar."
  },
  {
    id: "S9_N1_7", week: "S9", subLevel: "N1", level: "N1", topic: "falsos_amigos", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "En la tienda de ropa ves un cartel que dice 'Saldi!'. ¿Qué significa?",
    speak: "Ci sono i saldi in centro!", phonetic: "chi SO-no i SAL-di in CHEN-tro",
    glossary: { saldi: "rebajas / descuentos de temporada" },
    options: ["¡Rebajas / descuentos!", "Saldos agotados", "Cerrado por inventario", "Solo pago en efectivo"],
    optionNotes: [
      "¡Exacto! 'I saldi' = las rebajas de temporada.",
      "Agotado es 'esaurito'.",
      "Cerrado es 'chiuso'.",
      "Efectivo es 'contanti'."
    ],
    answer: 0, note: "'Saldi' = rebajas."
  },
  {
    id: "S9_N1_8", week: "S9", subLevel: "N1", level: "N1", topic: "falsos_amigos", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "Tu amigo dice: 'I miei parenti vivono a Napoli'. ¿Quiénes viven en Nápoles?",
    speak: "I miei parenti vivono a Napoli", phonetic: "i MIEI pa-REN-ti VI-vo-no a NA-po-li",
    glossary: { parenti: "parientes / familiares", genitori: "padres (papá y mamá)" },
    options: ["Sus parientes / familiares en general", "Solo su papá y su mamá", "Sus compañeros de cuarto", "Sus vecinos"],
    optionNotes: [
      "¡Bien! En italiano 'parenti' = familiares (tíos, primos, abuelos), mientras papá y mamá son 'genitori'.",
      "Papá y mamá se dicen 'genitori'.",
      "Roomies se dicen 'coinquilini'.",
      "Vecinos se dicen 'vicini'."
    ],
    answer: 0, note: "Genitori = padres · Parenti = familiares."
  },
  {
    id: "S9_N1_9", week: "S9", subLevel: "N1", level: "N1", topic: "falsos_amigos", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "En una tienda te dicen: 'Questo zaino è molto caro, invece quello è economico'. ¿Cómo es el primero?",
    speak: "Questo zaino è molto caro", phonetic: "KUES-to DZAI-no è MOL-to KA-ro",
    glossary: { zaino: "mochila", caro: "costoso / querido" },
    options: ["Muy costoso / caro", "Muy barato", "Muy pesado", "Muy pequeño"],
    optionNotes: [
      "¡Exacto! 'Caro' significa 'costoso' (y antes de un nombre significa 'querido', ej. 'Caro amico').",
      "Barato es 'economico / a buon prezzo'.",
      "Pesado es 'pesante'.",
      "Pequeño es 'piccolo'."
    ],
    answer: 0, note: "'Zaino' = mochila (la Z inicial suena 'dz')."
  },
  {
    id: "S9_N1_10", week: "S9", subLevel: "N1", level: "N1", topic: "falsos_amigos", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "Al pedir comida para llevar el mesero pregunta: 'Da mangiare qui o da asporto?'. ¿Qué es 'da asporto'?",
    speak: "Due pizze da asporto, per favore", phonetic: "DU-e PIT-tse da as-POR-to",
    glossary: { "da asporto": "para llevar" },
    options: ["Para llevar (take away)", "Para comer aquí", "Con extra queso", "Sin gluten"],
    optionNotes: [
      "¡Correcto! 'Da asporto' = para llevar (y 'portare via' también se usa muchísimo).",
      "Para comer aquí es 'da mangiare qui'.",
      "Extra queso es 'con formaggio extra'.",
      "Sin gluten es 'senza glutine'."
    ],
    answer: 0, note: "'Da asporto' / 'da portare via' = para llevar."
  },

  // =====================================================================
  // S9 · N2 (10 ejercicios: Dobles consonantes que cambian el significado)
  // =====================================================================
  {
    id: "S9_N2_1", week: "S9", subLevel: "N2", level: "N2", topic: "pronunciacion", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "Trampa de doble consonante: 'Che bella serata, che bella notte!' vs 'Ho scritto due note'. ¿Qué significa cada una?",
    speak: "Notte (noche) vs Note (notas)", phonetic: "NOT-te vs NO-te",
    options: ["'Notte' (doble T) = noche · 'Note' (una T) = notas", "'Notte' = notas · 'Note' = noche", "Ambas significan noche", "Ambas significan notas"],
    optionNotes: [
      "¡Exacto! Alargar esa doble T marca la diferencia entre 'noche' y 'notas'.",
      "Están al revés.",
      "No significan lo mismo.",
      "No significan lo mismo."
    ],
    answer: 0, note: "Notte (noche) · Note (notas)."
  },
  {
    id: "S9_N2_2", week: "S9", subLevel: "N2", level: "N2", topic: "pronunciacion", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "Cuidado al pedir en un bar: 'Vorrei una penna' (pluma/pasta) vs 'Pena' (pena/lástima). ¿Cómo suena 'penna'?",
    speak: "Hai una penna da prestarmi?", phonetic: "hai u-na PEN-na da pres-TAR-mi",
    glossary: { penna: "pluma / bolígrafo", prestare: "prestar" },
    options: ["Con doble N alargada ('pen-na')", "Con una N rápida ('pe-na')", "Como 'peña'", "La segunda N es muda"],
    optionNotes: [
      "¡Bien! Doble N = 'pen-na' (pluma o pasta penne).",
      "Con una N dirías 'pena' (lástima).",
      "En italiano 'ñ' se escribe 'gn', nunca 'nn'.",
      "Ninguna consonante es muda en italiano."
    ],
    answer: 0, note: "NN = N doble alargada · GN = Ñ."
  },
  {
    id: "S9_N2_3", week: "S9", subLevel: "N2", level: "N2", topic: "falsos_amigos", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "En el supermercado buscas 'champiñones' o 'setas' para tu pizza. En italiano pides:",
    speak: "Una pizza ai funghi, per favore", phonetic: "u-na PIT-tsa ai FUN-gi",
    glossary: { funghi: "champiñones / hongos" },
    options: ["Funghi", "Fungi", "Gamberi", "Cipolle"],
    optionNotes: [
      "¡Correcto! Plural de 'fungo' lleva H para mantener el sonido duro: 'funghi' (fun-gui).",
      "Sin H ('fungi') sonaría 'funyi', lo cual es incorrecto.",
      "'Gamberi' son camarones.",
      "'Cipolle' son cebollas."
    ],
    answer: 0, note: "Fungo → funghi · Spaghetto → spaghetti (la H conserva la G dura)."
  },
  {
    id: "S9_N2_4", week: "S9", subLevel: "N2", level: "N2", topic: "falsos_amigos", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "Tu compañero dice: 'Non ho capito bene, puoi ripetere più lentamente?'. ¿Qué te pide?",
    speak: "Puoi ripetere più lentamente?", phonetic: "PUOI ri-PE-te-re PIÙ len-ta-MEN-te",
    glossary: { ripetere: "repetir", lentamente: "despacio / lentamente" },
    options: ["Que repitas más despacio", "Que hables más fuerte", "Que escribas en el pizarrón", "Que te vayas rápido"],
    optionNotes: [
      "¡Exacto! Frase salvavidas cuando un italiano habla a mil por hora.",
      "Más fuerte sería 'più forte'.",
      "Escribir es 'scrivere'.",
      "Rápido es 'velocemente'."
    ],
    answer: 0, note: "'Puoi ripetere più lentamente?' = ¿puedes repetir más despacio?"
  },
  {
    id: "S9_N2_5", week: "S9", subLevel: "N2", level: "N2", topic: "pronunciacion", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "Contraste de doble consonante: 'Sono sette euro' (7) vs 'Ho molta sete' (sed). ¿Cuál lleva doble T?",
    speak: "Sono sette euro e ho molta sete", phonetic: "SO-no SET-te EU-ro e ho MOL-ta SE-te",
    options: ["'Sette' (7) lleva doble T; 'sete' (sed) lleva una sola T", "'Sete' lleva doble T y 'sette' una", "Ambas llevan doble T", "Ninguna lleva doble T"],
    optionNotes: [
      "¡Bien! Sette (7) = 'set-te' · Sete (sed) = 'se-te'.",
      "Están al revés.",
      "Solo el número 7 lleva doble T.",
      "El número 7 sí lleva doble T."
    ],
    answer: 0, note: "Sette (7) vs Sete (sed)."
  },
  {
    id: "S9_N2_6", week: "S9", subLevel: "N2", level: "N2", topic: "falsos_amigos", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "En una tienda te preguntan: 'Paghi in contanti o con la carta?'. ¿Qué te preguntan?",
    speak: "Paghi in contanti o con la carta?", phonetic: "PA-gi in kon-TAN-ti o kon la KAR-ta",
    glossary: { contanti: "efectivo", carta: "tarjeta" },
    options: ["¿Pagas en efectivo o con tarjeta?", "¿Pagas ahora o después?", "¿Quieres bolsa o caja?", "¿Quieres recibo o factura?"],
    optionNotes: [
      "¡Correcto! 'In contanti' = en efectivo, 'con la carta' = con tarjeta.",
      "No pregunta cuándo pagas.",
      "Bolsa es 'sacchetto / busta'.",
      "Recibo es 'scontrino'."
    ],
    answer: 0, note: "In contanti (efectivo) · Con la carta (tarjeta) · Lo scontrino (ticket)."
  },
  {
    id: "S9_N2_7", week: "S9", subLevel: "N2", level: "N2", topic: "falsos_amigos", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Quieres pedir la llave de tu cuarto o departamento ('llave' en italiano es):",
    speak: "Scusa, hai tu le chiavi di casa?", phonetic: "SKU-za, hai TU le KIA-vi di KA-za",
    glossary: { chiave: "llave (plural: chiavi)" },
    options: ["La chiave / le chiavi", "La porta", "La finestra", "La borsa"],
    optionNotes: [
      "¡Exacto! 'La chiave' (suena 'kia-ve') = la llave.",
      "'Porta' es puerta.",
      "'Finestra' es ventana.",
      "'Borsa' es bolsa/mochila."
    ],
    answer: 0, note: "CH + I + A = KIA ('chiave' = kiave)."
  },
  {
    id: "S9_N2_8", week: "S9", subLevel: "N2", level: "N2", topic: "pronunciacion", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "Diferencia entre 'caro' (costoso) y 'carro' (carroza/vagón): ¿cómo suena la doble R en 'birra' y 'carro'?",
    speak: "Una birra fresca!", phonetic: "u-na BIR-ra FRES-ka",
    options: ["Vibrante fuerte como la 'rr' de 'perro' en español", "Suave como la 'r' de 'caro'", "Como 'g' francesa", "Es muda"],
    optionNotes: [
      "¡Eso! En italiano 'rr' suena fuerte igual que en 'perro' o 'carro' en español.",
      "Una sola 'r' suena suave (como en 'caro').",
      "No es gutural.",
      "No es muda."
    ],
    answer: 0, note: "En esto el italiano es idéntico al español: caro (r suave) vs carro/birra (rr fuerte)."
  },
  {
    id: "S9_N2_9", week: "S9", subLevel: "N2", level: "N2", topic: "falsos_amigos", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "Si un amigo te dice: 'Ci vediamo davanti al negozio di scarpe', ¿dónde te espera?",
    speak: "Ci vediamo davanti al negozio di scarpe", phonetic: "da-VAN-ti al ne-GOT-tsio di SKAR-pe",
    glossary: { negozio: "tienda", scarpe: "zapatos / tenis" },
    options: ["Enfrente de la zapatería / tienda de zapatos", "Enfrente de la oficina de negocios", "Enfrente de la farmacia", "Enfrente de la estación"],
    optionNotes: [
      "¡Bien! 'Negozio' = tienda/comercio y 'scarpe' = zapatos/tenis.",
      "Negocio/empresa es 'affare / azienda'.",
      "Farmacia es 'farmacia'.",
      "Estación es 'stazione'."
    ],
    answer: 0, note: "Negozio = tienda · Scarpe = zapatos/tenis."
  },
  {
    id: "S9_N2_10", week: "S9", subLevel: "N2", level: "N2", topic: "falsos_amigos", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "Quieres decir 'Voy en coche / auto' (en Italia al coche le dicen 'la macchina'):",
    speak: "Andiamo in macchina!", phonetic: "an-DIA-mo in MAK-ki-na",
    glossary: { macchina: "coche / auto" },
    options: ["Andiamo in macchina!", "Andiamo in treno!", "Andiamo a piedi!", "Andiamo in bici!"],
    optionNotes: [
      "¡Correcto! 'La macchina' = el coche/carro (y 'a piedi' = caminando).",
      "'Treno' es tren.",
      "'A piedi' es a pie.",
      "'In bici' es en bicicleta."
    ],
    answer: 0, note: "In macchina (en coche) · In bici (en bici) · A piedi (a pie)."
  },

  // =====================================================================
  // S9 · N3 (10 ejercicios: Laboratorio fonético C, G, H, GN, GLI, SC, Z)
  // =====================================================================
  {
    id: "S9_N3_1", week: "S9", subLevel: "N3", level: "N3", topic: "pronunciacion", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "👂 Escucha el audio y elige exactamente qué frase dijeron:",
    speak: "Vorrei dei gamberi con olio e aceto", phonetic: "dei GAM-be-ri kon O-lio e a-CHE-to",
    options: ["Vorrei dei gamberi con olio e aceto", "Un bicchiere d'acqua, per favore", "Paghi in contanti o con la carta?", "Due pizze da asporto, per favore"],
    optionNotes: [
      "¡Buen oído! 'Gamberi' (g+a = ga) y 'aceto' (c+e = che).",
      "No pidió agua.",
      "No preguntó forma de pago.",
      "No pidió pizzas."
    ],
    answer: 0, note: "G + A = GA · C + E = CHE."
  },
  {
    id: "S9_N3_2", week: "S9", subLevel: "N3", level: "N3", topic: "pronunciacion", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "¿Cuál de estas 4 palabras se pronuncia con 'K' dura (como 'casa')?",
    speak: "Chiavi, cinema, centro, cibo", phonetic: "KIA-vi, CHI-ne-ma, CHEN-tro, CHI-bo",
    options: ["Chiavi (llaves — lleva H después de C)", "Cinema (cine)", "Centro (centro)", "Cibo (comida)"],
    optionNotes: [
      "¡Exacto! La H en 'chiavi' obliga a que suene 'kiavi'.",
      "'Cinema' suena 'chinema'.",
      "'Centro' suena 'chentro'.",
      "'Cibo' suena 'chibo'."
    ],
    answer: 0, note: "CHI / CHE = KI / KE · CI / CE = CHI / CHE."
  },
  {
    id: "S9_N3_3", week: "S9", subLevel: "N3", level: "N3", topic: "pronunciacion", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "Igual que la H endurece, la 'I' muda suaviza: ¿Cómo se pronuncia 'gioco' (juego) y 'già' (ya)?",
    speak: "Gioco e già", phonetic: "YO-ko e YA",
    options: ["'yoko' y 'ya' (la 'i' solo sirve para que la G suene suave ante O/A)", "'gi-o-ko' y 'gi-a'", "'hoko' y 'ha'", "'goko' y 'ga'"],
    optionNotes: [
      "¡Crack! Esa 'i' es solo un marcador ortográfico suave, no se pronuncia separada.",
      "No se separa en dos sílabas.",
      "No suena como J española.",
      "No suena dura como 'gato'."
    ],
    answer: 0, note: "CIA / CIO / CIU = cha, cho, chu · GIA / GIO / GIU = ya, yo, yu."
  },
  {
    id: "S9_N3_4", week: "S9", subLevel: "N3", level: "N3", topic: "pronunciacion", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "👂 Escucha el audio y marca la frase exacta:",
    speak: "Puoi ripetere più lentamente?", phonetic: "PUOI ri-PE-te-re PIÙ len-ta-MEN-te",
    options: ["Puoi ripetere più lentamente?", "Scusa, hai tu le chiavi di casa?", "Ci vediamo davanti al negozio di scarpe", "È vietato fumare qui dentro"],
    optionNotes: [
      "¡Exacto! 'Puoi ripetere più lentamente?'.",
      "No preguntó por las llaves.",
      "No mencionó la zapatería.",
      "No dijo 'vietato fumare'."
    ],
    answer: 0, note: "Frase clave de supervivencia auditiva."
  },
  {
    id: "S9_N3_5", week: "S9", subLevel: "N3", level: "N3", topic: "pronunciacion", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "¿Cómo suena la letra 'Z' en 'pizza', 'ragazzi' y 'zaino'?",
    speak: "Pizza, ragazzi, zaino", phonetic: "PIT-tsa, ra-GAT-tsi, DZAI-no",
    options: ["Como 'TS' ('pitsa', 'ragatsi') o 'DZ' ('dzaino'), nunca como S/Z española", "Como 'S' suave", "Como 'TH' inglesa", "Es muda"],
    optionNotes: [
      "¡Bien! La Z italiana siempre tiene un golpe dental: 'ts' o 'dz'.",
      "No suena como S.",
      "No suena como Z castellana.",
      "Siempre se pronuncia."
    ],
    answer: 0, note: "Grazie = gratsie · Pizza = pitsa · Zaino = dzaino."
  },
  {
    id: "S9_N3_6", week: "S9", subLevel: "N3", level: "N3", topic: "pronunciacion", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "Elige la palabra que contiene el sonido 'Ñ' (escrito 'gn' en italiano):",
    speak: "Gnocchi, bagno, montagna, compagno", phonetic: "ÑOK-ki, BA-ño, mon-TA-ña, kom-PA-ño",
    options: ["Compagno (compañero — 'gn' = ñ)", "Pannolino (pañal — doble n)", "Innocente (inocente)", "Anno (año)"],
    optionNotes: [
      "¡Correcto! 'GN' siempre suena como Ñ ('compagno' = kompaño).",
      "'NN' es una N alargada, no Ñ.",
      "'NN' es N alargada.",
      "'Anno' se pronuncia 'an-no', no 'año'."
    ],
    answer: 0, note: "GN = Ñ · NN = N doble."
  },
  {
    id: "S9_N3_7", week: "S9", subLevel: "N3", level: "N3", topic: "pronunciacion", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "👂 Escucha el audio y selecciona qué frase escuchaste:",
    speak: "Paghi in contanti o con la carta?", phonetic: "PA-gi in kon-TAN-ti o kon la KAR-ta",
    options: ["Paghi in contanti o con la carta?", "Andiamo in macchina!", "Questo zaino è molto caro", "Ci sono i saldi in centro!"],
    optionNotes: [
      "¡Buen oído! 'Paghi in contanti o con la carta?'.",
      "No dijo 'andiamo in macchina'.",
      "No mencionó la mochila.",
      "No dijo 'saldi'."
    ],
    answer: 0, note: "'Paghi' lleva H para mantener la G dura ('pa-gui')."
  },
  {
    id: "S9_N3_8", week: "S9", subLevel: "N3", level: "N3", topic: "pronunciacion", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "Contraste de SC: 'pesce' (pescado) vs 'mosca' (mosca). ¿Cómo suena cada una?",
    speak: "Pesce e mosca", phonetic: "PE-she e MOS-ka",
    options: ["'peshe' (SC+E = SH) vs 'moska' (SC+A = SK)", "Ambas suenan 'sk'", "Ambas suenan 'sh'", "'peche' vs 'mosha'"],
    optionNotes: [
      "¡Exacto! SC + E/I = SH · SC + A/O/U = SK.",
      "No suenan igual.",
      "No suenan igual.",
      "Orden invertido."
    ],
    answer: 0, note: "Pesce (peshe) · Bruschetta (brusketta, porque lleva H)."
  },
  {
    id: "S9_N3_9", week: "S9", subLevel: "N3", level: "N3", topic: "gramatica", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "¿Por qué 'bruschetta' y 'spaghetti' llevan una H en medio?",
    speak: "Bruschetta e spaghetti", phonetic: "brus-KET-ta e spa-GET-ti",
    options: ["Para que 'sc+e' suene 'ske' (y no 'she') y 'g+e' suene 'gue' (y no 'ye')", "No sirven para nada", "Indican que son palabras extranjeras", "Para alargar la vocal"],
    optionNotes: [
      "¡Bien! La H siempre es el escudo duro ante E e I.",
      "Tienen una función fonética exacta.",
      "Son palabras 100% italianas.",
      "No alargan la vocal."
    ],
    answer: 0, note: "Sin H serían 'brushetta' y 'spayetti'."
  },
  {
    id: "S9_N3_10", week: "S9", subLevel: "N3", level: "N3", topic: "pronunciacion", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "👂 Escucha el audio y elige la opción correcta:",
    speak: "Una pizza ai funghi, per favore", phonetic: "u-na PIT-tsa ai FUN-gi, per fa-VO-re",
    options: ["Una pizza ai funghi, per favore", "Accomodati pure nella camera!", "Ho un dolore al collo", "I miei parenti vivono a Napoli"],
    optionNotes: [
      "¡Muy bien! 'Funghi' = champiñones.",
      "No mencionó la habitación.",
      "No mencionó dolor de cuello.",
      "No mencionó Nápoles."
    ],
    answer: 0, note: "'Ai funghi' = de champiñones."
  },

  // =====================================================================
  // S9 · N4 (10 ejercicios: Armar oraciones con falsos amigos y fonética)
  // =====================================================================
  {
    id: "S9_N4_1", week: "S9", subLevel: "N4", level: "N4", topic: "falsos_amigos", type: "sentence_builder", skill: "produccion", modes: ["normal", "noche"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#1e293b"/><text x="18" y="46" font-size="26">🍕 📦 🚶‍♂️</text><text x="12" y="18" fill="#38bdf8" font-size="11" font-weight="bold">PEDIR PARA LLEVAR</text></svg>`,
    prompt: "Arma el pedido: 'Quisiera dos pizzas de champiñones para llevar'",
    speak: "Vorrei due pizze ai funghi da asporto", phonetic: "vor-REI DU-e PIT-tse ai FUN-gi da as-POR-to",
    targetTokens: ["Vorrei", "due", "pizze", "ai", "funghi", "da", "asporto"], extraTokens: ["fungi", "gamberi"],
    options: ["Vorrei due pizze ai funghi da asporto"], optionNotes: ["¡Exacto! 'Funghi' con H + 'da asporto'."], answer: 0, note: "'Da asporto' = para llevar."
  },
  {
    id: "S9_N4_2", week: "S9", subLevel: "N4", level: "N4", topic: "falsos_amigos", type: "sentence_builder", skill: "produccion", modes: ["normal"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#0f172a"/><text x="18" y="46" font-size="26">🔑 🏠 ❓</text><text x="12" y="18" fill="#34d399" font-size="11" font-weight="bold">LLAVES Y COCHE</text></svg>`,
    prompt: "Arma la pregunta: 'Disculpa, ¿tienes tú las llaves del coche?'",
    speak: "Scusa hai tu le chiavi della macchina", phonetic: "SKU-za hai TU le KIA-vi DEL-la MAK-ki-na",
    targetTokens: ["Scusa", "hai", "tu", "le", "chiavi", "della", "macchina"], extraTokens: ["sei", "camera"],
    options: ["Scusa hai tu le chiavi della macchina"], optionNotes: ["¡Perfecto!"], answer: 0, note: "'Le chiavi della macchina'."
  },
  {
    id: "S9_N4_3", week: "S9", subLevel: "N4", level: "N4", topic: "pronunciacion", type: "sentence_builder", skill: "produccion", modes: ["normal"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#312e81"/><text x="18" y="46" font-size="26">🐢 🗣️ 🙏</text><text x="12" y="18" fill="#e0e7ff" font-size="11" font-weight="bold">PEDIR QUE HABLEN DESPACIO</text></svg>`,
    prompt: "Arma la frase: 'No entendí bien, ¿puedes repetir más despacio?'",
    speak: "Non ho capito bene puoi ripetere più lentamente", phonetic: "non ho ka-PI-to BE-ne PUOI ri-PE-te-re PIÙ len-ta-MEN-te",
    targetTokens: ["Non", "ho", "capito", "bene", "puoi", "ripetere", "più", "lentamente"], extraTokens: ["posso", "veloce"],
    options: ["Non ho capito bene puoi ripetere più lentamente"], optionNotes: ["¡Impecable!"], answer: 0, note: "Frase de oro en cualquier plática."
  },
  {
    id: "S9_N4_4", week: "S9", subLevel: "N4", level: "N4", topic: "falsos_amigos", type: "sentence_builder", skill: "produccion", modes: ["normal", "noche"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#064e3b"/><text x="18" y="46" font-size="26">💳 💵 🧾</text><text x="12" y="18" fill="#a7f3d0" font-size="11" font-weight="bold">PAGAR EN CAJA</text></svg>`,
    prompt: "Arma la respuesta: 'Pago con tarjeta, ¿me das el recibo por favor?'",
    speak: "Pago con la carta mi dai lo scontrino per favore", phonetic: "PA-go kon la KAR-ta mi DAI lo skon-TRI-no per fa-VO-re",
    glossary: { scontrino: "ticket / recibo de compra" },
    targetTokens: ["Pago", "con", "la", "carta", "mi", "dai", "lo", "scontrino", "per", "favore"], extraTokens: ["contanti", "il"],
    options: ["Pago con la carta mi dai lo scontrino per favore"], optionNotes: ["¡100% real en cualquier tienda de Italia!"], answer: 0, note: "'Lo scontrino' usa el artículo 'lo' porque empieza con S + consonante."
  },
  {
    id: "S9_N4_5", week: "S9", subLevel: "N4", level: "N4", topic: "pronunciacion", type: "sentence_builder", skill: "produccion", modes: ["normal", "noche"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#3b0764"/><text x="18" y="46" font-size="26">🍝 🥖 🧄</text><text x="12" y="18" fill="#f3e8ff" font-size="11" font-weight="bold">FONÉTICA GH Y SCH</text></svg>`,
    prompt: "Arma el pedido: 'Para mí una bruschetta y unos spaghetti por favor'",
    speak: "Per me una bruschetta e degli spaghetti per favore", phonetic: "per ME u-na brus-KET-ta e DE-li spa-GET-ti",
    targetTokens: ["Per", "me", "una", "bruschetta", "e", "degli", "spaghetti", "per", "favore"], extraTokens: ["i", "io"],
    options: ["Per me una bruschetta e degli spaghetti per favore"], optionNotes: ["¡Crack! 'Degli spaghetti' (unos espaguetis)."], answer: 0, note: "Spaghetti es plural, por eso lleva 'degli'."
  },
  {
    id: "S9_N4_6", week: "S9", subLevel: "N4", level: "N4", topic: "falsos_amigos", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "Quieres pedir un vaso de agua y una cuchara: 'Un ___ d'acqua e un ___ per favore.'",
    speak: "Un bicchiere d'acqua e un cucchiaio", phonetic: "un bik-KIE-re DAK-kua e un kuk-KIA-io",
    options: ["bicchiere / cucchiaio", "cucchiaio / bicchiere", "vaso / cuchara", "piatto / forchetta"],
    optionNotes: [
      "¡Exacto! Bicchiere = vaso · Cucchiaio = cuchara.",
      "Están invertidos.",
      "Esas palabras son español.",
      "Eso es plato y tenedor."
    ],
    answer: 0, note: "Bicchiere (vaso), cucchiaio (cuchara), forchetta (tenedor), coltello (cuchillo)."
  },
  {
    id: "S9_N4_7", week: "S9", subLevel: "N4", level: "N4", topic: "falsos_amigos", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "Aviso en la pared: 'Está prohibido fumar aquí adentro' → 'È ___ fumare qui dentro.'",
    speak: "È vietato fumare qui dentro", phonetic: "è vie-TA-to fu-MA-re KUI DEN-tro",
    options: ["vietato", "permesso", "aperto", "caro"],
    optionNotes: [
      "¡Bien! 'Vietato' = prohibido.",
      "'Permesso' es permitido.",
      "'Aperto' es abierto.",
      "'Caro' es costoso."
    ],
    answer: 0, note: "'Vietato' = prohibido."
  },
  {
    id: "S9_N4_8", week: "S9", subLevel: "N4", level: "N4", topic: "falsos_amigos", type: "sentence_builder", skill: "produccion", modes: ["normal"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#1e293b"/><text x="18" y="46" font-size="26">👟 🛍️ 🏷️</text><text x="12" y="18" fill="#fbbf24" font-size="11" font-weight="bold">REBAJAS EN LA TIENDA</text></svg>`,
    prompt: "Arma la frase: 'Hay rebajas en esta tienda de zapatos'",
    speak: "Ci sono i saldi in questo negozio di scarpe", phonetic: "chi SO-no i SAL-di in KUES-to ne-GOT-tsio di SKAR-pe",
    targetTokens: ["Ci", "sono", "i", "saldi", "in", "questo", "negozio", "di", "scarpe"], extraTokens: ["C'è", "caro"],
    options: ["Ci sono i saldi in questo negozio di scarpe"], optionNotes: ["¡Impecable!"], answer: 0, note: "Saldi + negozio di scarpe."
  },
  {
    id: "S9_N4_9", week: "S9", subLevel: "N4", level: "N4", topic: "falsos_amigos", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "Quieres decir 'Mis padres viven en México' (papá y mamá): 'I miei ___ vivono in Messico.'",
    speak: "I miei genitori vivono in Messico", phonetic: "i MIEI ye-ni-TO-ri VI-vo-no in MES-si-ko",
    options: ["genitori", "parenti", "amici", "ragazzi"],
    optionNotes: [
      "¡Correcto! 'Genitori' = padres (papá y mamá).",
      "'Parenti' son parientes/familiares en general.",
      "'Amici' son amigos.",
      "'Ragazzi' son chavos."
    ],
    answer: 0, note: "I miei genitori = mis padres."
  },
  {
    id: "S9_N4_10", week: "S9", subLevel: "N4", level: "N4", topic: "pronunciacion", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "Elige la escritura correcta para '7 cervezas frías': '___ birre fredde.'",
    speak: "Sette birre fredde", phonetic: "SET-te BIR-re FRED-de",
    options: ["Sette", "Sete", "Siete", "Setti"],
    optionNotes: [
      "¡Exacto! El número 7 siempre lleva doble T ('Sette').",
      "'Sete' significa sed.",
      "'Siete' es 'ustedes son'.",
      "'Setti' no existe."
    ],
    answer: 0, note: "Sette = 7."
  },

  // =====================================================================
  // S9 · N5 (10 ejercicios: Jefe de Semana 9 — Radar anti-trampas y oído)
  // =====================================================================
  {
    id: "S9_N5_1", week: "S9", subLevel: "N5", level: "N5", topic: "falsos_amigos", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "👑 Reto S9: Traduce esta frase llena de falsos amigos sin caer en ninguno: 'I miei genitori hanno lasciato la macchina davanti al negozio, ma hanno dimenticato le chiavi sulla tavola!'",
    speak: "I miei genitori hanno lasciato la macchina davanti al negozio, ma hanno dimenticato le chiavi sulla tavola!", phonetic: "i MIEI ye-ni-TO-ri AN-no la-SHIA-to la MAK-ki-na da-VAN-ti al ne-GOT-tsio...",
    options: ["Mis padres dejaron el coche enfrente de la tienda, pero olvidaron las llaves sobre la mesa", "Mis parientes dejaron la cámara enfrente de la oficina y olvidaron las claves en la tabla", "Mis amigos compraron un carro nuevo y perdieron sus cosas en el bar", "Mis hermanos estacionaron lejos y cerraron la puerta"],
    optionNotes: [
      "¡Crack total! Genitori = padres, macchina = coche, negozio = tienda, chiavi = llaves, tavola = mesa.",
      "Caíste en cinco falsos amigos.",
      "No habla de comprar ni de bar.",
      "No habla de hermanos ni estacionar lejos."
    ],
    answer: 0, note: "Cero trampas de traducción."
  },
  {
    id: "S9_N5_2", week: "S9", subLevel: "N5", level: "N5", topic: "pronunciacion", type: "sentence_builder", skill: "produccion", modes: ["normal"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#312e81"/><text x="18" y="46" font-size="26">👑 🍤 🥗</text><text x="12" y="18" fill="#e0e7ff" font-size="11" font-weight="bold">JEFE S9 · PEDIDO GOURMET</text></svg>`,
    prompt: "👑 Arma la frase: 'Quisiera camarones con aceite y vinagre y un vaso de agua'",
    speak: "Vorrei dei gamberi con olio e aceto e un bicchiere d'acqua", phonetic: "vor-REI dei GAM-be-ri kon O-lio e a-CHE-to e un bik-KIE-re DAK-kua",
    targetTokens: ["Vorrei", "dei", "gamberi", "con", "olio", "e", "aceto", "e", "un", "bicchiere", "d'acqua"], extraTokens: ["cucchiaio", "burro"],
    options: ["Vorrei dei gamberi con olio e aceto e un bicchiere d'acqua"], optionNotes: ["¡Nivel nativo en cualquier trattoria!"], answer: 0, note: "Gamberi, olio, aceto, bicchiere."
  },
  {
    id: "S9_N5_3", week: "S9", subLevel: "N5", level: "N5", topic: "pronunciacion", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "👑 Reto S9: Relaciona cada combinación de letras con su sonido exacto en italiano: 'GN', 'GLI', 'SC+E', 'CH+I':",
    speak: "Bagno, maglia, pesce, chiavi", phonetic: "BA-ño, MA-lia, PE-she, KIA-vi",
    options: ["Ñ · LL suave · SH · KI", "N · G · SK · CHI", "Y · L · CH · SHI", "M · J · S · K"],
    optionNotes: [
      "¡Perfecto! Dominas el código completo de lectura del italiano.",
      "Esos sonidos no corresponden.",
      "Están mezclados.",
      "No corresponden."
    ],
    answer: 0, note: "Con estas 4 reglas puedes leer cualquier palabra en italiano sin dudar."
  },
  {
    id: "S9_N5_4", week: "S9", subLevel: "N5", level: "N5", topic: "falsos_amigos", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "👑 Reto S9: Diferencia entre 'imbarazzato', 'incinta', 'collo' y 'spalla':",
    speak: "Imbarazzato, incinta, collo, spalla", phonetic: "im-ba-rat-TSA-to, in-CHIN-ta, KOL-lo, SPAL-la",
    options: ["Avergonzado · Embarazada · Cuello · Hombro", "Embarazado · Inocente · Codo · Espalda", "Cansado · Enojado · Cabeza · Brazo", "Apenado · Feliz · Pecho · Pierna"],
    optionNotes: [
      "¡Exacto! Cuatro falsos amigos que suelen confundir a todos los hispanohablantes.",
      "Esas son las trampas clásicas.",
      "No corresponde a cabeza ni brazo.",
      "No corresponde a pecho ni pierna."
    ],
    answer: 0, note: "Radar anti-falsos amigos al 100%."
  },
  {
    id: "S9_N5_5", week: "S9", subLevel: "N5", level: "N5", topic: "falsos_amigos", type: "sentence_builder", skill: "produccion", modes: ["normal"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#064e3b"/><text x="18" y="46" font-size="26">🎒 💸 🏷️</text><text x="12" y="18" fill="#a7f3d0" font-size="11" font-weight="bold">JEFE S9 · COMPRAS</text></svg>`,
    prompt: "👑 Arma la frase: 'Esta mochila es demasiado cara, mejor espero las rebajas'",
    speak: "Questo zaino è troppo caro meglio aspettare i saldi", phonetic: "KUES-to DZAI-no è TROP-po KA-ro ME-lio as-pet-TA-re i SAL-di",
    targetTokens: ["Questo", "zaino", "è", "troppo", "caro", "meglio", "aspettare", "i", "saldi"], extraTokens: ["economico", "borse"],
    options: ["Questo zaino è troppo caro meglio aspettare i saldi"], optionNotes: ["¡Impecable!"], answer: 0, note: "'Aspettare i saldi' = esperar las rebajas."
  },
  {
    id: "S9_N5_6", week: "S9", subLevel: "N5", level: "N5", topic: "pronunciacion", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "👑 Reto S9: ¿Cuál de estos pares cambia de significado únicamente por tener una consonante doble?",
    speak: "Pala/palla, note/notte, sete/sette, caro/carro", phonetic: "PA-la/PAL-la, NO-te/NOT-te, SE-te/SET-te, KA-ro/KAR-ro",
    options: ["Todos: pala/palla, note/notte, sete/sette y caro/carro", "Ninguno, las dobles no cambian nada", "Solo caro/carro", "Solo note/notte"],
    optionNotes: [
      "¡Bien! En italiano las dobles consonantes ('doppie') siempre tienen valor distintivo.",
      "Sí cambian por completo el significado.",
      "Los cuatro pares cambian.",
      "Los cuatro pares cambian."
    ],
    answer: 0, note: "Marca siempre las dobles consonantes con una micro-pausa."
  },
  {
    id: "S9_N5_7", week: "S9", subLevel: "N5", level: "N5", topic: "falsos_amigos", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "👑 Reto S9: Estás en la habitación de un amigo ('camera') y preguntas si puedes abrir la ventana ('finestra'):",
    speak: "Scusa, posso aprire la finestra della camera?", phonetic: "POS-so a-PRI-re la fi-NES-tra DEL-la KA-me-ra",
    options: ["Posso aprire la finestra della camera?", "Posso chiudere la porta della macchina?", "Posso prendere il cucchiaio del negozio?", "Posso pagare lo scontrino del collo?"],
    optionNotes: [
      "¡Exacto! 'Aprire la finestra della camera' = abrir la ventana de la habitación.",
      "Eso habla de cerrar la puerta del coche.",
      "Mezcla palabras sin relación.",
      "Mezcla palabras sin relación."
    ],
    answer: 0, note: "'Finestra' = ventana · 'Porta' = puerta."
  },
  {
    id: "S9_N5_8", week: "S9", subLevel: "N5", level: "N5", topic: "pronunciacion", type: "sentence_builder", skill: "produccion", modes: ["normal"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#1e293b"/><text x="18" y="46" font-size="26">🚫 🚬 🏢</text><text x="12" y="18" fill="#38bdf8" font-size="11" font-weight="bold">JEFE S9 · AVISO OFICIAL</text></svg>`,
    prompt: "👑 Arma la frase: 'Aquí adentro está prohibido fumar, vamos afuera'",
    speak: "Qui dentro è vietato fumare andiamo fuori", phonetic: "KUI DEN-tro è vie-TA-to fu-MA-re an-DIA-mo FUO-ri",
    targetTokens: ["Qui", "dentro", "è", "vietato", "fumare", "andiamo", "fuori"], extraTokens: ["permesso", "dietro"],
    options: ["Qui dentro è vietato fumare andiamo fuori"], optionNotes: ["¡100% natural!"], answer: 0, note: "'È vietato fumare' + 'andiamo fuori'."
  },
  {
    id: "S9_N5_9", week: "S9", subLevel: "N5", level: "N5", topic: "falsos_amigos", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "👑 Reto S9: Si el cajero te dice 'Ecco lo scontrino e il resto', ¿qué te entrega?",
    speak: "Ecco lo scontrino e il resto!", phonetic: "EK-ko lo skon-TRI-no e il RES-to",
    glossary: { ecco: "aquí tienes / aquí está", resto: "cambio / feria (dinero)" },
    options: ["El ticket de compra y tu cambio", "La cuenta y la propina", "La bolsa y las llaves", "El menú y el vaso"],
    optionNotes: [
      "¡Crack! 'Scontrino' = ticket/recibo, 'il resto' = el cambio (cuando pagas en efectivo).",
      "Propina es 'mancia'.",
      "Bolsa es 'sacchetto' y llaves es 'chiavi'.",
      "Menú es 'menù'."
    ],
    answer: 0, note: "'Il resto' = el cambio (dinero)."
  },
  {
    id: "S9_N5_10", week: "S9", subLevel: "N5", level: "N5", topic: "pronunciacion", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "👑 Cierre S9: Pides tu comida para llevar y pagas en efectivo con total fluidez:",
    speak: "Due pizze ai funghi da asporto, pago in contanti, grazie!", phonetic: "DU-e PIT-tse ai FUN-gi da as-POR-to, PA-go in kon-TAN-ti, GRAT-tsie",
    options: ["Due pizze ai funghi da asporto, pago in contanti, grazie!", "Due pizze ai fungi da trasporto, pago in carta, prego!", "Due camere ai gamberi da finestra, pago in resto, scusa!", "Due penne al collo da saldi, pago in genitori, ciao!"],
    optionNotes: [
      "¡Semana 9 dominada al 100%! Ya esquivas cualquier falso amigo y pronuncias fino.",
      "Falta H en 'funghi' y 'trasporto' no es para llevar.",
      "Mezcla falsos amigos.",
      "Mezcla palabras aleatorias."
    ],
    answer: 0, note: "¡Listo para la Semana 10 (Fluidez total: modismos, ironía y reto social)!"
  }
];
