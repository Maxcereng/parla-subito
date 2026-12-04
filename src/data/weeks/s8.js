/* =====================================================================
   js/weeks/s8.js — Semana 8: Pasado próximo (Avere vs Essere),
                      participios irregulares y verbos -isc- (50 únicos)
   Distribución: 10 en N1, 10 en N2, 10 en N3, 10 en N4, 10 en N5
   ===================================================================== */

export const S8_ITEMS = [
  // =====================================================================
  // S8 · N1 (10 ejercicios: Pasado hablado base y verbos -isc- directos)
  // =====================================================================
  {
    id: "S8_N1_1", week: "S8", subLevel: "N1", level: "N1", topic: "gramatica", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Quieres contar en pasado: 'Ayer tomé dos cervezas' (verbo 'bere' → participio 'bevuto'):",
    speak: "Ieri ho bevuto due birre", phonetic: "IE-ri ho be-VU-to DU-e BIR-re",
    glossary: { ieri: "ayer", "ho bevuto": "tomé / bebí" },
    options: ["Ieri ho bevuto due birre", "Ieri sono bevuto due birre", "Ieri ho bereto due birre", "Ieri bevevo due birre"],
    optionNotes: [
      "¡Exacto! 'Bere' usa el auxiliar 'avere' y su participio irregular es 'bevuto'.",
      "'Bere' no es verbo de movimiento, así que nunca usa 'essere' ('sono').",
      "'Bereto' no existe en italiano.",
      "'Bevevo' es pretérito imperfecto ('bebía'), no acción puntual de ayer."
    ],
    answer: 0, note: "En italiano hablado casi todo el pasado puntual se arma con Avere/Essere + participio."
  },
  {
    id: "S8_N1_2", week: "S8", subLevel: "N1", level: "N1", topic: "gramatica", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Verbo de movimiento en pasado: 'Ayer fuimos al antro' (andare usa 'essere' + plural):",
    speak: "Ieri siamo andati in discoteca", phonetic: "IE-ri SIA-mo an-DA-ti in dis-ko-TE-ka",
    glossary: { "siamo andati": "fuimos (nosotros)" },
    options: ["Ieri siamo andati in discoteca", "Ieri abbiamo andato in discoteca", "Ieri siamo andato in discoteca", "Ieri andavamo in discoteca"],
    optionNotes: [
      "¡Bien! Movimiento con 'noi' usa 'essere' ('siamo') y el participio concuerda en plural ('andati').",
      "'Andare' nunca usa 'avere' ('abbiamo').",
      "Falta concordar el plural ('andati', no singular 'andato').",
      "Eso es imperfecto ('íbamos')."
    ],
    answer: 0, note: "Movimiento con Essere: io sono andato/a · noi siamo andati/e."
  },
  {
    id: "S8_N1_3", week: "S8", subLevel: "N1", level: "N1", topic: "verbos", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "Verbo con escudo -isc- ('capire' = entender): 'Disculpa, no entiendo cuando hablas rápido':",
    speak: "Scusa, non capisco quando parli veloce", phonetic: "SKU-za, non ka-PIS-ko KUAN-do PAR-li ve-LO-che",
    glossary: { capire: "entender", "non capisco": "no entiendo" },
    options: ["Non capisco", "Non capo", "Non capiamo", "Non capisce"],
    optionNotes: [
      "¡Correcto! 'Capire' mete '-isc-' en singular y en ellos: 'io capisco, tu capisci, lui capisce'.",
      "'Capo' significa 'jefe', no 'yo entiendo'.",
      "'Capiamo' es 'nosotros entendemos'.",
      "'Capisce' es 'él/ella entiende'."
    ],
    answer: 0, note: "Capire: io capisco, tu capisci, lui capisce, noi capiamo."
  },
  {
    id: "S8_N1_4", week: "S8", subLevel: "N1", level: "N1", topic: "verbos", type: "mcq", skill: "produccion", modes: ["normal", "cancha"],
    prompt: "Verbo con -isc- ('finire' = terminar) en 'nosotros' (aquí desaparece el -isc-): 'Terminamos el partido y vamos al bar':",
    speak: "Finiamo la partita e andiamo al bar", phonetic: "fi-NIA-mo la par-TI-ta e an-DIA-mo al bar",
    glossary: { finire: "terminar", finiamo: "terminamos" },
    options: ["Finiamo", "Finischiamo", "Finisco", "Finiscono"],
    optionNotes: [
      "¡Eso! En 'noi' y 'voi' nunca se pone '-isc-': 'noi finiamo, voi finite'.",
      "'Finischiamo' no existe en italiano.",
      "'Finisco' es 'yo termino'.",
      "'Finiscono' es 'ellos terminan'."
    ],
    answer: 0, note: "El escudo -isc- desaparece siempre en 'noi' y 'voi'."
  },
  {
    id: "S8_N1_5", week: "S8", subLevel: "N1", level: "N1", topic: "gramatica", type: "mcq", skill: "produccion", modes: ["normal", "cancha"],
    prompt: "Participio irregular de 'vedere' (ver): '¿Viste qué golazo metió?' → '___ che gol ha fatto?'",
    speak: "Hai visto che gol ha fatto?", phonetic: "hai VIS-to ke GOL ha FAT-to",
    glossary: { "hai visto": "¿viste?", "ha fatto": "hizo / metió" },
    options: ["Hai visto", "Sei visto", "Hai veduto", "Vedevi"],
    optionNotes: [
      "¡Exacto! 'Vedere' usa 'avere' y su participio cotidiano es 'visto'.",
      "'Vedere' usa 'avere', no 'essere'.",
      "'Veduto' suena literario; en la calle siempre se dice 'visto'.",
      "Eso es imperfecto ('veías')."
    ],
    answer: 0, note: "Vedere → visto · Fare → fatto."
  },
  {
    id: "S8_N1_6", week: "S8", subLevel: "N1", level: "N1", topic: "gramatica", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "Tu amigo te pregunta: 'A che ora sei tornato ieri sera?'. ¿Qué quiere saber?",
    speak: "A che ora sei tornato ieri sera?", phonetic: "a ke O-ra sei tor-NA-to IE-ri SE-ra",
    glossary: { tornare: "regresar / volver", "sei tornato": "regresaste" },
    options: ["¿A qué hora regresaste anoche?", "¿A qué hora saliste hoy?", "¿A qué hora empieza la clase?", "¿Dónde estuviste ayer?"],
    optionNotes: [
      "¡Bien! 'Tornare' (volver/regresar) es movimiento, por eso usa 'essere' ('sei tornato').",
      "Salir es 'uscire'.",
      "Empezar es 'iniziare'.",
      "Estar es 'stare'."
    ],
    answer: 0, note: "Tornare usa 'essere': Sono tornato alle tre (regresé a las 3)."
  },
  {
    id: "S8_N1_7", week: "S8", subLevel: "N1", level: "N1", topic: "verbos", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Verbo con -isc- ('preferire' = preferir): 'Yo prefiero una cerveza fría': 'Io ___ una birra fredda.'",
    speak: "Io preferisco una birra fredda", phonetic: "IO pre-fe-RIS-ko u-na BIR-ra FRED-da",
    glossary: { preferire: "preferir", fredda: "fría" },
    options: ["preferisco", "prefero", "preferiamo", "preferisce"],
    optionNotes: [
      "¡Correcto! 'Preferire' también lleva '-isc-': 'io preferisco'.",
      "'Prefero' no existe.",
      "'Preferiamo' es 'nosotros preferimos'.",
      "'Preferisce' es 'él/ella prefiere'."
    ],
    answer: 0, note: "Capire, finire, preferire, pulire → todos llevan -isc-."
  },
  {
    id: "S8_N1_8", week: "S8", subLevel: "N1", level: "N1", topic: "gramatica", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "Si una amiga mujer dice 'Ieri sono uscita con Sara', ¿por qué 'uscita' termina en '-a'?",
    speak: "Ieri sono uscita con Sara", phonetic: "IE-ri SO-no u-SHI-ta kon SA-ra",
    glossary: { uscita: "salida / salí (femenino)" },
    options: ["Porque con 'essere' el participio concuerda con el género y número de quien habla", "Es un error", "Porque 'Sara' es plural", "Porque fue ayer"],
    optionNotes: [
      "¡Exacto! Un hombre dice 'Sono uscito' (-o) y una mujer dice 'Sono uscita' (-a).",
      "Es regla obligatoria cuando el auxiliar es 'essere'.",
      "Es singular femenino.",
      "No depende del tiempo."
    ],
    answer: 0, note: "Con Essere: uscito (masc. sg), uscita (fem. sg), usciti (masc. pl), uscite (fem. pl)."
  },
  {
    id: "S8_N1_9", week: "S8", subLevel: "N1", level: "N1", topic: "gramatica", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "Participio irregular de 'dire' (decir): '¿Qué dijiste?' → 'Che cosa hai ___?'",
    speak: "Che cosa hai detto?", phonetic: "ke KO-za hai DET-to",
    glossary: { detto: "dicho / dijiste" },
    options: ["detto", "dicito", "diciuto", "dicevi"],
    optionNotes: [
      "¡Eso! 'Dire' → 'detto' ('Ho detto' = dije, 'Hai detto' = dijiste).",
      "'Dicito' no existe.",
      "'Diciuto' no existe.",
      "'Dicevi' es 'decías'."
    ],
    answer: 0, note: "Dire → detto · Fare → fatto · Scrivere → scritto."
  },
  {
    id: "S8_N1_10", week: "S8", subLevel: "N1", level: "N1", topic: "gramatica", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "Te preguntan: 'Avete già mangiato o avete fame?'. ¿Qué preguntan?",
    speak: "Avete già mangiato o avete fame?", phonetic: "a-VE-te YA man-YA-to o a-VE-te FA-me",
    glossary: { "avete mangiato": "¿comieron (ustedes)?" },
    options: ["¿Ya comieron o tienen hambre?", "¿Ya llegaron o siguen lejos?", "¿Ya pagaron o piden la cuenta?", "¿Ya salieron o siguen en casa?"],
    optionNotes: [
      "¡Bien! 'Mangiare' usa 'avere': 'Avete già mangiato?' = ¿ya comieron?",
      "Llegar es 'arrivare'.",
      "Pagar es 'pagare'.",
      "Salir es 'uscire'."
    ],
    answer: 0, note: "'Abbiamo già mangiato!' = ya comimos."
  },

  // =====================================================================
  // S8 · N2 (10 ejercicios: Contar historias reales de ayer y el finde)
  // =====================================================================
  {
    id: "S8_N2_1", week: "S8", subLevel: "N2", level: "N2", topic: "gramatica", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Cuentas qué hiciste el sábado: 'El sábado salí con amigos y tomamos unos shots':",
    speak: "Sabato sono uscito con amici e abbiamo preso dei cicchetti", phonetic: "SA-ba-to SO-no u-SHI-to ... e ab-BIA-mo PRE-zo dei chik-KET-ti",
    glossary: { preso: "tomado / pedido (participio de prendere)" },
    options: ["Sono uscito / abbiamo preso", "Ho uscito / siamo preso", "Sono usciti / abbiamo prenduto", "Uscivo / prendevamo"],
    optionNotes: [
      "¡Crack! 'Uscire' (movimiento) usa 'essere' ('sono uscito') y 'prendere' usa 'avere' ('abbiamo preso').",
      "Invierte los auxiliares 'essere' y 'avere'.",
      "'Prenduto' no existe; es irregular ('preso').",
      "Eso es imperfecto habitual."
    ],
    answer: 0, note: "Prendere → preso (participio irregular clave)."
  },
  {
    id: "S8_N2_2", week: "S8", subLevel: "N2", level: "N2", topic: "verbos", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "El profesor pregunta a la clase: 'Ragazzi, avete capito tutto o finisco di spiegare?'. ¿Qué dice?",
    speak: "Avete capito tutto o finisco di spiegare?", phonetic: "a-VE-te ka-PI-to TUT-to o fi-NIS-ko di spie-GA-re",
    glossary: { capito: "entendido (participio de capire)" },
    options: ["¿Entendieron todo o termino de explicar?", "¿Copiaron todo o empezamos el examen?", "¿Terminaron la tarea o salen ahora?", "¿Quieren descansar o seguimos?"],
    optionNotes: [
      "¡Exacto! En pasado 'capire' tiene participio regular ('capito') y en presente lleva '-isc-' ('finisco').",
      "Copiar es 'copiare'.",
      "Tarea es 'compito'.",
      "Descansar es 'riposare'."
    ],
    answer: 0, note: "Capire → capito · Finire → finito."
  },
  {
    id: "S8_N2_3", week: "S8", subLevel: "N2", level: "N2", topic: "gramatica", type: "mcq", skill: "produccion", modes: ["normal", "cancha"],
    prompt: "Participio irregular de 'vincere' (ganar): '¡Ayer ganamos el partido 3-1!' → 'Ieri abbiamo ___ la partita!'",
    speak: "Ieri abbiamo vinto la partita!", phonetic: "IE-ri ab-BIA-mo VIN-to la par-TI-ta",
    glossary: { vinto: "ganado (participio de vincere)" },
    options: ["vinto", "vinciuto", "vincito", "siamo vinto"],
    optionNotes: [
      "¡Bien! 'Vincere' → 'vinto' (y usa 'avere': 'abbiamo vinto').",
      "'Vinciuto' no existe.",
      "'Vincito' no existe.",
      "No usa 'essere', usa 'avere'."
    ],
    answer: 0, note: "Vincere → vinto · Perdere → perso."
  },
  {
    id: "S8_N2_4", week: "S8", subLevel: "N2", level: "N2", topic: "gramatica", type: "mcq", skill: "produccion", modes: ["normal", "cancha"],
    prompt: "Y si perdieron el partido ('perdere' → 'perso'): 'Purtroppo abbiamo ___ 2-1.'",
    speak: "Purtroppo abbiamo perso due a uno", phonetic: "pur-TROP-po ab-BIA-mo PER-so DU-e a U-no",
    glossary: { purtroppo: "desafortunadamente / por desgracia", perso: "perdido" },
    options: ["perso", "perduto", "siamo perso", "perdevamo"],
    optionNotes: [
      "¡Correcto! En italiano hablado siempre se usa 'perso' ('Ho perso le chiavi' = perdí las llaves).",
      "'Perso' es muchísimo más común en conversación diaria.",
      "Usa 'avere', no 'essere'.",
      "Eso es 'perdíamos'."
    ],
    answer: 0, note: "Ho perso = perdí (sirve para partidos y para objetos perdidos)."
  },
  {
    id: "S8_N2_5", week: "S8", subLevel: "N2", level: "N2", topic: "gramatica", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "Tu amigo llega tarde y se disculpa: 'Scusate, sono arrivato adesso perché ho perso il treno!'. ¿Qué le pasó?",
    speak: "Sono arrivato adesso perché ho perso il treno!", phonetic: "SO-no ar-ri-VA-to a-DES-so per-KÉ ho PER-so il TRE-no",
    glossary: { "sono arrivato": "llegué (movimiento → essere)", "ho perso il treno": "perdí el tren" },
    options: ["Llegó ahorita porque perdió el tren", "Se va ahorita a tomar el tren", "Compró un boleto de tren", "Está esperando en la estación"],
    optionNotes: [
      "¡Exacto! 'Arrivare' usa 'essere' ('sono arrivato') y 'perdere' usa 'avere' ('ho perso').",
      "Es pasado ('llegué'), no futuro.",
      "No habla de comprar boletos.",
      "Ya llegó ('sono arrivato adesso')."
    ],
    answer: 0, note: "Llegar (arrivare) y partir (partire) siempre usan 'essere'."
  },
  {
    id: "S8_N2_6", week: "S8", subLevel: "N2", level: "N2", topic: "verbos", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "Verbo con -isc- ('pulire' = limpiar): 'Hoy nosotros limpiamos el departamento': 'Oggi noi ___ l'appartamento.'",
    speak: "Oggi noi puliamo l'appartamento", phonetic: "OD-yi NOI pu-LIA-mo lap-par-ta-MEN-to",
    glossary: { pulire: "limpiar", puliamo: "limpiamos" },
    options: ["puliamo", "pulischiamo", "pulisco", "puliscono"],
    optionNotes: [
      "¡Eso! Como es 'noi', no lleva '-isc-': 'puliamo'.",
      "'Pulischiamo' no existe.",
      "'Pulisco' es 'yo limpio'.",
      "'Puliscono' es 'ellos limpian'."
    ],
    answer: 0, note: "Io pulisco, tu pulisci, lui pulisce, noi puliamo."
  },
  {
    id: "S8_N2_7", week: "S8", subLevel: "N2", level: "N2", topic: "gramatica", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "Te preguntan: 'Chi ha scritto questo messaggio sul gruppo?'. ¿Qué verbo es 'ha scritto'?",
    speak: "Chi ha scritto questo messaggio?", phonetic: "ki ha SKRIT-to KUES-to mes-SAD-yo",
    glossary: { scritto: "escrito / escribió (participio de scrivere)" },
    options: ["Scrivere (escribir) — '¿Quién escribió este mensaje?'", "Leggere (leer) — '¿Quién leyó?'", "Chiedere (pedir) — '¿Quién pidió?'", "Chiudere (cerrar) — '¿Quién cerró?'"],
    optionNotes: [
      "¡Bien! 'Scrivere' → 'scritto'.",
      "Leggere → 'letto'.",
      "Chiedere → 'chiesto'.",
      "Chiudere → 'chiuso'."
    ],
    answer: 0, note: "Scrivere → scritto · Leggere → letto."
  },
  {
    id: "S8_N2_8", week: "S8", subLevel: "N2", level: "N2", topic: "gramatica", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Quieres decir 'Estuve en Roma el fin de semana pasado' (verbo 'stare' usa 'essere' en pasado):",
    speak: "Sono stato a Roma il weekend scorso", phonetic: "SO-no STA-to a RO-ma il wi-KEND SKOR-so",
    glossary: { "sono stato": "estuve / fui (de visitar)" },
    options: ["Sono stato a Roma", "Ho stato a Roma", "Sono andato a Roma", "Ero stato a Roma"],
    optionNotes: [
      "¡Crack! En italiano 'stare' y 'essere' comparten participio ('stato') y usan 'essere': 'Sono stato a Roma'.",
      "Nunca se dice 'ho stato'.",
      "'Sono andato' significa 'fui para allá', mientras 'sono stato' es 'estuve allá'.",
      "Eso es pluscuamperfecto ('había estado')."
    ],
    answer: 0, note: "'Sono stato a...' = estuve en..."
  },
  {
    id: "S8_N2_9", week: "S8", subLevel: "N2", level: "N2", topic: "gramatica", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "Si alguien dice 'Ho già letto tutto il libro', ¿qué hizo?",
    speak: "Ho già letto tutto il libro", phonetic: "ho YA LET-to TUT-to il LIB-ro",
    glossary: { letto: "leído / leí (participio de leggere)" },
    options: ["Ya leyó todo el libro", "Ya escribió todo el libro", "Ya compró el libro", "Ya perdió el libro"],
    optionNotes: [
      "¡Exacto! 'Leggere' → 'letto' (también significa 'cama' según el contexto).",
      "Escribir es 'scritto'.",
      "Comprar es 'comprato'.",
      "Perder es 'perso'."
    ],
    answer: 0, note: "Leggere → letto."
  },
  {
    id: "S8_N2_10", week: "S8", subLevel: "N2", level: "N2", topic: "verbos", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "En el antro le preguntas a tus amigos: '¿A qué hora terminan ustedes?' (finire en 'voi'):",
    speak: "Raga, a che ora finite?", phonetic: "RA-ga, a ke O-ra fi-NI-te",
    glossary: { finite: "terminan (ustedes)" },
    options: ["A che ora finite?", "A che ora finischite?", "A che ora finiscono?", "A che ora finisco?"],
    optionNotes: [
      "¡Correcto! 'Voi finite' (sin '-isc-').",
      "'Finischite' no existe.",
      "'Finiscono' es 'ellos terminan'.",
      "'Finisco' es 'yo termino'."
    ],
    answer: 0, note: "Voi capite, voi finite, voi preferite."
  },

  // =====================================================================
  // S8 · N3 (10 ejercicios: Oído, regla Avere vs Essere y participios clave)
  // =====================================================================
  {
    id: "S8_N3_1", week: "S8", subLevel: "N3", level: "N3", topic: "pronunciacion", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "👂 Escucha el audio y elige la frase exacta que dijeron:",
    speak: "Ieri siamo andati in discoteca", phonetic: "IE-ri SIA-mo an-DA-ti in dis-ko-TE-ka",
    options: ["Ieri siamo andati in discoteca", "Ieri ho bevuto due birre", "A che ora sei tornato?", "Purtroppo abbiamo perso"],
    optionNotes: [
      "¡Buen oído! Dijeron 'Ieri siamo andati in discoteca'.",
      "No habló de cervezas.",
      "No preguntó a qué hora regresaste.",
      "No dijo que perdieron."
    ],
    answer: 0, note: "'Siamo andati' = fuimos."
  },
  {
    id: "S8_N3_2", week: "S8", subLevel: "N3", level: "N3", topic: "gramatica", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "Regla de oro del pasado: ¿Cuál de estos 4 verbos usa ESSERE en Passato Prossimo?",
    speak: "Uscire, mangiare, bere, fare", phonetic: "u-SHI-re, man-YA-re, BE-re, FA-re",
    options: ["Uscire (salir — implica desplazamiento)", "Mangiare (comer)", "Bere (beber)", "Fare (hacer)"],
    optionNotes: [
      "¡Exacto! Verbos de movimiento o cambio de estado (andare, venire, uscire, tornare, arrivare, entrare, stare) usan 'essere'.",
      "Mangiare usa 'avere' ('ho mangiato').",
      "Bere usa 'avere' ('ho bevuto').",
      "Fare usa 'avere' ('ho fatto')."
    ],
    answer: 0, note: "Si te mueves de un punto A a un punto B → ESSERE."
  },
  {
    id: "S8_N3_3", week: "S8", subLevel: "N3", level: "N3", topic: "gramatica", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "¿En qué 4 personas aparece el infijo '-isc-' en verbos como 'capire' y 'finire'?",
    speak: "Io capisco, tu capisci, lui capisce, loro capiscono", phonetic: "ka-PIS-ko, ka-PI-shi, ka-PI-she, ka-PIS-ko-no",
    options: ["Io, tu, lui/lei y loro (todas menos noi y voi)", "Solo en io", "Solo en noi y voi", "En todas las 6 personas"],
    optionNotes: [
      "¡Crack! La 'bota' del presente: singular + ellos llevan '-isc-', mientras 'noi' y 'voi' quedan limpios.",
      "También va en tu, lui y loro.",
      "Justo en noi y voi NO va.",
      "No va en noi ni en voi."
    ],
    answer: 0, note: "Patrón de la bota: io/tu/lui/loro (-isc-) vs noi/voi (sin -isc-)."
  },
  {
    id: "S8_N3_4", week: "S8", subLevel: "N3", level: "N3", topic: "pronunciacion", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "👂 Escucha el audio y marca la frase exacta:",
    speak: "Scusa, non capisco quando parli veloce", phonetic: "SKU-za, non ka-PIS-ko KUAN-do PAR-li ve-LO-che",
    options: ["Scusa, non capisco quando parli veloce", "Finiamo la partita e andiamo al bar", "Io preferisco una birra fredda", "Chi ha scritto questo messaggio?"],
    optionNotes: [
      "¡Exacto! 'Non capisco quando parli veloce'.",
      "No dijo 'finiamo la partita'.",
      "No dijo 'preferisco'.",
      "No preguntó quién escribió."
    ],
    answer: 0, note: "'Veloce' suena 've-lo-che'."
  },
  {
    id: "S8_N3_5", week: "S8", subLevel: "N3", level: "N3", topic: "gramatica", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "Participio irregular de 'chiudere' (cerrar) y 'aprire' (abrir): 'Ho ___ la porta e ho ___ la finestra.'",
    speak: "Ho chiuso la porta e ho aperto la finestra", phonetic: "ho KIU-zo la POR-ta e ho a-PER-to la fi-NES-tra",
    glossary: { chiuso: "cerrado", aperto: "abierto" },
    options: ["chiuso / aperto", "chiudito / aprito", "aperto / chiuso", "chiudevo / aprivo"],
    optionNotes: [
      "¡Bien! Chiudere → chiuso · Aprire → aperto.",
      "Esos participios no existen.",
      "Están al revés.",
      "Eso es imperfecto ('cerraba / abría')."
    ],
    answer: 0, note: "Chiuso (cerrado) · Aperto (abierto)."
  },
  {
    id: "S8_N3_6", week: "S8", subLevel: "N3", level: "N3", topic: "gramatica", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Dos amigas mujeres cuentan qué hicieron ayer: 'Ieri noi ___ al bar.' (tornare en femenino plural):",
    speak: "Ieri noi siamo tornate al bar", phonetic: "IE-ri NOI SIA-mo tor-NA-te al bar",
    options: ["siamo tornate", "siamo tornati", "abbiamo tornate", "siamo tornata"],
    optionNotes: [
      "¡Perfecto! Con 'essere' el femenino plural termina en '-e': 'tornate'.",
      "'-i' es masculino plural (o grupo mixto).",
      "'Tornare' usa 'essere', no 'avere'.",
      "'-a' es singular."
    ],
    answer: 0, note: "Grupo mixto o de hombres → -i ('tornati') · Solo mujeres → -e ('tornate')."
  },
  {
    id: "S8_N3_7", week: "S8", subLevel: "N3", level: "N3", topic: "pronunciacion", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "👂 Escucha el audio y selecciona qué frase escuchaste:",
    speak: "Hai visto che gol ha fatto?", phonetic: "hai VIS-to ke GOL ha FAT-to",
    options: ["Hai visto che gol ha fatto?", "Che cosa hai detto?", "Sono stato a Roma", "Ho già letto tutto il libro"],
    optionNotes: [
      "¡Buen oído! 'Hai visto che gol ha fatto?'.",
      "No dijo 'che cosa hai detto'.",
      "No mencionó Roma.",
      "No habló de ningún libro."
    ],
    answer: 0, note: "'Hai visto...?' = ¿viste...?"
  },
  {
    id: "S8_N3_8", week: "S8", subLevel: "N3", level: "N3", topic: "gramatica", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "Participio irregular de 'chiedere' (preguntar/pedir) y 'rispondere' (responder): 'Ho ___ il conto e lui ha ___.'",
    speak: "Ho chiesto il conto e lui ha risposto", phonetic: "ho KIES-to il KON-to e LUI ha ris-POS-to",
    glossary: { chiesto: "pedido / preguntado", risposto: "respondido" },
    options: ["chiesto / risposto", "chieduto / risponduto", "risposto / chiesto", "chiedevo / rispondevo"],
    optionNotes: [
      "¡Exacto! Chiedere → chiesto · Rispondere → risposto.",
      "Esas formas no existen.",
      "Están al revés.",
      "Eso es imperfecto."
    ],
    answer: 0, note: "Chiedere → chiesto · Rispondere → risposto."
  },
  {
    id: "S8_N3_9", week: "S8", subLevel: "N3", level: "N3", topic: "pronunciacion", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "Fíjate en cómo cambia la pronunciación de 'capire': 'io capisco' vs 'lui capisce'. ¿Cómo suenan?",
    speak: "Io capisco, tu capisci, lui capisce", phonetic: "ka-PIS-ko, ka-PI-shi, ka-PI-she",
    options: ["'kapisko' (SC+O = SK) vs 'kapishe' (SC+E = SH)", "Ambas suenan 'kapisko'", "Ambas suenan 'kapishe'", "'kapicho' vs 'kapiche'"],
    optionNotes: [
      "¡Crack! Como antes de 'o' va SC+O suena 'sko', pero antes de 'i/e' (capisci/capisce) suena 'shi/she'.",
      "No suenan igual.",
      "No suenan igual.",
      "No suena CH."
    ],
    answer: 0, note: "Capisco (kapisko) · Capisci (kapishi) · Capisce (kapishe)."
  },
  {
    id: "S8_N3_10", week: "S8", subLevel: "N3", level: "N3", topic: "pronunciacion", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "👂 Escucha el audio y elige la opción correcta:",
    speak: "Sono arrivato adesso perché ho perso il treno!", phonetic: "SO-no ar-ri-VA-to a-DES-so per-KÉ ho PER-so il TRE-no",
    options: ["Sono arrivato adesso perché ho perso il treno!", "Ieri siamo usciti con Sara", "Oggi noi puliamo l'appartamento", "Raga, a che ora finite?"],
    optionNotes: [
      "¡Muy bien! Explicación completa en pasado.",
      "No mencionó a Sara.",
      "No habló de limpiar.",
      "No preguntó a qué hora terminan."
    ],
    answer: 0, note: "'Ho perso il treno' = perdí el tren."
  },

  // =====================================================================
  // S8 · N4 (10 ejercicios: Armar oraciones en pasado y con verbos -isc-)
  // =====================================================================
  {
    id: "S8_N4_1", week: "S8", subLevel: "N4", level: "N4", topic: "gramatica", type: "sentence_builder", skill: "produccion", modes: ["normal", "noche"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#1e293b"/><text x="18" y="46" font-size="26">⏪ 🪩 🕺</text><text x="12" y="18" fill="#34d399" font-size="11" font-weight="bold">PASADO CON ESSERE (NOI)</text></svg>`,
    prompt: "Arma la frase en pasado: 'Ayer fuimos al antro todos juntos'",
    speak: "Ieri siamo andati in discoteca tutti insieme", phonetic: "IE-ri SIA-mo an-DA-ti in dis-ko-TE-ka TUT-ti in-SIE-me",
    targetTokens: ["Ieri", "siamo", "andati", "in", "discoteca", "tutti", "insieme"], extraTokens: ["abbiamo", "andato"],
    options: ["Ieri siamo andati in discoteca tutti insieme"], optionNotes: ["¡Exacto! Movimiento + nosotros = 'siamo andati'."], answer: 0, note: "'Siamo andati'."
  },
  {
    id: "S8_N4_2", week: "S8", subLevel: "N4", level: "N4", topic: "gramatica", type: "sentence_builder", skill: "produccion", modes: ["normal", "cancha"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#064e3b"/><text x="18" y="46" font-size="26">⚽ 👀 🔥</text><text x="12" y="18" fill="#a7f3d0" font-size="11" font-weight="bold">PARTICIPIOS IRREGULARES</text></svg>`,
    prompt: "Arma la pregunta en pasado: '¿Viste qué golazo metió ayer?'",
    speak: "Hai visto che gol ha fatto ieri", phonetic: "hai VIS-to ke GOL ha FAT-to IE-ri",
    targetTokens: ["Hai", "visto", "che", "gol", "ha", "fatto", "ieri"], extraTokens: ["Sei", "veduto"],
    options: ["Hai visto che gol ha fatto ieri"], optionNotes: ["¡Perfecto! 'Hai visto' + 'ha fatto'."], answer: 0, note: "Visto + fatto."
  },
  {
    id: "S8_N4_3", week: "S8", subLevel: "N4", level: "N4", topic: "verbos", type: "sentence_builder", skill: "produccion", modes: ["normal"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#312e81"/><text x="18" y="46" font-size="26">🗣️ ⚡ ❓</text><text x="12" y="18" fill="#e0e7ff" font-size="11" font-weight="bold">VERBO -ISC- (CAPIRE)</text></svg>`,
    prompt: "Arma la frase: 'Disculpa, no entiendo cuando hablas rápido'",
    speak: "Scusa non capisco quando parli veloce", phonetic: "SKU-za non ka-PIS-ko KUAN-do PAR-li ve-LO-che",
    targetTokens: ["Scusa", "non", "capisco", "quando", "parli", "veloce"], extraTokens: ["capo", "capiamo"],
    options: ["Scusa non capisco quando parli veloce"], optionNotes: ["¡Bien! 'Io capisco'."], answer: 0, note: "'Non capisco'."
  },
  {
    id: "S8_N4_4", week: "S8", subLevel: "N4", level: "N4", topic: "verbos", type: "sentence_builder", skill: "produccion", modes: ["normal", "cancha"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#0f172a"/><text x="18" y="46" font-size="26">🏁 ⚽ 🍻</text><text x="12" y="18" fill="#38bdf8" font-size="11" font-weight="bold">NOI SIN -ISC- (FINIRE)</text></svg>`,
    prompt: "Arma la frase: 'Terminamos el partido y vamos al bar'",
    speak: "Finiamo la partita e andiamo al bar", phonetic: "fi-NIA-mo la par-TI-ta e an-DIA-mo al bar",
    targetTokens: ["Finiamo", "la", "partita", "e", "andiamo", "al", "bar"], extraTokens: ["Finischiamo", "Vado"],
    options: ["Finiamo la partita e andiamo al bar"], optionNotes: ["¡Eso! En 'noi' desaparece el -isc-."], answer: 0, note: "'Finiamo' (sin -isc-)."
  },
  {
    id: "S8_N4_5", week: "S8", subLevel: "N4", level: "N4", topic: "gramatica", type: "sentence_builder", skill: "produccion", modes: ["normal"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#3b0764"/><text x="18" y="46" font-size="26">🚂 🏃‍♂️ ⏰</text><text x="12" y="18" fill="#f3e8ff" font-size="11" font-weight="bold">MEZCLA ESSERE + AVERE</text></svg>`,
    prompt: "Arma la disculpa: 'Llegué tarde porque perdí el tren'",
    speak: "Sono arrivato in ritardo perché ho perso il treno", phonetic: "SO-no ar-ri-VA-to in ri-TAR-do per-KÉ ho PER-so il TRE-no",
    targetTokens: ["Sono", "arrivato", "in", "ritardo", "perché", "ho", "perso", "il", "treno"], extraTokens: ["Ho", "perduto"],
    options: ["Sono arrivato in ritardo perché ho perso il treno"], optionNotes: ["¡Impecable!"], answer: 0, note: "Sono arrivato + ho perso."
  },
  {
    id: "S8_N4_6", week: "S8", subLevel: "N4", level: "N4", topic: "gramatica", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Quieres decir 'Anoche regresé a casa a las tres': 'Ieri sera ___ a casa alle tre.'",
    speak: "Ieri sera sono tornato a casa alle tre", phonetic: "IE-ri SE-ra SO-no tor-NA-to a KA-za AL-le TRE",
    options: ["sono tornato", "ho tornato", "sono tornati", "tornavo"],
    optionNotes: [
      "¡Exacto! 'Tornare' (movimiento) usa 'essere': 'sono tornato'.",
      "'Tornare' nunca usa 'avere'.",
      "'Tornati' es plural.",
      "Eso es 'regresaba'."
    ],
    answer: 0, note: "'Sono tornato a casa' = regresé a casa."
  },
  {
    id: "S8_N4_7", week: "S8", subLevel: "N4", level: "N4", topic: "verbos", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Completa con 'preferire' (ellos prefieren): 'I miei amici ___ la birra al vino.'",
    speak: "I miei amici preferiscono la birra al vino", phonetic: "i MIEI a-MI-chi pre-fe-RIS-ko-no la BIR-ra al VI-no",
    options: ["preferiscono", "preferono", "preferiamo", "preferisco"],
    optionNotes: [
      "¡Bien! En 'loro' sí lleva '-isc-': 'preferiscono'.",
      "'Preferono' no existe.",
      "'Preferiamo' es 'nosotros'.",
      "'Preferisco' es 'yo'."
    ],
    answer: 0, note: "Loro capiscono, finiscono, preferiscono."
  },
  {
    id: "S8_N4_8", week: "S8", subLevel: "N4", level: "N4", topic: "gramatica", type: "sentence_builder", skill: "produccion", modes: ["normal", "cancha"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#1e293b"/><text x="18" y="46" font-size="26">🏆 🎉 ⚽</text><text x="12" y="18" fill="#fbbf24" font-size="11" font-weight="bold">CONTAR LA VICTORIA</text></svg>`,
    prompt: "Arma la frase: 'Ayer ganamos el partido y tomamos dos cervezas'",
    speak: "Ieri abbiamo vinto la partita e abbiamo bevuto due birre", phonetic: "IE-ri ab-BIA-mo VIN-to la par-TI-ta e ab-BIA-mo be-VU-to DU-e BIR-re",
    targetTokens: ["Ieri", "abbiamo", "vinto", "la", "partita", "e", "abbiamo", "bevuto", "due", "birre"], extraTokens: ["siamo", "vinciuto"],
    options: ["Ieri abbiamo vinto la partita e abbiamo bevuto due birre"], optionNotes: ["¡Brutal!"], answer: 0, note: "Abbiamo vinto + abbiamo bevuto."
  },
  {
    id: "S8_N4_9", week: "S8", subLevel: "N4", level: "N4", topic: "gramatica", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "Quieres decir 'Estuve en Milán la semana pasada': '___ a Milano la settimana scorsa.'",
    speak: "Sono stato a Milano la settimana scorsa", phonetic: "SO-no STA-to a mi-LA-no la set-ti-MA-na SKOR-sa",
    options: ["Sono stato", "Ho stato", "Sono andato", "Stavo"],
    optionNotes: [
      "¡Correcto! 'Sono stato a...' = estuve en...",
      "Nunca se usa 'ho stato'.",
      "'Sono andato' significa 'fui para allá'.",
      "Eso es imperfecto."
    ],
    answer: 0, note: "'Sono stato a Milano'."
  },
  {
    id: "S8_N4_10", week: "S8", subLevel: "N4", level: "N4", topic: "gramatica", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "Participio de 'chiedere' (pedir): 'Ya pedimos la cuenta' → 'Abbiamo già ___ il conto.'",
    speak: "Abbiamo già chiesto il conto", phonetic: "ab-BIA-mo YA KIES-to il KON-to",
    options: ["chiesto", "chieduto", "chiuso", "scritto"],
    optionNotes: [
      "¡Exacto! Chiedere → chiesto.",
      "'Chieduto' no existe.",
      "'Chiuso' es cerrado (chiudere).",
      "'Scritto' es escrito (scrivere)."
    ],
    answer: 0, note: "'Abbiamo già chiesto il conto'."
  },

  // =====================================================================
  // S8 · N5 (10 ejercicios: Jefe de Semana 8 — Narrar en pasado con fluidez)
  // =====================================================================
  {
    id: "S8_N5_1", week: "S8", subLevel: "N5", level: "N5", topic: "gramatica", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "👑 Reto S8: Traduce esta historia real del fin de semana: 'Sabato sono uscito con Marco, abbiamo bevuto due birre, poi siamo andati in discoteca e sono tornato alle quattro!'",
    speak: "Sabato sono uscito con Marco, abbiamo bevuto due birre, poi siamo andati in discoteca e sono tornato alle quattro!", phonetic: "SA-ba-to SO-no u-SHI-to ... ab-BIA-mo be-VU-to ... SIA-mo an-DA-ti ... SO-no tor-NA-to AL-le KUAT-tro",
    options: ["El sábado salí con Marco, tomamos dos cervezas, luego fuimos al antro y regresé a las cuatro", "El sábado estudié con Marco, compramos dos libros y dormimos temprano", "El sábado jugamos fútbol, perdimos 2-0 y nos fuimos a casa", "El sábado fuimos a comer pizza y regresamos a las diez"],
    optionNotes: [
      "¡Crack total! Dominaste la alternancia perfecta entre 'essere' (uscito, andati, tornato) y 'avere' (bevuto).",
      "No habla de estudiar ni libros.",
      "No habla de fútbol.",
      "No habla de pizza ni de las diez."
    ],
    answer: 0, note: "Ya sabes contar todo tu fin de semana en italiano."
  },
  {
    id: "S8_N5_2", week: "S8", subLevel: "N5", level: "N5", topic: "gramatica", type: "sentence_builder", skill: "produccion", modes: ["normal"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#312e81"/><text x="18" y="46" font-size="26">👑 📖 ✍️</text><text x="12" y="18" fill="#e0e7ff" font-size="11" font-weight="bold">JEFE S8 · PARTICIPIOS IRREGULARES</text></svg>`,
    prompt: "👑 Arma la frase: 'Ya leí el mensaje pero todavía no respondí'",
    speak: "Ho già letto il messaggio ma non ho ancora risposto", phonetic: "ho YA LET-to il mes-SAD-yo ma non ho an-KO-ra ris-POS-to",
    targetTokens: ["Ho", "già", "letto", "il", "messaggio", "ma", "non", "ho", "ancora", "risposto"], extraTokens: ["scritto", "chiesto"],
    options: ["Ho già letto il messaggio ma non ho ancora risposto"], optionNotes: ["¡Nivel B2 impecable!"], answer: 0, note: "Leggere (letto) + Rispondere (risposto)."
  },
  {
    id: "S8_N5_3", week: "S8", subLevel: "N5", level: "N5", topic: "gramatica", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "👑 Reto S8: Relaciona cada infinitivo con su participio irregular: 'fare', 'dire', 'vedere', 'prendere':",
    speak: "Fatto, detto, visto, preso", phonetic: "FAT-to, DET-to, VIS-to, PRE-zo",
    options: ["Fatto · Detto · Visto · Preso", "Fareto · Dicito · Veduto · Prenduto", "Chiuso · Aperto · Letto · Scritto", "Vinto · Perso · Bevuto · Stato"],
    optionNotes: [
      "¡Perfecto! Los 4 participios irregulares más usados del idioma.",
      "Esas formas no existen.",
      "Esos son cerrar, abrir, leer, escribir.",
      "Esos son ganar, perder, beber, estar."
    ],
    answer: 0, note: "Fatto, detto, visto, preso."
  },
  {
    id: "S8_N5_4", week: "S8", subLevel: "N5", level: "N5", topic: "verbos", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "👑 Reto S8: Contraste del escudo '-isc-': 'Yo entiendo todo, pero nosotros no entendemos nada' → 'Io ___ tutto, ma noi non ___ niente.'",
    speak: "Io capisco tutto, ma noi non capiamo niente", phonetic: "IO ka-PIS-ko TUT-to, ma NOI non ka-PIA-mo NIEN-te",
    options: ["capisco / capiamo", "capo / capischiamo", "capiamo / capisco", "capisce / capite"],
    optionNotes: [
      "¡Exacto! 'Io capisco' (con -isc-) vs 'noi capiamo' (sin -isc-).",
      "Formas incorrectas.",
      "Están invertidos.",
      "Cambia a 'él' y 'ustedes'."
    ],
    answer: 0, note: "La bota del -isc- dominada."
  },
  {
    id: "S8_N5_5", week: "S8", subLevel: "N5", level: "N5", topic: "gramatica", type: "sentence_builder", skill: "produccion", modes: ["normal", "noche"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#064e3b"/><text x="18" y="46" font-size="26">🥂 🕓 😴</text><text x="12" y="18" fill="#a7f3d0" font-size="11" font-weight="bold">JEFE S8 · DESPUÉS DE LA FIESTA</text></svg>`,
    prompt: "👑 Arma la frase: 'Anoche regresamos a las cuatro y hoy tengo sueño'",
    speak: "Ieri sera siamo tornati alle quattro e oggi ho sonno", phonetic: "IE-ri SE-ra SIA-mo tor-NA-ti AL-le KUAT-tro e OD-yi ho SON-no",
    targetTokens: ["Ieri", "sera", "siamo", "tornati", "alle", "quattro", "e", "oggi", "ho", "sonno"], extraTokens: ["abbiamo", "sono"],
    options: ["Ieri sera siamo tornati alle quattro e oggi ho sonno"], optionNotes: ["¡100% natural!"], answer: 0, note: "Siamo tornati + ho sonno."
  },
  {
    id: "S8_N5_6", week: "S8", subLevel: "N5", level: "N5", topic: "gramatica", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "👑 Reto S8: ¿Por qué se dice 'Ho chiuso la porta' pero 'La porta è chiusa'?",
    speak: "Ho chiuso la porta, adesso è chiusa", phonetic: "ho KIU-zo la POR-ta, a-DES-so è KIU-za",
    options: ["1) Acción con 'avere' (no concuerda: 'chiuso') · 2) Estado con 'essere' (concuerda con 'porta': 'chiusa')", "Es un error", "'Chiuso' es masculino y 'chiusa' es plural", "No hay diferencia"],
    optionNotes: [
      "¡Crack! Con 'avere' el participio queda fijo en '-o' ('ho chiuso'), pero como adjetivo tras 'essere' concuerda ('è chiusa').",
      "Es gramática exacta.",
      "'Chiusa' es femenino singular.",
      "Sí cambia la función."
    ],
    answer: 0, note: "Ho chiuso la porta (acción) → La porta è chiusa (estado)."
  },
  {
    id: "S8_N5_7", week: "S8", subLevel: "N5", level: "N5", topic: "gramatica", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "👑 Reto S8: Preguntas a tus amigos: '¿A qué hora llegaron ustedes?' → 'Raga, a che ora ___?'",
    speak: "Raga, a che ora siete arrivati?", phonetic: "RA-ga, a ke O-ra SIE-te ar-ri-VA-ti",
    options: ["siete arrivati", "avete arrivato", "siete arrivato", "siamo arrivati"],
    optionNotes: [
      "¡Bien! 'Arrivare' usa 'essere' ('siete') + plural ('arrivati').",
      "'Arrivare' no usa 'avere'.",
      "Falta plural ('arrivati').",
      "'Siamo' es 'nosotros'."
    ],
    answer: 0, note: "Voi siete arrivati = ustedes llegaron."
  },
  {
    id: "S8_N5_8", week: "S8", subLevel: "N5", level: "N5", topic: "verbos", type: "sentence_builder", skill: "produccion", modes: ["normal"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#1e293b"/><text x="18" y="46" font-size="26">🍺 🆚 🍷</text><text x="12" y="18" fill="#38bdf8" font-size="11" font-weight="bold">JEFE S8 · PREFERENCIAS</text></svg>`,
    prompt: "👑 Arma la frase: 'Yo prefiero la cerveza, pero ellos prefieren el vino'",
    speak: "Io preferisco la birra ma loro preferiscono il vino", phonetic: "IO pre-fe-RIS-ko la BIR-ra ma LO-ro pre-fe-RIS-ko-no il VI-no",
    targetTokens: ["Io", "preferisco", "la", "birra", "ma", "loro", "preferiscono", "il", "vino"], extraTokens: ["prefero", "preferiamo"],
    options: ["Io preferisco la birra ma loro preferiscono il vino"], optionNotes: ["¡Impecable!"], answer: 0, note: "Preferisco / preferiscono."
  },
  {
    id: "S8_N5_9", week: "S8", subLevel: "N5", level: "N5", topic: "gramatica", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "👑 Reto S8: Identifica el infinitivo de estos 4 participios: 'chiesto', 'risposto', 'chiuso', 'aperto':",
    speak: "Chiedere, rispondere, chiudere, aprire", phonetic: "KIE-de-re, ris-PON-de-re, KIU-de-re, a-PRI-re",
    options: ["Chiedere, rispondere, chiudere, aprire", "Capire, finire, preferire, pulire", "Andare, venire, uscire, tornare", "Bere, vedere, dire, fare"],
    optionNotes: [
      "¡Exacto! Cuatro participios irregulares dominados.",
      "Esos son los verbos con -isc-.",
      "Esos son verbos de movimiento con essere.",
      "Esos son fatto, detto, visto, bevuto."
    ],
    answer: 0, note: "Chiesto, risposto, chiuso, aperto."
  },
  {
    id: "S8_N5_10", week: "S8", subLevel: "N5", level: "N5", topic: "gramatica", type: "mcq", skill: "produccion", modes: ["normal", "cancha"],
    prompt: "👑 Cierre S8: Resumen completo en pasado: '¡Viste qué partido hicimos ayer, ganamos y terminamos celebrando en el bar!'",
    speak: "Hai visto che partita abbiamo fatto ieri, abbiamo vinto e abbiamo finito al bar!", phonetic: "hai VIS-to ke par-TI-ta ab-BIA-mo FAT-to IE-ri, ab-BIA-mo VIN-to e ab-BIA-mo fi-NI-to al bar",
    options: ["Hai visto che partita abbiamo fatto ieri, abbiamo vinto e abbiamo finito al bar!", "Sei visto che partita siamo fatto ieri, siamo vinto e siamo finischiamo al bar!", "Hai veduto che partita abbiamo fareto ieri, abbiamo vinciuto e finiamo al bar!", "Vedevi che partita facevamo ieri, vincevamo e finivamo al bar!"],
    optionNotes: [
      "¡Semana 8 dominada al 100%! Ya controlas el pasado próximo y los verbos con -isc-.",
      "Usa 'essere' en verbos que llevan 'avere'.",
      "Usa participios inexistentes.",
      "Cambia todo a imperfecto."
    ],
    answer: 0, note: "¡Listo para la Semana 9 (Falsos amigos avanzados y pronunciación fina)!"
  }
];
