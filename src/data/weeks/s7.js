/* =====================================================================
   js/weeks/s7.js — Semana 7: Partículas comodín CI y NE en pláticas
                      reales (50 ejercicios únicos)
   Distribución: 10 en N1, 10 en N2, 10 en N3, 10 en N4, 10 en N5
   ===================================================================== */

export const S7_ITEMS = [
  // =====================================================================
  // S7 · N1 (10 ejercicios: Expresiones clave con CI y NE)
  // =====================================================================
  {
    id: "S7_N1_1", week: "S7", subLevel: "N1", level: "N1", topic: "gramatica", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Te preguntan '¿Cuántos shots quieres?' y respondes 'De esos quiero dos' usando la partícula NE:",
    speak: "Ne voglio due", phonetic: "ne VO-lio DU-e",
    glossary: { ne: "de eso / de esos (cantidad)", voglio: "quiero" },
    options: ["Ne voglio due", "Ci voglio due", "Lo voglio due", "Mi voglio due"],
    optionNotes: [
      "¡Exacto! Siempre que dices una cantidad de algo mencionado antes, va 'Ne'.",
      "'Ci' indica lugar o idea, nunca cantidad.",
      "'Lo' es singular ('lo quiero').",
      "'Mi' significa 'me'."
    ],
    answer: 0, note: "'Ne' es obligatorio al responder con cantidades."
  },
  {
    id: "S7_N1_2", week: "S7", subLevel: "N1", level: "N1", topic: "jerga", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Tus amigos proponen ir por pizza después del partido y dices '¡Me late / Va!':",
    speak: "Ci sta! Andiamo!", phonetic: "chi STA! an-DIA-mo",
    glossary: { "ci sta": "me late / tiene sentido / va" },
    options: ["Ci sta!", "Ne sta!", "Che noia!", "Mica tanto"],
    optionNotes: [
      "¡Eso! 'Ci sta!' (literal: cabe en eso) = ¡me late / buena idea!",
      "'Ne sta' no existe en este contexto.",
      "'Che noia' es qué flojera.",
      "'Mica tanto' es no tanto."
    ],
    answer: 0, note: "'Ci sta!' = me late / tiene todo el sentido."
  },
  {
    id: "S7_N1_3", week: "S7", subLevel: "N1", level: "N1", topic: "jerga", type: "mcq", skill: "produccion", modes: ["normal", "noche", "cancha"],
    prompt: "Te invitan a jugar la reta o a salir de fiesta y aceptas con ganas ('¡Le entro!'):",
    speak: "Dai, ci sto anch'io!", phonetic: "DAI, chi STO an-KI-o",
    glossary: { "ci sto": "le entro / me apunto" },
    options: ["Ci sto!", "Ne sto!", "Boh!", "Fa niente!"],
    optionNotes: [
      "¡Bien! 'Ci sto!' (estoy en eso) = ¡yo le entro / me apunto!",
      "'Ne sto' es incorrecto.",
      "'Boh' significa ni idea.",
      "'Fa niente' es no pasa nada."
    ],
    answer: 0, note: "Diferencia clave: 'Ci sta' (me late el plan) vs 'Ci sto' (yo le entro)."
  },
  {
    id: "S7_N1_4", week: "S7", subLevel: "N1", level: "N1", topic: "jerga", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "Cuando alguien suelta 'Non ci posso credere!', ¿qué está expresando?",
    speak: "Non ci posso credere!", phonetic: "non chi POS-so KRE-de-re",
    glossary: { credere: "creer", "ci": "en eso" },
    options: ["¡No me la puedo creer! (asombro total)", "No te creo nada a ti", "No puedo ir hoy", "No me importa"],
    optionNotes: [
      "¡Exacto! Expresión top de sorpresa ante un chisme o golazo.",
      "Eso sería 'Non ti credo'.",
      "Eso sería 'Non posso venire'.",
      "Eso sería 'Non mi importa'."
    ],
    answer: 0, note: "'Non ci posso credere!' = ¡no me la puedo creer!"
  },
  {
    id: "S7_N1_5", week: "S7", subLevel: "N1", level: "N1", topic: "gramatica", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "Te preguntan 'Vai in centro stasera?' y respondes 'Sì, ci vado alle dieci'. ¿Qué reemplaza 'ci'?",
    speak: "Sì, ci vado alle dieci", phonetic: "SÌ, chi VA-do AL-le DIE-chi",
    glossary: { ci: "allá / ahí (reemplaza el lugar)" },
    options: ["Al centro ('voy allá a las diez')", "A ti", "Dos cervezas", "Ayer"],
    optionNotes: [
      "¡Correcto! 'Ci' reemplaza 'in centro' para no repetir el lugar.",
      "Para 'a ti' sería 'ti'.",
      "Para cantidades sería 'ne'.",
      "Ayer es 'ieri'."
    ],
    answer: 0, note: "'Ci vado' = voy allá / voy ahí."
  },
  {
    id: "S7_N1_6", week: "S7", subLevel: "N1", level: "N1", topic: "jerga", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "Le preguntas a tu compañero si sabe a qué hora sale el tren y responde: 'Boh, che ne so?'. ¿Qué dijo?",
    speak: "Boh, che ne so?", phonetic: "BOH, ke ne SO",
    glossary: { "che ne so": "¿qué sé yo (de eso)?" },
    options: ["¿Qué sé yo? / ¡Ni idea!", "Sí, yo sé todo", "Pregúntale al profesor", "Ya salió el tren"],
    optionNotes: [
      "¡Bien! 'Che ne so?' (literal: ¿qué sé yo de eso?) = ¡ni idea / quién sabe!",
      "Todo lo contrario: no tiene idea.",
      "No menciona al profesor.",
      "No habla de la salida del tren."
    ],
    answer: 0, note: "'Che ne so?' = ¿qué sé yo de eso?"
  },
  {
    id: "S7_N1_7", week: "S7", subLevel: "N1", level: "N1", topic: "gramatica", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Te preguntan '¿Tienes cigarros?' y respondes 'De esos tengo tres' usando NE:",
    speak: "Sigarette? Ne ho tre!", phonetic: "si-ga-RET-te? ne HO TRE",
    glossary: { "ne ho": "tengo (de esos)" },
    options: ["Ne ho tre!", "Ci ho tre!", "Le ho tre!", "Mi ho tre!"],
    optionNotes: [
      "¡Eso! Siempre que cuentas cuántos tienes ('tres de esos'), va 'Ne ho...'.",
      "'Ci' es lugar, no cantidad.",
      "No se usa 'le' cuando especificas el número ('tre').",
      "'Mi ho' no existe."
    ],
    answer: 0, note: "'Ne ho tre' = tengo tres (de esos)."
  },
  {
    id: "S7_N1_8", week: "S7", subLevel: "N1", level: "N1", topic: "jerga", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "Están esperando a un amigo que tarda mucho y alguien dice: 'Non ne posso più!'. ¿Qué siente?",
    speak: "Basta, non ne posso più!", phonetic: "BAS-ta, non ne POS-so PIÙ",
    glossary: { "non ne posso più": "ya no aguanto más / estoy harto de esto" },
    options: ["¡Ya no aguanto más / ya me harté!", "No puedo ir hoy", "Tengo mucha energía", "Me encanta esperar"],
    optionNotes: [
      "¡Exacto! 'Non ne posso più!' = ya no puedo más con esto.",
      "No habla de ir a algún lado.",
      "Todo lo contrario: está desesperado.",
      "No le gusta esperar."
    ],
    answer: 0, note: "'Non ne posso più!' = ya no aguanto más."
  },
  {
    id: "S7_N1_9", week: "S7", subLevel: "N1", level: "N1", topic: "gramatica", type: "mcq", skill: "produccion", modes: ["normal", "cancha"],
    prompt: "Están por empezar el partido, todos listos en la cancha y gritan '¡Ya estamos / listo!':",
    speak: "Dai raga, ci siamo!", phonetic: "DAI RA-ga, chi SIA-mo",
    glossary: { "ci siamo": "ya estamos / llegó el momento" },
    options: ["Ci siamo!", "Ne siamo!", "Ci hanno!", "Ne abbiamo!"],
    optionNotes: [
      "¡Correcto! 'Ci siamo!' = ¡ya estamos listos / arrancamos!",
      "'Ne siamo' no tiene este sentido.",
      "No tiene sentido.",
      "No tiene sentido."
    ],
    answer: 0, note: "'Ci siamo!' = ¡ya estamos / vamos allá!"
  },
  {
    id: "S7_N1_10", week: "S7", subLevel: "N1", level: "N1", topic: "gramatica", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "Te ofrecen más pizza y dices: 'No grazie, non ne voglio più'. ¿Qué significa?",
    speak: "No grazie, non ne voglio più", phonetic: "non ne VO-lio PIÙ",
    glossary: { "non ne voglio più": "ya no quiero más (de eso)" },
    options: ["No gracias, ya no quiero más (de eso)", "No gracias, nunca como pizza", "Sí, quiero dos rebanadas más", "No me gusta la pizza"],
    optionNotes: [
      "¡Bien! 'Ne' reemplaza 'di pizza' y 'non ... più' significa 'ya no'.",
      "Nunca sería 'non ... mai'.",
      "Dice que no quiere más.",
      "No dice que no le guste, sino que ya llenó."
    ],
    answer: 0, note: "'Non ne voglio più' = ya no quiero más de eso."
  },

  // =====================================================================
  // S7 · N2 (10 ejercicios: Situaciones reales con CI y NE)
  // =====================================================================
  {
    id: "S7_N2_1", week: "S7", subLevel: "N2", level: "N2", topic: "gramatica", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Te preguntan: 'Quante birre prendiamo?' (¿Cuántas cervezas pedimos?). Respondes 'Pedimos cuatro' con NE:",
    speak: "Prendiamone quattro!", phonetic: "pren-DIA-mo-ne KUAT-tro",
    glossary: { prendiamone: "pidamos (de esas)" },
    options: ["Prendiamone quattro!", "Prendiamoci quattro!", "Prendiamole quattro!", "Prendiamo ci quattro!"],
    optionNotes: [
      "¡Crack! En imperativo/propuesta ('pidamos'), 'ne' se pega al final: 'Prendiamone quattro!'.",
      "'Ci' es lugar, no cantidad.",
      "Con número exacto ('quattro') va 'ne', no 'le'.",
      "Orden incorrecto."
    ],
    answer: 0, note: "Prendiamone quattro! = pidamos cuatro de esas."
  },
  {
    id: "S7_N2_2", week: "S7", subLevel: "N2", level: "N2", topic: "gramatica", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "Tu compañero te pregunta por el examen de mañana: 'Ci hai già pensato?'. ¿Qué significa 'ci' aquí?",
    speak: "Ci hai già pensato?", phonetic: "chi HAI YA pen-SA-to",
    glossary: { "pensarci": "pensar en ello / encargarse de ello" },
    options: ["En ello / en ese asunto ('¿ya pensaste en eso?')", "Aquí en este salón", "Dos veces", "Ayer"],
    optionNotes: [
      "¡Exacto! 'Pensarci' = pensar en algo / ocuparse de algo ('Ci penso io!' = yo me encargo).",
      "Aquí no es lugar físico, sino 'en ese tema'.",
      "No indica cantidad.",
      "No indica tiempo."
    ],
    answer: 0, note: "'Ci penso io!' = ¡yo me encargo de eso!"
  },
  {
    id: "S7_N2_3", week: "S7", subLevel: "N2", level: "N2", topic: "gramatica", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Alguien pregunta quién va a comprar el hielo para la fiesta y te ofreces: '¡Yo me encargo!' ('Ci penso io!'):",
    speak: "Tranquilli, ci penso io!", phonetic: "tran-KUIL-li, chi PEN-so IO",
    glossary: { "ci penso io": "yo me encargo" },
    options: ["Ci penso io!", "Ne penso io!", "Ci vado tu!", "Ne faccio io!"],
    optionNotes: [
      "¡Eso! 'Ci penso io!' es una de las frases más útiles de todo el italiano.",
      "Con 'pensare a qualcosa' se usa 'ci', no 'ne'.",
      "Mezcla personas.",
      "No es natural."
    ],
    answer: 0, note: "'Ci penso io!' = yo me encargo."
  },
  {
    id: "S7_N2_4", week: "S7", subLevel: "N2", level: "N2", topic: "gramatica", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "Preguntas cuánto tiempo toma llegar al estadio y te responden: 'Ci vogliono venti minuti'. ¿Qué significa 'ci vogliono'?",
    speak: "Ci vogliono venti minuti", phonetic: "chi VO-lio-no VEN-ti mi-NU-ti",
    glossary: { "ci vuole": "se necesita / tarda (singular)", "ci vogliono": "se necesitan / tardan (plural)" },
    options: ["Se necesitan / toma veinte minutos", "Quieren venir veinte amigos", "Faltan veinte euros", "Hay veinte minutos de retraso"],
    optionNotes: [
      "¡Bien! 'Volerci' ('ci vuole' / 'ci vogliono') expresa el tiempo o recursos necesarios.",
      "No habla de amigos.",
      "No habla de dinero.",
      "No habla de retraso."
    ],
    answer: 0, note: "Quanto ci vuole? = ¿Cuánto se tarda? · Ci vogliono 20 minuti = toma 20 min."
  },
  {
    id: "S7_N2_5", week: "S7", subLevel: "N2", level: "N2", topic: "gramatica", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Te preguntan '¿Te acuerdas de Marco?' y dices '¡Sí, me acuerdo de él!' usando NE:",
    speak: "Sì, me ne ricordo benissimo!", phonetic: "SÌ, me ne ri-KOR-do be-NIS-si-mo",
    glossary: { "ricordarsi di": "acordarse de", "me ne ricordo": "me acuerdo de ello/él" },
    options: ["Sì, me ne ricordo!", "Sì, mi ci ricordo!", "Sì, lo ricordo ci!", "Sì, ci ricordo!"],
    optionNotes: [
      "¡Exacto! 'Ricordarsi di...' usa 'ne' ('Me ne ricordo' = me acuerdo de eso).",
      "No usa 'ci'.",
      "Orden incorrecto.",
      "No usa 'ci'."
    ],
    answer: 0, note: "Parlare di / Ricordarsi di → reemplazan con 'ne'."
  },
  {
    id: "S7_N2_6", week: "S7", subLevel: "N2", level: "N2", topic: "gramatica", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "En la fiesta alguien dice: 'Dai raga, io me ne vado, sono distrutto!'. ¿Qué está haciendo?",
    speak: "Dai raga, io me ne vado!", phonetic: "DAI RA-ga, IO me ne VA-do",
    glossary: { "andarsene": "irse / largarse", "me ne vado": "me voy / me largo" },
    options: ["Se está despidiendo porque ya se va ('yo me voy / me largo')", "Está pidiendo otra ronda", "Está llegando al antro", "Quiere bailar otra canción"],
    optionNotes: [
      "¡Correcto! 'Andarsene' ('Me ne vado!') = irse de un lugar.",
      "No pide ronda.",
      "No está llegando, se está yendo.",
      "No quiere bailar."
    ],
    answer: 0, note: "Me ne vado! = ¡me voy! · Andiamocene! = ¡vámonos!"
  },
  {
    id: "S7_N2_7", week: "S7", subLevel: "N2", level: "N2", topic: "gramatica", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "Alguien te pide ayuda y respondes '¡Cuenta conmigo!' ('Contare su di me' → 'Contaci!'):",
    speak: "Certo, contaci!", phonetic: "CHER-to, KON-ta-chi",
    glossary: { contaci: "¡cuenta con ello / cuenta conmigo!" },
    options: ["Contaci!", "Contane!", "Contalo!", "Contami!"],
    optionNotes: [
      "¡Bien! 'Contare su qualcosa' usa 'ci' pegado al imperativo: 'Contaci!'.",
      "No usa 'ne'.",
      "No usa 'lo'.",
      "No usa 'mi'."
    ],
    answer: 0, note: "'Contaci!' = ¡cuenta con ello!"
  },
  {
    id: "S7_N2_8", week: "S7", subLevel: "N2", level: "N2", topic: "gramatica", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "Están hablando de un tema y alguien dice: 'Non ne vale la pena!'. ¿Qué quiere decir?",
    speak: "Lascia stare, non ne vale la pena!", phonetic: "LA-sha STA-re, non ne VA-le la PE-na",
    glossary: { "valerne la pena": "valer la pena (de ello)" },
    options: ["¡No vale la pena!", "Vale muchísimo la pena", "Cuesta muy caro", "No tengo tiempo"],
    optionNotes: [
      "¡Exacto! 'Non ne vale la pena!' = no vale la pena.",
      "Tiene 'non' delante, así que es negativo.",
      "No habla de precio.",
      "No habla de tiempo."
    ],
    answer: 0, note: "'Ne vale la pena!' = ¡vale la pena!"
  },
  {
    id: "S7_N2_9", week: "S7", subLevel: "N2", level: "N2", topic: "gramatica", type: "mcq", skill: "produccion", modes: ["normal", "cancha"],
    prompt: "Te preguntan cuántos goles metiste ayer y respondes 'Metí dos' usando NE:",
    speak: "Ne ho fatti due!", phonetic: "ne HO FAT-ti DU-e",
    glossary: { "ne ho fatti": "metí / hice (de esos)" },
    options: ["Ne ho fatti due!", "Ci ho fatti due!", "Li ho fatti due!", "Ho fatto ne due!"],
    optionNotes: [
      "¡Crack! En pasado con 'ne', el participio concuerda con lo contado: 'fatti' (plural masculino por 'gol').",
      "'Ci' no indica cantidad.",
      "Con número exacto ('due') va 'ne'.",
      "Orden incorrecto: 'ne' va antes del verbo auxiliar."
    ],
    answer: 0, note: "En pasado: 'Ne ho bevute due' (birre, fem. pl.) · 'Ne ho fatti due' (gol, masc. pl.)."
  },
  {
    id: "S7_N2_10", week: "S7", subLevel: "N2", level: "N2", topic: "gramatica", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "Si tu amigo dice 'Ci metto dieci minuti ad arrivare', ¿qué significa 'metterci'?",
    speak: "Ci metto dieci minuti!", phonetic: "chi MET-to DIE-chi mi-NU-ti",
    glossary: { metterci: "tardarse (una persona en hacer algo)" },
    options: ["Me tardo diez minutos en llegar", "Pongo diez minutos en el reloj", "Me faltan diez euros", "Llegué hace diez minutos"],
    optionNotes: [
      "¡Bien! 'Metterci' = tardarse ('Quanto ci metti?' = ¿cuánto te tardas?).",
      "No es literal sobre un reloj.",
      "No habla de dinero.",
      "Es futuro/presente, no pasado."
    ],
    answer: 0, note: "Quanto ci metti? = ¿Cuánto te tardas? · Ci metto 10 minuti = me tardo 10 min."
  },

  // =====================================================================
  // S7 · N3 (10 ejercicios: Oído, contraste CI vs NE y mecánica profunda)
  // =====================================================================
  {
    id: "S7_N3_1", week: "S7", subLevel: "N3", level: "N3", topic: "pronunciacion", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "👂 Escucha el audio y elige la frase exacta que dijeron:",
    speak: "Tranquilli, ci penso io!", phonetic: "tran-KUIL-li, chi PEN-so IO",
    options: ["Tranquilli, ci penso io!", "Basta, non ne posso più!", "Prendiamone quattro!", "Sì, me ne ricordo benissimo!"],
    optionNotes: [
      "¡Buen oído! Dijeron 'Tranquilli, ci penso io!'.",
      "No dijo 'non ne posso più'.",
      "No dijo 'prendiamone quattro'.",
      "No dijo 'me ne ricordo'."
    ],
    answer: 0, note: "'Ci penso io!' = yo me encargo."
  },
  {
    id: "S7_N3_2", week: "S7", subLevel: "N3", level: "N3", topic: "gramatica", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "Regla de oro: ¿Cuándo usas NE y cuándo usas LO/LA/LI/LE?",
    speak: "Prendo tutta la pizza vs Ne prendo due fette", phonetic: "TUT-ta la PIT-tsa vs ne PREN-do DU-e FET-te",
    options: ["NE cuando tomas una parte/cantidad ('dos rebanadas'); LO/LA cuando es el todo ('toda la pizza')", "Significan exactamente lo mismo", "NE es solo para personas y LO para cosas", "LO es plural y NE es singular"],
    optionNotes: [
      "¡Exacto! Cantidad parcial = 'Ne' ('Ne voglio due'); Objeto completo = 'Lo/La' ('La voglio tutta').",
      "Tienen funciones distintas.",
      "Ambos sirven para cosas y personas.",
      "No depende de singular/plural sino de parte vs todo."
    ],
    answer: 0, note: "Parte/cantidad = NE · Objeto completo = LO/LA/LI/LE."
  },
  {
    id: "S7_N3_3", week: "S7", subLevel: "N3", level: "N3", topic: "gramatica", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "Diferencia entre 'Ci vuole' (singular) y 'Ci vogliono' (plural): '___ un'ora per arrivare, ma ___ due biglietti.'",
    speak: "Ci vuole un'ora, ma ci vogliono due biglietti", phonetic: "chi VUO-le u-NO-ra, ma chi VO-lio-no DU-e bi-LIET-ti",
    options: ["Ci vuole / ci vogliono", "Ci vogliono / ci vuole", "Ne vuole / ne vogliono", "Ci sono / c'è"],
    optionNotes: [
      "¡Correcto! 'Un'ora' es singular → 'Ci vuole'; 'Due biglietti' es plural → 'Ci vogliono'.",
      "Están invertidos.",
      "Con 'volerci' (necesitarse) siempre va 'ci', nunca 'ne'.",
      "Eso significa 'hay', no 'se necesita'."
    ],
    answer: 0, note: "Ci vuole (1 cosa) · Ci vogliono (2+ cosas)."
  },
  {
    id: "S7_N3_4", week: "S7", subLevel: "N3", level: "N3", topic: "pronunciacion", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "👂 Escucha el audio y marca la frase exacta:",
    speak: "Ci vogliono venti minuti", phonetic: "chi VO-lio-no VEN-ti mi-NU-ti",
    options: ["Ci vogliono venti minuti", "Ci metto dieci minuti!", "Non ne vale la pena!", "Dai raga, io me ne vado!"],
    optionNotes: [
      "¡Exacto! 'Ci vogliono venti minuti'.",
      "No dijo 'ci metto dieci minuti'.",
      "No dijo 'vale la pena'.",
      "No dijo 'me ne vado'."
    ],
    answer: 0, note: "'Vogliono' se pronuncia 'vo-lio-no' (gli = ll)."
  },
  {
    id: "S7_N3_5", week: "S7", subLevel: "N3", level: "N3", topic: "gramatica", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "Cuando 'mi' o 'ti' se juntan con 'ne' ('Me ne vado', 'Te ne vai'), ¿por qué cambia la 'i' a 'e'?",
    speak: "Io me ne vado, e tu te ne vai?", phonetic: "IO me ne VA-do, e TU te ne VAI",
    options: ["Porque delante de 'ne' (igual que delante de lo/la/li/le), mi/ti/ci/vi cambian a me/te/ce/ve", "Es un error de escritura", "Solo pasa en futuro", "Significa 'no'"],
    optionNotes: [
      "¡Bien! Regla fonética universal del italiano: mi+ne → me ne, ti+ne → te ne, ci+ne → ce ne.",
      "Es la forma estándar oficial.",
      "Pasa en todos los tiempos verbales.",
      "No es negación."
    ],
    answer: 0, note: "Me ne vado (me voy) · Te ne vai (te vas) · Ce ne andiamo (nos vamos)."
  },
  {
    id: "S7_N3_6", week: "S7", subLevel: "N3", level: "N3", topic: "gramatica", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Están en una fiesta aburrida y le dices a tu amigo '¡Vámonos de aquí!' ('Ce ne andiamo?'):",
    speak: "Che noia qui, ce ne andiamo?", phonetic: "ke NO-ia KUI, che ne an-DIA-mo",
    glossary: { "ce ne andiamo": "¿nos vamos (de aquí)?" },
    options: ["Ce ne andiamo?", "Ci ne andiamo?", "Me ne andiamo?", "Ne ci andiamo?"],
    optionNotes: [
      "¡Eso! 'Ci + ne' → 'Ce ne andiamo?' = ¿nos vamos de aquí?",
      "'Ci ne' no existe; siempre se abre a 'ce ne'.",
      "'Me ne' es 'yo me voy'.",
      "Orden invertido."
    ],
    answer: 0, note: "'Ce ne andiamo!' = ¡vámonos!"
  },
  {
    id: "S7_N3_7", week: "S7", subLevel: "N3", level: "N3", topic: "pronunciacion", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "👂 Escucha el audio y selecciona qué frase escuchaste:",
    speak: "Non ci posso credere!", phonetic: "non chi POS-so KRE-de-re",
    options: ["Non ci posso credere!", "Non ne voglio più", "Sì, ci vado alle dieci", "Boh, che ne so?"],
    optionNotes: [
      "¡Buen oído! 'Non ci posso credere!'.",
      "No dijo 'non ne voglio più'.",
      "No dijo 'alle dieci'.",
      "No dijo 'che ne so'."
    ],
    answer: 0, note: "'Ci' suena 'chi'."
  },
  {
    id: "S7_N3_8", week: "S7", subLevel: "N3", level: "N3", topic: "gramatica", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Te preguntan '¿Cuántas cervezas tomaste?' y respondes 'Tomé dos' concordando el participio femenino plural:",
    speak: "Ne ho bevute due!", phonetic: "ne ho be-VU-te DU-e",
    options: ["Ne ho bevute due!", "Ne ho bevuto due!", "Ci ho bevuto due!", "Ne ho bevuti due!"],
    optionNotes: [
      "¡Crack! Como 'birre' es femenino plural, el participio termina en '-e': 'bevute'.",
      "Con 'ne' + cantidad el participio sí concuerda en género y número.",
      "'Ci' no indica cantidad.",
      "'-i' sería masculino plural (ej. 'cicchetti' → 'ne ho bevuti due')."
    ],
    answer: 0, note: "2 birre → Ne ho bevute due · 2 cicchetti → Ne ho bevuti due."
  },
  {
    id: "S7_N3_9", week: "S7", subLevel: "N3", level: "N3", topic: "gramatica", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "¿Cuál es la diferencia entre 'Ci vuole' y 'Ci metto'?",
    speak: "Ci vuole un'ora, ma io ci metto quaranta minuti", phonetic: "chi VUO-le u-NO-ra, ma IO chi MET-to kua-RAN-ta mi-NU-ti",
    options: ["'Ci vuole' es impersonal (se tarda en general); 'Ci metto' es personal (yo me tardo)", "Son idénticos", "'Ci vuole' es pasado y 'Ci metto' es futuro", "'Ci metto' es solo para comida"],
    optionNotes: [
      "¡Exacto! 'Ci vuole' = toma/se necesita; 'Ci metto / ci metti' = me tardo / te tardas.",
      "Uno es impersonal y otro lleva sujeto.",
      "Ambos están en presente.",
      "Sirve para cualquier desplazamiento o tarea."
    ],
    answer: 0, note: "Quanto ci vuole? (¿Cuánto toma?) vs Quanto ci metti? (¿Cuánto te tardas tú?)."
  },
  {
    id: "S7_N3_10", week: "S7", subLevel: "N3", level: "N3", topic: "pronunciacion", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "👂 Escucha el audio y elige la opción correcta:",
    speak: "Lascia stare, non ne vale la pena!", phonetic: "LA-sha STA-re, non ne VA-le la PE-na",
    options: ["Lascia stare, non ne vale la pena!", "Dai raga, ci siamo!", "Certo, contaci!", "Ne ho fatti due!"],
    optionNotes: [
      "¡Muy bien! 'Lascia stare, non ne vale la pena!'.",
      "No dijo 'ci siamo'.",
      "No dijo 'contaci'.",
      "No dijo 'ne ho fatti due'."
    ],
    answer: 0, note: "'Lascia stare' = déjalo así."
  },

  // =====================================================================
  // S7 · N4 (10 ejercicios: Armar oraciones con CI y NE en acción)
  // =====================================================================
  {
    id: "S7_N4_1", week: "S7", subLevel: "N4", level: "N4", topic: "gramatica", type: "sentence_builder", skill: "produccion", modes: ["normal", "noche"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#0f172a"/><text x="18" y="46" font-size="26">🥃 ✌️ 🎯</text><text x="12" y="18" fill="#38bdf8" font-size="11" font-weight="bold">PARTÍCULA NE (CANTIDAD)</text></svg>`,
    prompt: "Arma la respuesta con NE: '¿Shots? De esos quiero dos'",
    speak: "Cicchetti ne voglio due", phonetic: "chik-KET-ti ne VO-lio DU-e",
    targetTokens: ["Cicchetti", "ne", "voglio", "due"], extraTokens: ["ci", "vogliamo"],
    options: ["Cicchetti ne voglio due"], optionNotes: ["¡Exacto! 'Ne' reemplaza 'de shots'."], answer: 0, note: "'Ne voglio due'."
  },
  {
    id: "S7_N4_2", week: "S7", subLevel: "N4", level: "N4", topic: "gramatica", type: "sentence_builder", skill: "produccion", modes: ["normal", "noche"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#1e1b4b"/><text x="18" y="46" font-size="26">🪩 🕛 ➡️</text><text x="12" y="18" fill="#c7d2fe" font-size="11" font-weight="bold">PARTÍCULA CI (LUGAR)</text></svg>`,
    prompt: "Arma la frase con CI: 'Sí, voy allá a medianoche'",
    speak: "Sì ci vado a mezzanotte", phonetic: "SÌ chi VA-do a med-dza-NOT-te",
    targetTokens: ["Sì", "ci", "vado", "a", "mezzanotte"], extraTokens: ["ne", "alle"],
    options: ["Sì ci vado a mezzanotte"], optionNotes: ["¡Bien! 'Ci' reemplaza el lugar."], answer: 0, note: "'Ci vado a mezzanotte'."
  },
  {
    id: "S7_N4_3", week: "S7", subLevel: "N4", level: "N4", topic: "gramatica", type: "sentence_builder", skill: "produccion", modes: ["normal"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#064e3b"/><text x="18" y="46" font-size="26">🧊 😎 👌</text><text x="12" y="18" fill="#a7f3d0" font-size="11" font-weight="bold">ENCARGARSE DE ALGO</text></svg>`,
    prompt: "Arma la frase: 'Tranquilos chavos, yo me encargo de eso'",
    speak: "Tranquilli raga ci penso io", phonetic: "tran-KUIL-li RA-ga chi PEN-so IO",
    targetTokens: ["Tranquilli", "raga", "ci", "penso", "io"], extraTokens: ["ne", "tu"],
    options: ["Tranquilli raga ci penso io"], optionNotes: ["¡Perfecto!"], answer: 0, note: "'Ci penso io!'."
  },
  {
    id: "S7_N4_4", week: "S7", subLevel: "N4", level: "N4", topic: "gramatica", type: "sentence_builder", skill: "produccion", modes: ["normal", "noche"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#312e81"/><text x="18" y="46" font-size="26">😴 🚪 👋</text><text x="12" y="18" fill="#e0e7ff" font-size="11" font-weight="bold">ANDARSENE (IRSE)</text></svg>`,
    prompt: "Arma la frase: 'Ya me voy, estoy muy cansado'",
    speak: "Io me ne vado sono molto stanco", phonetic: "IO me ne VA-do SO-no MOL-to STAN-ko",
    targetTokens: ["Io", "me", "ne", "vado", "sono", "molto", "stanco"], extraTokens: ["mi", "ci"],
    options: ["Io me ne vado sono molto stanco"], optionNotes: ["¡Impecable!"], answer: 0, note: "'Me ne vado!'."
  },
  {
    id: "S7_N4_5", week: "S7", subLevel: "N4", level: "N4", topic: "gramatica", type: "sentence_builder", skill: "produccion", modes: ["normal"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#1e293b"/><text x="18" y="46" font-size="26">⏱️ 🚶‍♂️ 🏟️</text><text x="12" y="18" fill="#fbbf24" font-size="11" font-weight="bold">TIEMPO NECESARIO</text></svg>`,
    prompt: "Arma la frase: 'Toma veinte minutos para llegar'",
    speak: "Ci vogliono venti minuti per arrivare", phonetic: "chi VO-lio-no VEN-ti mi-NU-ti per ar-ri-VA-re",
    targetTokens: ["Ci", "vogliono", "venti", "minuti", "per", "arrivare"], extraTokens: ["vuole", "Ne"],
    options: ["Ci vogliono venti minuti per arrivare"], optionNotes: ["¡Eso! Plural 'venti minuti' → 'Ci vogliono'."], answer: 0, note: "'Ci vogliono venti minuti'."
  },
  {
    id: "S7_N4_6", week: "S7", subLevel: "N4", level: "N4", topic: "gramatica", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Te ofrecen más cerveza pero ya tomaste suficiente: 'No grazie, non ___ voglio più.'",
    speak: "No grazie, non ne voglio più", phonetic: "non ne VO-lio PIÙ",
    options: ["ne", "ci", "la", "mi"],
    optionNotes: [
      "¡Exacto! 'Non ne voglio più' = ya no quiero más de eso.",
      "'Ci' no indica cantidad.",
      "Con 'più' (más de eso) se usa 'ne'.",
      "'Mi' es a mí."
    ],
    answer: 0, note: "'Non ne voglio più'."
  },
  {
    id: "S7_N4_7", week: "S7", subLevel: "N4", level: "N4", topic: "gramatica", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "Quieres preguntar a tu amigo cuánto se tarda en llegar: 'Quanto ___ metti ad arrivare?'",
    speak: "Quanto ci metti ad arrivare?", phonetic: "KUAN-to chi MET-ti ad ar-ri-VA-re",
    options: ["ci", "ne", "ti", "lo"],
    optionNotes: [
      "¡Bien! El verbo pronominal es 'metterci' ('Quanto ci metti?').",
      "No se usa 'ne'.",
      "No se usa 'ti'.",
      "No se usa 'lo'."
    ],
    answer: 0, note: "'Quanto ci metti?' = ¿cuánto te tardas?"
  },
  {
    id: "S7_N4_8", week: "S7", subLevel: "N4", level: "N4", topic: "jerga", type: "sentence_builder", skill: "produccion", modes: ["normal", "noche"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#3b0764"/><text x="18" y="46" font-size="26">🤯 😱 💬</text><text x="12" y="18" fill="#f3e8ff" font-size="11" font-weight="bold">ASOMBRO TOTAL</text></svg>`,
    prompt: "Arma la reacción: '¡No me la puedo creer, qué locura!'",
    speak: "Non ci posso credere che pazzia", phonetic: "non chi POS-so KRE-de-re ke pat-TSI-a",
    glossary: { pazzia: "locura" },
    targetTokens: ["Non", "ci", "posso", "credere", "che", "pazzia"], extraTokens: ["ne", "voglio"],
    options: ["Non ci posso credere che pazzia"], optionNotes: ["¡100% nativo!"], answer: 0, note: "'Non ci posso credere!'."
  },
  {
    id: "S7_N4_9", week: "S7", subLevel: "N4", level: "N4", topic: "gramatica", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Propones irse juntos del lugar: '¿Nos vamos de aquí?' → '___ ne andiamo?'",
    speak: "Ce ne andiamo?", phonetic: "che ne an-DIA-mo",
    options: ["Ce", "Ci", "Me", "Te"],
    optionNotes: [
      "¡Correcto! 'Ci + ne' se transforma en 'Ce ne'.",
      "'Ci ne' no es correcto.",
      "'Me ne' es 'yo me voy'.",
      "'Te ne' es 'tú te vas'."
    ],
    answer: 0, note: "'Ce ne andiamo?'."
  },
  {
    id: "S7_N4_10", week: "S7", subLevel: "N4", level: "N4", topic: "gramatica", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "Te preguntan cuántos hermanos tienes y respondes 'Tengo dos' con NE: '___ ho due!'",
    speak: "Ne ho due!", phonetic: "ne HO DU-e",
    options: ["Ne", "Ci", "Li", "Gli"],
    optionNotes: [
      "¡Exacto! Siempre que respondes con un número ('dos'), va 'Ne'.",
      "'Ci' no indica cantidad.",
      "Con número exacto va 'ne'.",
      "Con número exacto va 'ne'."
    ],
    answer: 0, note: "Fratelli? Ne ho due!"
  },

  // =====================================================================
  // S7 · N5 (10 ejercicios: Jefe de Semana 7 — Maestría en CI y NE)
  // =====================================================================
  {
    id: "S7_N5_1", week: "S7", subLevel: "N5", level: "N5", topic: "gramatica", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "👑 Reto S7: Traduce este mini-diálogo: '— Quanti cicchetti prendiamo? — Mah, prendiamone quattro! — Ci sta, ci penso io!'",
    speak: "Quanti cicchetti prendiamo? Prendiamone quattro! Ci sta, ci penso io!", phonetic: "KUAN-ti chik-KET-ti pren-DIA-mo? pren-DIA-mo-ne KUAT-tro! chi STA, chi PEN-so IO!",
    options: ["— ¿Cuántos shots pedimos? — Pues pidamos cuatro. — ¡Me late, yo me encargo!", "— ¿Dónde están los shots? — Ya nos vamos. — ¡Qué flojera!", "— ¿Te gustan los shots? — Ya no quiero más. — ¡No me la puedo creer!", "— ¿Cuánto cuestan? — Veinte euros. — ¡No vale la pena!"],
    optionNotes: [
      "¡Crack total! Dominaste 'ne' para cantidad + 'ci sta' + 'ci penso io' en una sola plática.",
      "No pregunta dónde están ni dice que se van.",
      "No dice que ya no quiere más.",
      "No habla de precios."
    ],
    answer: 0, note: "Fluidez real con partículas comodín."
  },
  {
    id: "S7_N5_2", week: "S7", subLevel: "N5", level: "N5", topic: "gramatica", type: "sentence_builder", skill: "produccion", modes: ["normal", "noche"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#312e81"/><text x="18" y="46" font-size="26">👑 🍻 🚪</text><text x="12" y="18" fill="#e0e7ff" font-size="11" font-weight="bold">JEFE S7 · COMBINACIÓN CI + NE</text></svg>`,
    prompt: "👑 Arma la frase: '¿Ya estamos listos? ¡Vámonos de aquí que se tarda veinte minutos!'",
    speak: "Ci siamo ce ne andiamo che ci vogliono venti minuti", phonetic: "chi SIA-mo che ne an-DIA-mo ke chi VO-lio-no VEN-ti mi-NU-ti",
    targetTokens: ["Ci", "siamo", "ce", "ne", "andiamo", "che", "ci", "vogliono", "venti", "minuti"], extraTokens: ["vuole", "mi"],
    options: ["Ci siamo ce ne andiamo che ci vogliono venti minuti"], optionNotes: ["¡Nivel C1 callejero!"], answer: 0, note: "Ci siamo + ce ne andiamo + ci vogliono."
  },
  {
    id: "S7_N5_3", week: "S7", subLevel: "N5", level: "N5", topic: "gramatica", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "👑 Reto S7: Relaciona cada expresión con su sentido real: 'Ci sta', 'Ci sto', 'Ci siamo', 'Ci penso io':",
    speak: "Ci sta, ci sto, ci siamo, ci penso io", phonetic: "chi STA, chi STO, chi SIA-mo, chi PEN-so IO",
    options: ["Me late · Le entro · Ya estamos · Yo me encargo", "De eso quiero · Me voy · Ni idea · No aguanto más", "Voy allá · Tardo diez min · Cuenta conmigo · Vale la pena", "Hay uno · Hay varios · Tengo tres · Ya no quiero"],
    optionNotes: [
      "¡Perfecto! Las 4 joyas de la partícula 'ci' diferenciadas al 100%.",
      "Esas corresponden a expresiones con 'ne'.",
      "Mezcla otras expresiones.",
      "Mezcla expresiones de cantidad."
    ],
    answer: 0, note: "Cuatro frases indispensables en tu día a día."
  },
  {
    id: "S7_N5_4", week: "S7", subLevel: "N5", level: "N5", topic: "gramatica", type: "mcq", skill: "produccion", modes: ["normal", "cancha"],
    prompt: "👑 Reto S7: Te preguntan cuántas cervezas compraste y respondes 'Compré seis' concordando el participio:",
    speak: "Birre? Ne ho comprate sei!", phonetic: "BIR-re? ne ho kom-PRA-te SEI",
    options: ["Ne ho comprate sei!", "Ne ho comprato sei!", "Ci ho comprate sei!", "Le ho comprate sei!"],
    optionNotes: [
      "¡Exacto! 'Birre' es femenino plural → 'comprate'.",
      "Con 'ne' + cantidad debe concordar el participio ('comprate', no 'comprato').",
      "'Ci' no indica cantidad.",
      "Con número exacto ('sei') se usa 'ne'."
    ],
    answer: 0, note: "Ne ho comprate sei (birre) · Ne ho comprati sei (biglietti)."
  },
  {
    id: "S7_N5_5", week: "S7", subLevel: "N5", level: "N5", topic: "gramatica", type: "sentence_builder", skill: "produccion", modes: ["normal"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#064e3b"/><text x="18" y="46" font-size="26">🤷‍♂️ ❓ 🚂</text><text x="12" y="18" fill="#a7f3d0" font-size="11" font-weight="bold">JEFE S7 · NI IDEA</text></svg>`,
    prompt: "👑 Arma la frase: '¿Qué sé yo de eso? ¡Ya no aguanto más!'",
    speak: "Che ne so non ne posso più", phonetic: "ke ne SO non ne POS-so PIÙ",
    targetTokens: ["Che", "ne", "so", "non", "ne", "posso", "più"], extraTokens: ["ci", "voglio"],
    options: ["Che ne so non ne posso più"], optionNotes: ["¡Expresividad italiana pura!"], answer: 0, note: "Doble uso natural de 'ne'."
  },
  {
    id: "S7_N5_6", week: "S7", subLevel: "N5", level: "N5", topic: "gramatica", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "👑 Reto S7: Si un amigo te dice 'Non vale la pena arrabbiarsi, lasciamo stare!', ¿qué consejo te da?",
    speak: "Non ne vale la pena, lasciamo stare!", phonetic: "non ne VA-le la PE-na, la-SHIA-mo STA-re",
    options: ["Que no vale la pena enojarse y mejor lo dejen pasar", "Que vayan a reclamarle al árbitro", "Que compren más boletos", "Que se vayan corriendo"],
    optionNotes: [
      "¡Bien! 'Non ne vale la pena' + 'lasciamo stare' = no vale la pena, déjalo así.",
      "No pide reclamar.",
      "No habla de boletos.",
      "No pide correr."
    ],
    answer: 0, note: "'Lasciamo stare' = dejémoslo así."
  },
  {
    id: "S7_N5_7", week: "S7", subLevel: "N5", level: "N5", topic: "gramatica", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "👑 Reto S7: Responde rápido: '¿Cuánto te tardas?' → 'Me tardo cinco minutos':",
    speak: "Quanto ci metti? Ci metto cinque minuti!", phonetic: "KUAN-to chi MET-ti? chi MET-to CHIN-kue mi-NU-ti",
    options: ["Ci metto cinque minuti!", "Ne metto cinque minuti!", "Ci vuole cinque minuti!", "Mi metto cinque minuti!"],
    optionNotes: [
      "¡Exacto! Personal ('yo me tardo') = 'Ci metto...'.",
      "No usa 'ne'.",
      "'Ci vuole' es impersonal y además en plural sería 'ci vogliono'.",
      "'Mi metto' significa 'me pongo' (ropa)."
    ],
    answer: 0, note: "'Ci metto cinque minuti!'."
  },
  {
    id: "S7_N5_8", week: "S7", subLevel: "N5", level: "N5", topic: "gramatica", type: "sentence_builder", skill: "produccion", modes: ["normal", "noche"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#1e293b"/><text x="18" y="46" font-size="26">🍕 🙅‍♂️ ✅</text><text x="12" y="18" fill="#38bdf8" font-size="11" font-weight="bold">JEFE S7 · LLENO TOTAL</text></svg>`,
    prompt: "👑 Arma la frase: 'Gracias pero ya no quiero más de eso, comí demasiado'",
    speak: "Grazie ma non ne voglio più ho mangiato troppo", phonetic: "GRAT-tsie ma non ne VO-lio PIÙ ho man-YA-to TROP-po",
    targetTokens: ["Grazie", "ma", "non", "ne", "voglio", "più", "ho", "mangiato", "troppo"], extraTokens: ["ci", "sono"],
    options: ["Grazie ma non ne voglio più ho mangiato troppo"], optionNotes: ["¡Impecable!"], answer: 0, note: "'Non ne voglio più' + pasado próximo."
  },
  {
    id: "S7_N5_9", week: "S7", subLevel: "N5", level: "N5", topic: "gramatica", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "👑 Reto S7: En 'Ci vediamo domani, contaci!', ¿qué significa cada 'ci'?",
    speak: "Ci vediamo domani, contaci!", phonetic: "chi ve-DIA-mo do-MA-ni, KON-ta-chi",
    options: ["1) 'nos' (nos vemos) · 2) 'con ello' (cuenta con ello)", "1) 'ahí' · 2) 'dos veces'", "1) 'de eso' · 2) 'aquí'", "Ambos significan 'aquí'"],
    optionNotes: [
      "¡Crack! 'Ci' también es el pronombre reflexivo/recíproco de 'nosotros' ('ci vediamo' = nos vemos).",
      "No indica cantidad.",
      "No significa 'de eso'.",
      "Tienen dos matices distintos en la misma frase."
    ],
    answer: 0, note: "'Ci' sirve para 'nos', 'ahí' y 'en eso'."
  },
  {
    id: "S7_N5_10", week: "S7", subLevel: "N5", level: "N5", topic: "gramatica", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "👑 Cierre S7: Reaccionas al plan completo: '¡Me late el plan, yo le entro y pidamos tres cervezas!'",
    speak: "Ci sta il piano, ci sto e prendiamone tre!", phonetic: "chi STA il PIA-no, chi STO e pren-DIA-mo-ne TRE",
    options: ["Ci sta il piano, ci sto e prendiamone tre!", "Ne sta il piano, ne sto e prendiamoci tre!", "Ci vuole il piano, ci metto e prendiamole tre!", "Non ci credo, me ne vado e non ne voglio più!"],
    optionNotes: [
      "¡Semana 7 dominada al 100%! Ya usas 'ci' y 'ne' como un italiano nativo.",
      "Invierte 'ci' y 'ne'.",
      "Mezcla verbos de tiempo.",
      "Eso dice que ya te vas."
    ],
    answer: 0, note: "¡Listo para la Semana 8 (Pasado próximo y verbos con -isc-)!"
  }
];
