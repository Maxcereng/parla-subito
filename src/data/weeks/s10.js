/* =====================================================================
   js/weeks/s10.js — Semana 10: Fluidez total, modismos avanzados,
                       ironía y reto social completo (50 únicos)
   Distribución: 10 en N1, 10 en N2, 10 en N3, 10 en N4, 10 en N5
   ===================================================================== */

export const S10_ITEMS = [
  // =====================================================================
  // S10 · N1 (10 ejercicios: Modismos cotidianos de nivel nativo)
  // =====================================================================
  {
    id: "S10_N1_1", week: "S10", subLevel: "N1", level: "N1", topic: "jerga", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Ya mueres de ganas de que llegue el viaje o la fiesta del sábado. ¿Qué expresión usas?",
    speak: "Non vedo l'ora che arrivi sabato!", phonetic: "non VE-do LO-ra ke ar-RI-vi SA-ba-to",
    glossary: { "non vedo l'ora": "muero de ganas / no veo la hora" },
    options: ["Non vedo l'ora!", "Non ci siamo!", "Fa niente!", "Mica tanto!"],
    optionNotes: [
      "¡Exacto! 'Non vedo l'ora!' = muero de ganas / ya quiero que pase.",
      "'Non ci siamo' es 'no vamos bien'.",
      "'Fa niente' es no pasa nada.",
      "'Mica tanto' es no tanto."
    ],
    answer: 0, note: "'Non vedo l'ora!' = muero de ganas."
  },
  {
    id: "S10_N1_2", week: "S10", subLevel: "N1", level: "N1", topic: "jerga", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "Cuando un italiano dice 'In bocca al lupo!', ¿cuál es la respuesta tradicional que espera oír?",
    speak: "In bocca al lupo! — Crepi il lupo!", phonetic: "in BOK-ka al LU-po — KRE-pi il LU-po",
    glossary: { "crepi!": "¡que muera (el lobo)! / gracias" },
    options: ["Crepi! (o 'Crepi il lupo!')", "Grazie mille!", "Figurati!", "Prego!"],
    optionNotes: [
      "¡Bien! En Italia responder 'Grazie' a 'In bocca al lupo' se considera de mala suerte; siempre di 'Crepi!' o 'Viva il lupo!'.",
      "Decir 'grazie' rompe la tradición de buena suerte.",
      "'Figurati' es de nada.",
      "'Prego' es adelante/de nada."
    ],
    answer: 0, note: "In bocca al lupo! → Crepi!"
  },
  {
    id: "S10_N1_3", week: "S10", subLevel: "N1", level: "N1", topic: "jerga", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "Estás buscando las llaves por toda la casa y justo estaban enfrente de ti. Alguien dice: 'Se era un lupo ti mordeva!'. ¿Qué quiere decir?",
    speak: "Ce l'hai proprio sotto il naso!", phonetic: "che LAI PRO-prio SOT-to il NA-zo",
    glossary: { "sotto il naso": "debajo de las narices" },
    options: ["Que lo tenías enfrente de tus narices y no lo veías", "Que hay un perro afuera", "Que llegaste tarde", "Que hace mucho frío"],
    optionNotes: [
      "¡Correcto! Igual que en español: 'Ce l'hai sotto il naso!' = lo tienes en tus narices.",
      "No habla de perros.",
      "No habla de puntualidad.",
      "No habla del clima."
    ],
    answer: 0, note: "'Sotto il naso' = delante de las narices."
  },
  {
    id: "S10_N1_4", week: "S10", subLevel: "N1", level: "N1", topic: "jerga", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "Tu amigo llega empapado porque cayó un diluvio: 'Piove a catinelle!'. ¿Cómo está lloviendo?",
    speak: "Mamma mia, piove a catinelle!", phonetic: "PIO-ve a ka-ti-NEL-le",
    glossary: { "piove a catinelle": "llueve a cántaros" },
    options: ["Está lloviendo a cántaros / durísimo", "Apenas chispea", "Está nevando", "Hace muchísimo sol"],
    optionNotes: [
      "¡Exacto! 'Piovere a catinelle' = llover a cántaros.",
      "Chispear es 'piovigginare'.",
      "Nevar es 'nevicare'.",
      "Sol es 'c'è il sole'."
    ],
    answer: 0, note: "'Piove a catinelle!' = cae un aguacero."
  },
  {
    id: "S10_N1_5", week: "S10", subLevel: "N1", level: "N1", topic: "jerga", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "Alguien te pregunta si el examen estuvo difícil y respondes '¡Estuvo regalado / pan comido!' ('Una passeggiata!'):",
    speak: "È stato una passeggiata!", phonetic: "è STA-to u-na pas-sed-YA-ta",
    glossary: { "una passeggiata": "un paseo / pan comido" },
    options: ["È stato una passeggiata!", "È stato un incubo!", "Non ci siamo!", "Che fatica!"],
    optionNotes: [
      "¡Eso! 'Una passeggiata' (literal: un paseo) = pan comido / facilísimo.",
      "'Un incubo' es una pesadilla.",
      "'Non ci siamo' es 'no vamos bien'.",
      "'Che fatica' es qué cansancio."
    ],
    answer: 0, note: "'È stato una passeggiata!' = estuvo pan comido."
  },
  {
    id: "S10_N1_6", week: "S10", subLevel: "N1", level: "N1", topic: "jerga", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "En medio de un debate un amigo te dice: 'Hai centrato il punto!'. ¿Qué te reconoce?",
    speak: "Esatto, hai centrato il punto!", phonetic: "e-ZAT-to, hai chen-TRA-to il PUN-to",
    glossary: { "centrare il punto": "dar en el clavo" },
    options: ["Que diste exactamente en el clavo", "Que te equivocaste por completo", "Que cambiaste de tema", "Que hablas muy bajito"],
    optionNotes: [
      "¡Bien! 'Centrare il punto' = dar en el clavo.",
      "Equivocarse es 'sbagliare'.",
      "Cambiar de tema es 'cambiare discorso'.",
      "Bajito es 'a bassa voce'."
    ],
    answer: 0, note: "'Hai centrato il punto!' = diste en el clavo."
  },
  {
    id: "S10_N1_7", week: "S10", subLevel: "N1", level: "N1", topic: "jerga", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "Te piden un favor y respondes 'Con mucho gusto / encantado':",
    speak: "Volentieri! Dimmi pure!", phonetic: "vo-len-TIE-ri! DIM-mi PU-re",
    glossary: { volentieri: "con mucho gusto / encantado" },
    options: ["Volentieri!", "Mica vero!", "Per niente!", "Magari!"],
    optionNotes: [
      "¡Correcto! 'Volentieri!' = con todo gusto.",
      "'Mica vero' es no es cierto.",
      "'Per niente' es para nada.",
      "'Magari!' significa '¡ojalá!'."
    ],
    answer: 0, note: "Volentieri = con mucho gusto · Magari! = ¡ojalá!"
  },
  {
    id: "S10_N1_8", week: "S10", subLevel: "N1", level: "N1", topic: "jerga", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "Si te preguntan 'Vieni in vacanza con noi quest'estate?' y respondes 'Magari!', ¿qué expresas?",
    speak: "Magari! Sarebbe fantastico!", phonetic: "ma-GA-ri! sa-REB-be fan-TAS-ti-ko",
    glossary: { magari: "¡ojalá! / ¡ya quisiera!" },
    options: ["¡Ojalá / ya quisiera! (deseo fuerte)", "Ni loco voy", "Seguro que sí voy mañana", "No te escuché"],
    optionNotes: [
      "¡Exacto! 'Magari!' es la palabra favorita en Italia para decir '¡ojalá! / ¡ya quisiera!'.",
      "Negación rotunda sería 'Mai nella vita!'.",
      "Seguro sería 'Sicuro!'.",
      "No escuché es 'Non ho sentito'."
    ],
    answer: 0, note: "'Magari!' = ¡ojalá!"
  },
  {
    id: "S10_N1_9", week: "S10", subLevel: "N1", level: "N1", topic: "jerga", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "Tu compañero está nervioso antes de exponer y le dices '¡Tranquilo, no muerde!':",
    speak: "Stai tranquillo, non morde mica!", phonetic: "STAI tran-KUIL-lo, non MOR-de MI-ka",
    glossary: { "mica": "para nada / ni (refuerzo coloquial)" },
    options: ["Stai tranquillo, non morde mica!", "Sbrigati, sei in ritardo!", "Non ci posso credere!", "Che sfiga!"],
    optionNotes: [
      "¡Bien! 'Mica' refuerza la negación de forma súper coloquial.",
      "'Sbrigati' significa ¡apúrate!",
      "'Non ci posso credere' es no me la puedo creer.",
      "'Che sfiga' es qué mala suerte."
    ],
    answer: 0, note: "'Sbrigati!' = ¡apúrate / date prisa!"
  },
  {
    id: "S10_N1_10", week: "S10", subLevel: "N1", level: "N1", topic: "jerga", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "En una cena deliciosa alguien exclama: 'Questa pasta è la fine del mondo!'. ¿Cómo está la pasta?",
    speak: "Questa pasta è la fine del mondo!", phonetic: "è la FI-ne del MON-do",
    glossary: { "la fine del mondo": "espectacular / de otro mundo" },
    options: ["Espectacular / buenísima (de otro mundo)", "Quemada y incomible", "Muy picante", "Fría"],
    optionNotes: [
      "¡Exacto! 'Essere la fine del mondo' = estar buenísimo / espectacular.",
      "Quemada es 'bruciata'.",
      "Picante es 'piccante'.",
      "Fría es 'fredda'."
    ],
    answer: 0, note: "'È la fine del mondo!' = está espectacular."
  },

  // =====================================================================
  // S10 · N2 (10 ejercicios: Ironía, reacciones rápidas y vida social)
  // =====================================================================
  {
    id: "S10_N2_1", week: "S10", subLevel: "N2", level: "N2", topic: "jerga", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "Un amigo llega 45 minutos tarde y dice 'Scusa, c'era traffico'. Tú respondes con ironía: 'Ma dai, non me l'aspettavo proprio!'. ¿Qué dices?",
    speak: "Ma dai, non me l'aspettavo proprio!", phonetic: "ma DAI, non me las-pet-TA-vo PRO-prio",
    glossary: { aspettarsi: "esperarse / imaginarse" },
    options: ["¡No manches, no me lo esperaba para nada! (sarcasmo)", "¡Qué puntual eres!", "¡Qué buena noticia!", "¡Muchas gracias!"],
    optionNotes: [
      "¡Bien! La ironía italiana usa mucho 'Ma dai...' + tono exagerado.",
      "Puntual es 'puntuale'.",
      "No es una noticia positiva.",
      "No está agradeciendo."
    ],
    answer: 0, note: "'Non me l'aspettavo!' = no me lo esperaba."
  },
  {
    id: "S10_N2_2", week: "S10", subLevel: "N2", level: "N2", topic: "jerga", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Tus amigos están tardando muchísimo en arreglarse para salir y les metes prisa:",
    speak: "Dai raga, sbrigatevi che facciamo tardi!", phonetic: "DAI RA-ga, zbri-GA-te-vi ke fat-CHA-mo TAR-di",
    glossary: { sbrigatevi: "¡apúrense!", "fare tardi": "llegar tarde / hacérsenos tarde" },
    options: ["Sbrigatevi che facciamo tardi!", "Prendetevela comoda!", "Andiamo a dormire!", "Tutto a posto, aspettiamo due ore!"],
    optionNotes: [
      "¡Eso! 'Sbrigati!' (a uno) / 'Sbrigatevi!' (a varios) = ¡apúrense!",
      "'Prendetevela comoda' significa 'tómenselo con calma'.",
      "Eso dice 'vámonos a dormir'.",
      "Eso dice 'esperamos dos horas'."
    ],
    answer: 0, note: "Sbrigati! (tú) · Sbrigatevi! (ustedes)."
  },
  {
    id: "S10_N2_3", week: "S10", subLevel: "N2", level: "N2", topic: "jerga", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "Alguien cuenta una historia exageradísima y le contestas: 'Ma fammi il piacere!'. ¿Qué expresas?",
    speak: "Ma fammi il piacere!", phonetic: "ma FAM-mi il pia-CHE-re",
    glossary: { "fammi il piacere": "¡por favor, no inventes / no me digas!" },
    options: ["¡Por favor, no inventes / no digas tonterías!", "Hazme un favor urgente", "Con mucho gusto", "Tienes toda la razón"],
    optionNotes: [
      "¡Exacto! 'Ma fammi il piacere!' es una expresión coloquial de incredulidad o fastidio suave.",
      "Pedir un favor real es 'Mi fai un favore?'.",
      "Con mucho gusto es 'volentieri'.",
      "Tienes razón es 'hai ragione'."
    ],
    answer: 0, note: "Pedir favor = 'Mi fai un favore?' · Incredulidad = 'Ma fammi il piacere!'."
  },
  {
    id: "S10_N2_4", week: "S10", subLevel: "N2", level: "N2", topic: "jerga", type: "mcq", skill: "produccion", modes: ["normal", "cancha"],
    prompt: "Están practicando una jugada o un ejercicio y todavía no sale bien. El entrenador dice 'Todavía no / aún falta':",
    speak: "Ragazzi, non ci siamo ancora!", phonetic: "ra-GAT-tsi, non chi SIA-mo an-KO-ra",
    glossary: { "non ci siamo": "no vamos bien / todavía no sale" },
    options: ["Non ci siamo ancora!", "Ci siamo già!", "È la fine del mondo!", "In bocca al lupo!"],
    optionNotes: [
      "¡Correcto! 'Non ci siamo!' = así no / todavía no sale bien.",
      "'Ci siamo già' es lo opuesto: ya estamos listos.",
      "Eso es para algo buenísimo.",
      "Eso desea buena suerte."
    ],
    answer: 0, note: "Ci siamo! (ya quedó) ↔ Non ci siamo! (todavía no)."
  },
  {
    id: "S10_N2_5", week: "S10", subLevel: "N2", level: "N2", topic: "jerga", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "Si tu amigo dice 'Stasera non ho un euro, sono al verde!', ¿cómo anda de dinero?",
    speak: "Stasera sono proprio al verde!", phonetic: "sta-SE-ra SO-no PRO-prio al VER-de",
    glossary: { "essere al verde": "estar sin un quinto / bruja" },
    options: ["Está sin un quinto / totalmente bruja", "Ganó la lotería", "Compró ropa verde", "Va al parque"],
    optionNotes: [
      "¡Bien! 'Essere al verde' = estar sin dinero / bruja.",
      "No ganó nada.",
      "No habla de ropa.",
      "No habla de parques."
    ],
    answer: 0, note: "'Sono al verde!' = ando sin un peso."
  },
  {
    id: "S10_N2_6", week: "S10", subLevel: "N2", level: "N2", topic: "jerga", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "Alguien te pide consejo y le dices: 'Al posto tuo, io accetterei subito!'. ¿Qué significa 'Al posto tuo'?",
    speak: "Al posto tuo, io ci andrei subito!", phonetic: "al POS-to TU-o, IO chi an-DREI SU-bi-to",
    glossary: { "al posto tuo": "en tu lugar" },
    options: ["En tu lugar / si yo fuera tú", "En tu asiento", "En tu casa", "En tu trabajo"],
    optionNotes: [
      "¡Exacto! 'Al posto tuo' = en tu lugar.",
      "Asiento es 'posto a sedere', pero aquí es figurado.",
      "Casa es 'casa'.",
      "Trabajo es 'lavoro'."
    ],
    answer: 0, note: "'Al posto tuo...' = en tu lugar..."
  },
  {
    id: "S10_N2_7", week: "S10", subLevel: "N2", level: "N2", topic: "jerga", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Quieres decir '¡Ni de broma / ni lo sueñes!':",
    speak: "Ma neanche per sogno!", phonetic: "ma ne-AN-ke per SO-ño",
    glossary: { "neanche per sogno": "ni en sueños / ni de broma" },
    options: ["Neanche per sogno!", "Volentieri!", "Ci sto!", "Meno male!"],
    optionNotes: [
      "¡Eso! 'Neanche per sogno!' (o 'Nemmeno per sogno!') = ni en sueños.",
      "'Volentieri' es con mucho gusto.",
      "'Ci sto' es le entro.",
      "'Meno male' es menos mal."
    ],
    answer: 0, note: "'Neanche per sogno!' = ni de chiste."
  },
  {
    id: "S10_N2_8", week: "S10", subLevel: "N2", level: "N2", topic: "jerga", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "Tu compañero llega justo cuando empezaba a llover torrencialmente y dice: 'Meno male che sono arrivato in tempo!'. ¿Qué significa 'Meno male'?",
    speak: "Meno male che sono arrivato in tempo!", phonetic: "ME-no MA-le ke SO-no ar-ri-VA-to in TEM-po",
    glossary: { "meno male": "menos mal / qué bueno" },
    options: ["Menos mal / qué alivio", "Qué lástima", "Qué mala suerte", "Por supuesto"],
    optionNotes: [
      "¡Correcto! 'Meno male!' = menos mal.",
      "Qué lástima es 'che peccato!'.",
      "Mala suerte es 'che sfiga!'.",
      "Por supuesto es 'certo / ovvio'."
    ],
    answer: 0, note: "Meno male! (menos mal) ↔ Che peccato! (qué lástima)."
  },
  {
    id: "S10_N2_9", week: "S10", subLevel: "N2", level: "N2", topic: "jerga", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "En una plática alguien dice: 'A proposito, hai sentito Marco ultimamente?'. ¿Para qué usa 'A proposito'?",
    speak: "A proposito, hai sentito Marco?", phonetic: "a pro-PO-zi-to, hai sen-TI-to MAR-ko",
    glossary: { "a proposito": "por cierto / a propósito" },
    options: ["Para decir 'Por cierto...' y sacar un tema relacionado", "Para pedir perdón por algo hecho a propósito", "Para despedirse", "Para decir 'en resumen'"],
    optionNotes: [
      "¡Bien! En conversación 'A proposito...' significa 'Por cierto...'.",
      "'A posta' significa 'a propósito / intencionalmente'.",
      "No es despedida.",
      "En resumen es 'insomma'."
    ],
    answer: 0, note: "A proposito = por cierto · A posta = intencionalmente."
  },
  {
    id: "S10_N2_10", week: "S10", subLevel: "N2", level: "N2", topic: "jerga", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "La muletilla italiana #1 para resumir o cerrar una explicación ('en fin / o sea / total'):",
    speak: "Insomma, alla fine abbiamo deciso di restare!", phonetic: "in-SOM-ma, al-la FI-ne ab-BIA-mo de-CHI-zo di res-TA-re",
    glossary: { insomma: "en fin / total / más o menos" },
    options: ["Insomma", "Magari", "Appunto", "Figurati"],
    optionNotes: [
      "¡Exacto! 'Insomma' es el comodín de los italianos para resumir ('en fin / total') o decir 'más o menos'.",
      "'Magari' es ojalá.",
      "'Appunto' es 'exactamente / justo eso'.",
      "'Figurati' es de nada."
    ],
    answer: 0, note: "Muletillas top: Allora (entonces), Cioè (o sea), Insomma (en fin), Appunto (exacto)."
  },

  // =====================================================================
  // S10 · N3 (10 ejercicios: Oído rápido, muletillas y condicional/subjuntivo)
  // =====================================================================
  {
    id: "S10_N3_1", week: "S10", subLevel: "N3", level: "N3", topic: "pronunciacion", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "👂 Escucha el audio y elige exactamente qué frase dijeron:",
    speak: "Non vedo l'ora che arrivi sabato!", phonetic: "non VE-do LO-ra ke ar-RI-vi SA-ba-to",
    options: ["Non vedo l'ora che arrivi sabato!", "Dai raga, sbrigatevi che facciamo tardi!", "Meno male che sono arrivato in tempo!", "Questa pasta è la fine del mondo!"],
    optionNotes: [
      "¡Buen oído! 'Non vedo l'ora che arrivi sabato!'.",
      "No dijo 'sbrigatevi'.",
      "No dijo 'meno male'.",
      "No habló de pasta."
    ],
    answer: 0, note: "'Non vedo l'ora!'."
  },
  {
    id: "S10_N3_2", week: "S10", subLevel: "N3", level: "N3", topic: "gramatica", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "Para dar consejos o hablar de planes hipotéticos ('Yo iría / Yo haría'): 'Al posto tuo, io ___ subito!' (andare en condicional):",
    speak: "Al posto tuo, io ci andrei subito!", phonetic: "al POS-to TU-o, IO chi an-DREI SU-bi-to",
    glossary: { andrei: "iría", farei: "haría" },
    options: ["ci andrei", "ci andavo", "ci vado", "ci sono andato"],
    optionNotes: [
      "¡Exacto! El condicional termina en '-ei' para 'io': 'andrei' (iría), 'farei' (haría), 'vorrei' (quisiera).",
      "'Andavo' es imperfecto ('iba').",
      "'Vado' es presente ('voy').",
      "'Sono andato' es pasado ('fui')."
    ],
    answer: 0, note: "Condicional 'io': vorrei (quisiera), farei (haría), andrei (iría), direi (diría)."
  },
  {
    id: "S10_N3_3", week: "S10", subLevel: "N3", level: "N3", topic: "jerga", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "Cuando un italiano está 100% de acuerdo con lo que acabas de decir, suelta una sola palabra: 'Appunto!'. Significa:",
    speak: "Appunto! È proprio quello che dicevo io!", phonetic: "ap-PUN-to! è PRO-prio KUEL-lo ke di-CHE-vo IO",
    glossary: { appunto: "¡exacto! / ¡justo eso!" },
    options: ["¡Exactamente! / ¡Justo a eso me refiero!", "Apunta esto en tu cuaderno", "A punto de salir", "No estoy de acuerdo"],
    optionNotes: [
      "¡Crack! 'Appunto!' = ¡exactamente! / ¡justo eso!",
      "Apuntar en cuaderno es 'prendere appunti'.",
      "A punto de es 'sul punto di'.",
      "Todo lo contrario: está totalmente de acuerdo."
    ],
    answer: 0, note: "'Appunto!' = ¡exacto!"
  },
  {
    id: "S10_N3_4", week: "S10", subLevel: "N3", level: "N3", topic: "pronunciacion", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "👂 Escucha el audio y marca la frase exacta:",
    speak: "Dai raga, sbrigatevi che facciamo tardi!", phonetic: "DAI RA-ga, zbri-GA-te-vi ke fat-CHA-mo TAR-di",
    options: ["Dai raga, sbrigatevi che facciamo tardi!", "Stasera sono proprio al verde!", "Ma neanche per sogno!", "A proposito, hai sentito Marco?"],
    optionNotes: [
      "¡Exacto! Metiendo prisa al grupo.",
      "No dijo 'sono al verde'.",
      "No dijo 'neanche per sogno'.",
      "No preguntó por Marco."
    ],
    answer: 0, note: "'Sbrigatevi!' = ¡apúrense!"
  },
  {
    id: "S10_N3_5", week: "S10", subLevel: "N3", level: "N3", topic: "gramatica", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Pronombre doble 'ce l'ho' / 'ce l'hai' (tener algo específico en mano): '¿Tienes el encendedor?' → 'Sì, ___ io!'",
    speak: "Sì, ce l'ho io!", phonetic: "SÌ, che LO IO",
    glossary: { "ce l'ho": "lo tengo (aquí conmigo)" },
    options: ["ce l'ho", "ci lo ho", "ne ho", "l'ho"],
    optionNotes: [
      "¡Bien! En italiano hablado 'tenerlo' se dice siempre con 'ci' delante: 'Ce l'ho!' (lo tengo), 'Ce l'hai?' (¿lo tienes?).",
      "'Ci lo' nunca se dice.",
      "'Ne ho' es para cantidad ('tengo dos').",
      "En presente siempre se añade 'ce': 'Ce l'ho!'."
    ],
    answer: 0, note: "Ce l'hai? (¿lo tienes?) → Sì, ce l'ho! (¡sí, lo tengo!)."
  },
  {
    id: "S10_N3_6", week: "S10", subLevel: "N3", level: "N3", topic: "jerga", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "Diferencia entre 'cioè' y 'allora' al iniciar o aclarar una frase:",
    speak: "Allora, cioè, non è proprio così...", phonetic: "al-LO-ra, cho-È, non è PRO-prio ko-ZÌ",
    options: ["'Allora' = entonces/bueno · 'Cioè' = o sea / es decir", "'Allora' = ahora · 'Cioè' = adiós", "Significan lo mismo", "'Cioè' es pasado y 'Allora' es futuro"],
    optionNotes: [
      "¡Correcto! Si dominas 'Allora', 'Cioè', 'Insomma' y 'Appunto', suenas 100% fluido al pensar en voz alta.",
      "Ahora es 'adesso / ora'.",
      "Tienen funciones distintas.",
      "Son conectores del discurso."
    ],
    answer: 0, note: "Cioè = o sea · Allora = entonces."
  },
  {
    id: "S10_N3_7", week: "S10", subLevel: "N3", level: "N3", topic: "pronunciacion", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "👂 Escucha el audio y selecciona qué frase escuchaste:",
    speak: "Meno male che sono arrivato in tempo!", phonetic: "ME-no MA-le ke SO-no ar-ri-VA-to in TEM-po",
    options: ["Meno male che sono arrivato in tempo!", "È stato una passeggiata!", "Esatto, hai centrato il punto!", "Volentieri! Dimmi pure!"],
    optionNotes: [
      "¡Buen oído! 'Meno male che sono arrivato in tempo!'.",
      "No dijo 'passeggiata'.",
      "No dijo 'centrato il punto'.",
      "No dijo 'volentieri'."
    ],
    answer: 0, note: "'In tempo' = a tiempo."
  },
  {
    id: "S10_N3_8", week: "S10", subLevel: "N3", level: "N3", topic: "gramatica", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "Para decir 'Me parece que tienes razón' ('sembrare'): '___ che tu abbia ragione.'",
    speak: "Mi sa che hai ragione!", phonetic: "mi SA ke hai ra-YO-ne",
    glossary: { "mi sa che": "me late que / creo que (coloquial)" },
    options: ["Mi sa che", "Mi so che", "Ci sa che", "Ne sa che"],
    optionNotes: [
      "¡Crack! 'Mi sa che...' (literal: me sabe que) es la forma coloquial #1 para decir 'creo que / me late que'.",
      "'Mi so' no existe.",
      "No lleva 'ci'.",
      "No lleva 'ne'."
    ],
    answer: 0, note: "'Mi sa di sì' (creo que sí) · 'Mi sa di no' (creo que no)."
  },
  {
    id: "S10_N3_9", week: "S10", subLevel: "N3", level: "N3", topic: "jerga", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "Cuando alguien te dice 'Fai pure!' o 'Dimmi pure!', ¿qué matiz aporta la palabra 'pure'?",
    speak: "Entra pure, fai come a casa tua!", phonetic: "EN-tra PU-re, FAI KO-me a KA-za TU-a",
    glossary: { pure: "adelante / con confianza / también" },
    options: ["Suaviza la invitación ('adelante, con toda confianza')", "Significa 'puré de papa'", "Significa 'nunca'", "Es una orden estricta"],
    optionNotes: [
      "¡Exacto! 'Entra pure', 'Dimmi pure', 'Fai pure' = pasa con confianza / dime sin pena / hazlo tranquilo.",
      "Puré de papa es 'purè' (con acento).",
      "Nunca es 'mai'.",
      "Al contrario, vuelve la frase súper amable."
    ],
    answer: 0, note: "'Fai pure!' = adelante, hazlo con confianza."
  },
  {
    id: "S10_N3_10", week: "S10", subLevel: "N3", level: "N3", topic: "pronunciacion", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "👂 Escucha el audio y elige la opción correcta:",
    speak: "Questa pasta è la fine del mondo!", phonetic: "KUES-ta PAS-ta è la FI-ne del MON-do",
    options: ["Questa pasta è la fine del mondo!", "Mamma mia, piove a catinelle!", "Ce l'hai proprio sotto il naso!", "Stai tranquillo, non morde mica!"],
    optionNotes: [
      "¡Muy bien! 'Questa pasta è la fine del mondo!'.",
      "No habló de lluvia.",
      "No dijo 'sotto il naso'.",
      "No dijo 'non morde mica'."
    ],
    answer: 0, note: "'La fine del mondo!'."
  },

  // =====================================================================
  // S10 · N4 (10 ejercicios: Armar oraciones avanzadas y modismos)
  // =====================================================================
  {
    id: "S10_N4_1", week: "S10", subLevel: "N4", level: "N4", topic: "jerga", type: "sentence_builder", skill: "produccion", modes: ["normal", "noche"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#312e81"/><text x="18" y="46" font-size="26">🤩 🎉 📅</text><text x="12" y="18" fill="#e0e7ff" font-size="11" font-weight="bold">MORIR DE GANAS</text></svg>`,
    prompt: "Arma la frase: '¡Muero de ganas de que llegue la fiesta!'",
    speak: "Non vedo l'ora che arrivi la festa", phonetic: "non VE-do LO-ra ke ar-RI-vi la FES-ta",
    targetTokens: ["Non", "vedo", "l'ora", "che", "arrivi", "la", "festa"], extraTokens: ["voglio", "ieri"],
    options: ["Non vedo l'ora che arrivi la festa"], optionNotes: ["¡Exacto! 'Non vedo l'ora che...'."], answer: 0, note: "'Non vedo l'ora!'."
  },
  {
    id: "S10_N4_2", week: "S10", subLevel: "N4", level: "N4", topic: "jerga", type: "sentence_builder", skill: "produccion", modes: ["normal", "noche"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#0f172a"/><text x="18" y="46" font-size="26">⏰ 🏃‍♂️ 💨</text><text x="12" y="18" fill="#38bdf8" font-size="11" font-weight="bold">METER PRISA AL GRUPO</text></svg>`,
    prompt: "Arma la frase: '¡Vamos chavos, apúrense que se nos hace tarde!'",
    speak: "Dai raga sbrigatevi che facciamo tardi", phonetic: "DAI RA-ga zbri-GA-te-vi ke fat-CHA-mo TAR-di",
    targetTokens: ["Dai", "raga", "sbrigatevi", "che", "facciamo", "tardi"], extraTokens: ["sbrigati", "presto"],
    options: ["Dai raga sbrigatevi che facciamo tardi"], optionNotes: ["¡100% natural!"], answer: 0, note: "'Sbrigatevi che facciamo tardi!'."
  },
  {
    id: "S10_N4_3", week: "S10", subLevel: "N4", level: "N4", topic: "gramatica", type: "sentence_builder", skill: "produccion", modes: ["normal", "noche"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#064e3b"/><text x="18" y="46" font-size="26">🔥 🙋‍♂️ ✅</text><text x="12" y="18" fill="#a7f3d0" font-size="11" font-weight="bold">CE L'HO (TENERLO)</text></svg>`,
    prompt: "Arma la respuesta: '¿El encendedor? ¡Sí, lo tengo yo aquí!'",
    speak: "L'accendino sì ce l'ho io qui", phonetic: "lat-chen-DI-no SÌ che LO IO KUI",
    targetTokens: ["L'accendino", "sì", "ce", "l'ho", "io", "qui"], extraTokens: ["ci", "ne"],
    options: ["L'accendino sì ce l'ho io qui"], optionNotes: ["¡Impecable! 'Ce l'ho io!'."], answer: 0, note: "'Ce l'ho!' = lo tengo."
  },
  {
    id: "S10_N4_4", week: "S10", subLevel: "N4", level: "N4", topic: "gramatica", type: "sentence_builder", skill: "produccion", modes: ["normal"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#3b0764"/><text x="18" y="46" font-size="26">🤔 💡 👍</text><text x="12" y="18" fill="#f3e8ff" font-size="11" font-weight="bold">DAR UN CONSEJO</text></svg>`,
    prompt: "Arma el consejo: 'En tu lugar, yo iría de inmediato'",
    speak: "Al posto tuo io ci andrei subito", phonetic: "al POS-to TU-o IO chi an-DREI SU-bi-to",
    targetTokens: ["Al", "posto", "tuo", "io", "ci", "andrei", "subito"], extraTokens: ["vado", "ne"],
    options: ["Al posto tuo io ci andrei subito"], optionNotes: ["¡Nivel avanzado!"], answer: 0, note: "'Al posto tuo, io ci andrei...'."
  },
  {
    id: "S10_N4_5", week: "S10", subLevel: "N4", level: "N4", topic: "jerga", type: "sentence_builder", skill: "produccion", modes: ["normal"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#1e293b"/><text x="18" y="46" font-size="26">🌧️ ⏱️ 😌</text><text x="12" y="18" fill="#fbbf24" font-size="11" font-weight="bold">MENOS MAL</text></svg>`,
    prompt: "Arma la frase: 'Menos mal que llegamos a tiempo antes de la lluvia'",
    speak: "Meno male che siamo arrivati in tempo", phonetic: "ME-no MA-le ke SIA-mo ar-ri-VA-ti in TEM-po",
    targetTokens: ["Meno", "male", "che", "siamo", "arrivati", "in", "tempo"], extraTokens: ["abbiamo", "ritardo"],
    options: ["Meno male che siamo arrivati in tempo"], optionNotes: ["¡Perfecto!"], answer: 0, note: "'Meno male che...'."
  },
  {
    id: "S10_N4_6", week: "S10", subLevel: "N4", level: "N4", topic: "jerga", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "Quieres decir 'Creo que sí / Me late que sí' de forma coloquial: '___ di sì!'",
    speak: "Mi sa di sì!", phonetic: "mi SA di SÌ",
    options: ["Mi sa", "Mi so", "Ci sa", "Ne so"],
    optionNotes: [
      "¡Exacto! 'Mi sa di sì!' = creo que sí.",
      "'Mi so' no existe.",
      "'Ci sa' no se usa así.",
      "'Ne so' es 'sé de eso'."
    ],
    answer: 0, note: "'Mi sa di sì' / 'Mi sa di no'."
  },
  {
    id: "S10_N4_7", week: "S10", subLevel: "N4", level: "N4", topic: "jerga", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "No traes nada de dinero hoy: 'Stasera non posso uscire, sono ___!'",
    speak: "Stasera non posso uscire, sono al verde!", phonetic: "SO-no al VER-de",
    options: ["al verde", "al rosso", "in bianco", "al nero"],
    optionNotes: [
      "¡Bien! 'Essere al verde' = andar sin dinero.",
      "No existe esa expresión.",
      "'In bianco' se usa para pasta sin salsa o pasar la noche en vela ('notte in bianco').",
      "No existe esa expresión."
    ],
    answer: 0, note: "'Sono al verde' (sin dinero) · 'Notte in bianco' (noche sin dormir)."
  },
  {
    id: "S10_N4_8", week: "S10", subLevel: "N4", level: "N4", topic: "jerga", type: "sentence_builder", skill: "produccion", modes: ["normal"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#0f172a"/><text x="18" y="46" font-size="26">🎯 👏 💡</text><text x="12" y="18" fill="#34d399" font-size="11" font-weight="bold">DAR EN EL CLAVO</text></svg>`,
    prompt: "Arma la frase: '¡Exacto, diste en el clavo!'",
    speak: "Appunto hai centrato il punto", phonetic: "ap-PUN-to hai chen-TRA-to il PUN-to",
    targetTokens: ["Appunto", "hai", "centrato", "il", "punto"], extraTokens: ["Magari", "sei"],
    options: ["Appunto hai centrato il punto"], optionNotes: ["¡Impecable!"], answer: 0, note: "'Appunto, hai centrato il punto!'."
  },
  {
    id: "S10_N4_9", week: "S10", subLevel: "N4", level: "N4", topic: "jerga", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "Invitas a un amigo a pasar a tu casa con confianza: 'Entra ___, fai come a casa tua!'",
    speak: "Entra pure, fai come a casa tua!", phonetic: "EN-tra PU-re, FAI KO-me a KA-za TU-a",
    options: ["pure", "mica", "mai", "purtroppo"],
    optionNotes: [
      "¡Correcto! 'Entra pure!' = pasa adelante con toda confianza.",
      "'Mica' es negación coloquial.",
      "'Mai' es nunca.",
      "'Purtroppo' es desafortunadamente."
    ],
    answer: 0, note: "'Entra pure!' / 'Siediti pure!' (siéntate con confianza)."
  },
  {
    id: "S10_N4_10", week: "S10", subLevel: "N4", level: "N4", topic: "jerga", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "Te preguntan cómo estuvo el examen y dices que fue pan comido: 'È stato ___!'",
    speak: "È stato una passeggiata!", phonetic: "è STA-to u-na pas-sed-YA-ta",
    options: ["una passeggiata", "un disastro", "una figuraccia", "uno sbatti"],
    optionNotes: [
      "¡Eso! 'Una passeggiata!' = pan comido.",
      "'Un disastro' es un desastre.",
      "'Una figuraccia' es un oso.",
      "'Uno sbatti' es una flojera."
    ],
    answer: 0, note: "'È stato una passeggiata!'."
  },

  // =====================================================================
  // S10 · N5 (10 ejercicios: GRAN JEFE FINAL DEL CURSO — 500/500)
  // =====================================================================
  {
    id: "S10_N5_1", week: "S10", subLevel: "N5", level: "N5", topic: "jerga", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "👑 Gran Final 1/10: Traduce esta plática real completa: '— Allora, che si fa stasera? — Mah, io sono al verde! — Ma figurati, questo giro lo offro io, ci stai? — Magari, ci sto!'",
    speak: "Allora, che si fa stasera? Sono al verde! Ma figurati, questo giro lo offro io, ci stai? Magari, ci sto!", phonetic: "al-LO-ra, ke si FA sta-SE-ra? SO-no al VER-de! ma fi-GU-ra-ti, KUES-to YI-ro lo OF-fro IO, chi STAI? ma-GA-ri, chi STO!",
    options: ["— Entonces, ¿qué se hace hoy? — Pues ando bruja. — ¡Cómo crees, esta ronda la invito yo, le entras? — ¡Ojalá, le entro!", "— ¿Dónde está el bar? — Está cerrado. — ¡Qué mala suerte! — ¡Hasta mañana!", "— ¿Tienes cigarro? — Se me acabaron. — ¡No pasa nada! — ¡Buenas noches!", "— ¿A qué hora es el partido? — A las ocho. — ¡Suerte! — ¡Gracias!"],
    optionNotes: [
      "¡Brutal! Entendiste cinco modismos reales encadenados a velocidad nativa.",
      "No habla de ningún bar cerrado.",
      "No habla de cigarros.",
      "No habla de partidos."
    ],
    answer: 0, note: "Conversación real de calle dominada al 100%."
  },
  {
    id: "S10_N5_2", week: "S10", subLevel: "N5", level: "N5", topic: "jerga", type: "sentence_builder", skill: "produccion", modes: ["normal", "noche"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#312e81"/><text x="18" y="46" font-size="26">👑 🇮🇹 🇲🇽</text><text x="12" y="18" fill="#e0e7ff" font-size="11" font-weight="bold">GRAN FINAL · RETO DE FLUIDEZ</text></svg>`,
    prompt: "👑 Gran Final 2/10: Arma la frase: '¡Por cierto, muero de ganas de que llegue el sábado para salir juntos!'",
    speak: "A proposito non vedo l'ora che arrivi sabato per uscire insieme", phonetic: "a pro-PO-zi-to non VE-do LO-ra ke ar-RI-vi SA-ba-to per u-SHI-re in-SIE-me",
    targetTokens: ["A", "proposito", "non", "vedo", "l'ora", "che", "arrivi", "sabato", "per", "uscire", "insieme"], extraTokens: ["ieri", "esco"],
    options: ["A proposito non vedo l'ora che arrivi sabato per uscire insieme"], optionNotes: ["¡Impecable!"], answer: 0, note: "A proposito + non vedo l'ora."
  },
  {
    id: "S10_N5_3", week: "S10", subLevel: "N5", level: "N5", topic: "jerga", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "👑 Gran Final 3/10: Relaciona las 4 muletillas clave con su función real: 'Allora', 'Cioè', 'Insomma', 'Appunto':",
    speak: "Allora, cioè, insomma, appunto", phonetic: "al-LO-ra, cho-È, in-SOM-ma, ap-PUN-to",
    options: ["Entonces/bueno · O sea/es decir · En fin/total · ¡Exacto!", "Hola · Gracias · Perdón · Adiós", "Ayer · Hoy · Mañana · Nunca", "Aquí · Allí · Adentro · Afuera"],
    optionNotes: [
      "¡Crack! Dominas las 4 piezas que conectan toda conversación espontánea en Italia.",
      "Esas son fórmulas básicas.",
      "Esos son adverbios de tiempo.",
      "Esos son adverbios de lugar."
    ],
    answer: 0, note: "Las 4 llaves de la fluidez conversacional."
  },
  {
    id: "S10_N5_4", week: "S10", subLevel: "N5", level: "N5", topic: "gramatica", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "👑 Gran Final 4/10: Combina pasado con 'essere', partícula 'ne' y modismo: 'Ayer fuimos al bar, tomamos tres cervezas y estuvo espectacular':",
    speak: "Ieri siamo andati al bar, ne abbiamo bevute tre ed è stato la fine del mondo!", phonetic: "IE-ri SIA-mo an-DA-ti al bar, ne ab-BIA-mo be-VU-te TRE ed è STA-to la FI-ne del MON-do",
    options: ["Ieri siamo andati al bar, ne abbiamo bevute tre ed è stato la fine del mondo!", "Ieri abbiamo andato al bar, ci abbiamo bevuto tre ed è stato un incubo!", "Ieri andavamo al bar, le abbiamo bevuti tre e non ci siamo!", "Ieri sono uscito al bar, ne ho bevuto tre e sono al verde!"],
    optionNotes: [
      "¡Nivel C1 total! 'Siamo andati' (essere plural) + 'ne abbiamo bevute tre' (concordancia con birre) + 'la fine del mondo'.",
      "Usa 'abbiamo andato' (incorrecto) y 'ci' en vez de 'ne'.",
      "Concordancia incorrecta ('bevuti' es masculino).",
      "Falta concordar 'bevute' y cambia el sentido final."
    ],
    answer: 0, note: "Síntesis perfecta de todo el curso."
  },
  {
    id: "S10_N5_5", week: "S10", subLevel: "N5", level: "N5", topic: "jerga", type: "sentence_builder", skill: "produccion", modes: ["normal", "cancha"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#064e3b"/><text x="18" y="46" font-size="26">⚽ 🍀 🙌</text><text x="12" y="18" fill="#a7f3d0" font-size="11" font-weight="bold">GRAN FINAL · SUERTE Y RESPUESTA</text></svg>`,
    prompt: "👑 Gran Final 5/10: Arma el intercambio completo: '¡Mucha suerte para el partido! — ¡Que muera el lobo, le entramos!'",
    speak: "In bocca al lupo per la partita crepi ci sto", phonetic: "in BOK-ka al LU-po per la par-TI-ta KRE-pi chi STO",
    targetTokens: ["In", "bocca", "al", "lupo", "per", "la", "partita", "crepi", "ci", "sto"], extraTokens: ["grazie", "ne"],
    options: ["In bocca al lupo per la partita crepi ci sto"], optionNotes: ["¡100% auténtico!"], answer: 0, note: "In bocca al lupo → Crepi!"
  },
  {
    id: "S10_N5_6", week: "S10", subLevel: "N5", level: "N5", topic: "jerga", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "👑 Gran Final 6/10: Si un amigo te dice 'Mi sa che hai centrato il punto, non ci avevo pensato!', ¿qué te dice?",
    speak: "Mi sa che hai centrato il punto, non ci avevo pensato!", phonetic: "mi SA ke hai chen-TRA-to il PUN-to, non chi a-VE-vo pen-SA-to",
    options: ["Creo que diste en el clavo, ¡no lo había pensado!", "No estoy de acuerdo contigo", "Ya me voy a casa", "Se me olvidaron las llaves"],
    optionNotes: [
      "¡Exacto! 'Mi sa che' + 'centrare il punto' + 'non ci avevo pensato'.",
      "Al contrario: te da toda la razón.",
      "No dice que se va.",
      "No habla de llaves."
    ],
    answer: 0, note: "'Non ci avevo pensato!' = no lo había pensado."
  },
  {
    id: "S10_N5_7", week: "S10", subLevel: "N5", level: "N5", topic: "jerga", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "👑 Gran Final 7/10: Te invitan a hacer algo que no harías jamás ('¡Ni en sueños!'):",
    speak: "Ma neanche per sogno, lasciamo stare!", phonetic: "ma ne-AN-ke per SO-ño, la-SHIA-mo STA-re",
    options: ["Ma neanche per sogno, lasciamo stare!", "Volentieri, ci penso io!", "Meno male, una passeggiata!", "Entra pure, tutto a posto!"],
    optionNotes: [
      "¡Bien! 'Ma neanche per sogno, lasciamo stare!' = ¡ni en sueños, dejémoslo así!",
      "Eso acepta encantado.",
      "Eso celebra algo fácil.",
      "Eso invita a pasar."
    ],
    answer: 0, note: "'Neanche per sogno!'."
  },
  {
    id: "S10_N5_8", week: "S10", subLevel: "N5", level: "N5", topic: "jerga", type: "sentence_builder", skill: "produccion", modes: ["normal"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#1e293b"/><text x="18" y="46" font-size="26">👑 🗣️ 🎉</text><text x="12" y="18" fill="#38bdf8" font-size="11" font-weight="bold">GRAN FINAL · CONFIANZA TOTAL</text></svg>`,
    prompt: "👑 Gran Final 8/10: Arma la frase: 'En fin, creo que el examen fue pan comido'",
    speak: "Insomma mi sa che l'esame è stato una passeggiata", phonetic: "in-SOM-ma mi SA ke le-ZA-me è STA-to u-na pas-sed-YA-ta",
    targetTokens: ["Insomma", "mi", "sa", "che", "l'esame", "è", "stato", "una", "passeggiata"], extraTokens: ["Magari", "ha"],
    options: ["Insomma mi sa che l'esame è stato una passeggiata"], optionNotes: ["¡Impecable!"], answer: 0, note: "Insomma + mi sa che + essere stato."
  },
  {
    id: "S10_N5_9", week: "S10", subLevel: "N5", level: "N5", topic: "jerga", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "👑 Gran Final 9/10: Estás buscando tu celular y resulta que lo traes en la mano. Tu amigo se ríe y dice 'Ce l'hai proprio sotto il naso!'. Significa:",
    speak: "Ahaha, ce l'hai proprio sotto il naso!", phonetic: "che LAI PRO-prio SOT-to il NA-zo",
    options: ["¡Lo tienes justo enfrente de tus narices!", "Se te cayó al piso", "Está descargado", "Lo dejaste en el coche"],
    optionNotes: [
      "¡Exacto! 'Ce l'hai sotto il naso!' = lo tienes delante de las narices.",
      "No se cayó.",
      "No habla de batería.",
      "No habla del coche."
    ],
    answer: 0, note: "'Proprio' enfatiza 'justo / exactamente'."
  },
  {
    id: "S10_N5_10", week: "S10", subLevel: "N5", level: "N5", topic: "jerga", type: "mcq", skill: "produccion", modes: ["normal", "noche", "cancha"],
    prompt: "👑 Gran Final 10/10 — ¡Completaste los 500 ejercicios de Parla Subito! Despídete como un auténtico crack en Italia:",
    speak: "Grazie mille raga, mi sono divertito un sacco, ci vediamo presto, in bocca al lupo per tutto!", phonetic: "GRAT-tsie MIL-le RA-ga, mi SO-no di-ver-TI-to un SAK-ko, chi ve-DIA-mo PRES-to, in BOK-ka al LU-po per TUT-to",
    options: ["Grazie mille raga, mi sono divertito un sacco, ci vediamo presto, in bocca al lupo per tutto!", "Prego mille raga, sono al verde, piove a catinelle, buonanotte!", "Scusa raga, ho fatto una figuraccia, che sbatti, arrivederci!", "Boh raga, che ne so, non ne posso più, lascia stare!"],
    optionNotes: [
      "🏆 ¡CURSO COMPLETADO AL 100%! Ya tienes todo el vocabulario, gramática, oído y calle para soltarte hablando italiano sin miedo.",
      "Mezcla frases negativas.",
      "Esa despedida es de derrota.",
      "Esa despedida es de hartazgo."
    ],
    answer: 0, note: "Complimenti Max! Sei pronto per parlare italiano vero."
  }
];
