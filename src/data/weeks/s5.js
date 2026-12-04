/* =====================================================================
   js/weeks/s5.js — Semana 5: Fútbol real, posiciones, jugadas, reclamos
                      y celebración en cancha (50 ejercicios únicos)
   Distribución: 10 en N1, 10 en N2, 10 en N3, 10 en N4, 10 en N5
   ===================================================================== */

export const S5_ITEMS = [
  // =====================================================================
  // S5 · N1 (10 ejercicios: Vocabulario esencial de cancha y posiciones)
  // =====================================================================
  {
    id: "S5_N1_1", week: "S5", subLevel: "N1", level: "N1", topic: "futbol", type: "mcq", skill: "comprension", modes: ["normal", "cancha"],
    prompt: "En pleno partido gritan 'Fuorigioco!'. ¿Qué acaba de marcar el árbitro?",
    speak: "Fuorigioco!", phonetic: "fuo-ri-YO-ko",
    glossary: { fuori: "fuera", gioco: "juego" },
    options: ["Fuera de lugar", "Penal", "Tiro de esquina", "Saque de banda"],
    optionNotes: [
      "¡Exacto! 'Fuorigioco' = fuera de lugar.",
      "Penal se dice 'rigore'.",
      "Tiro de esquina es 'calcio d'angolo'.",
      "Saque de banda es 'rimessa laterale'."
    ],
    answer: 0, note: "'Fuorigioco!' = fuera de lugar."
  },
  {
    id: "S5_N1_2", week: "S5", subLevel: "N1", level: "N1", topic: "futbol", type: "mcq", skill: "produccion", modes: ["normal", "cancha"],
    prompt: "Animas a tu equipo en pleno partido a meterle intensidad y ritmo:",
    speak: "Dai raga, dai!", phonetic: "DAI RA-ga, DAI",
    glossary: { dai: "¡dale! / ¡venga!", raga: "chavos / banda" },
    options: ["Dai raga!", "Boh raga!", "Che noia!", "Meno male!"],
    optionNotes: [
      "¡Eso! 'Dai!' es la palabra multiusos #1 de la cancha: '¡dale! / ¡venga!'.",
      "'Boh' significa ni idea.",
      "'Che noia' significa qué aburrimiento.",
      "'Meno male' significa menos mal."
    ],
    answer: 0, note: "'Dai raga!' = ¡dale chavos / venga!"
  },
  {
    id: "S5_N1_3", week: "S5", subLevel: "N1", level: "N1", topic: "futbol", type: "mcq", skill: "comprension", modes: ["normal", "cancha"],
    prompt: "¿Quién es el 'portiere' en tu equipo?",
    speak: "Bravo il portiere!", phonetic: "BRA-vo il por-TIE-re",
    glossary: { portiere: "portero / arquero", porta: "portería" },
    options: ["El portero", "El delantero", "El defensa", "El árbitro"],
    optionNotes: [
      "¡Bien! 'Portiere' = portero (y 'porta' = portería).",
      "Delantero es 'attaccante'.",
      "Defensa es 'difensore'.",
      "Árbitro es 'arbitro'."
    ],
    answer: 0, note: "Portiere = portero · Porta = portería."
  },
  {
    id: "S5_N1_4", week: "S5", subLevel: "N1", level: "N1", topic: "futbol", type: "mcq", skill: "comprension", modes: ["normal", "cancha"],
    prompt: "El partido terminó 2-2. En italiano ese resultado es un:",
    speak: "È finita in pareggio!", phonetic: "è fi-NI-ta in pa-RED-yo",
    glossary: { "è finita": "terminó", pareggio: "empate" },
    options: ["Pareggio (empate)", "Rigore (penal)", "Sconfitta (derrota)", "Vittoria (victoria)"],
    optionNotes: [
      "¡Correcto! 'Pareggio' = empate (verbo 'pareggiare' = empatar).",
      "'Rigore' = penal.",
      "'Sconfitta' = derrota.",
      "'Vittoria' = victoria."
    ],
    answer: 0, note: "Vittoria (victoria) · Pareggio (empate) · Sconfitta (derrota)."
  },
  {
    id: "S5_N1_5", week: "S5", subLevel: "N1", level: "N1", topic: "futbol", type: "mcq", skill: "comprension", modes: ["normal", "cancha"],
    prompt: "Cuando el árbitro señala el punto blanco dentro del área, marcó:",
    speak: "Calcio di rigore!", phonetic: "KAL-cho di ri-GO-re",
    glossary: { rigore: "penal", area: "área" },
    options: ["Un penal (rigore)", "Un tiro libre", "Medio tiempo", "Cambio de jugador"],
    optionNotes: [
      "¡Exacto! 'Rigore' (o 'calcio di rigore') = penal.",
      "Tiro libre es 'punizione / calcio di punizione'.",
      "Medio tiempo es 'intervallo'.",
      "Cambio es 'cambio'."
    ],
    answer: 0, note: "'Rigore!' = ¡penal!"
  },
  {
    id: "S5_N1_6", week: "S5", subLevel: "N1", level: "N1", topic: "futbol", type: "mcq", skill: "produccion", modes: ["normal", "cancha"],
    prompt: "Le preguntas a un amigo italiano a qué equipo le va ('¿A qué equipo apoyas?'):",
    speak: "Per che squadra tifi?", phonetic: "per ke SKUAD-ra TI-fi",
    glossary: { squadra: "equipo", tifare: "irle / apoyar a un equipo" },
    options: ["Per che squadra tifi?", "Chi è l'arbitro?", "Dov'è il pallone?", "Quanto manca?"],
    optionNotes: [
      "¡Bien! 'Tifare per...' = irle a un equipo ('Tifo per il Milan / l'Inter / la Juve').",
      "Eso pregunta quién es el árbitro.",
      "Eso pregunta dónde está el balón.",
      "Eso pregunta cuánto falta."
    ],
    answer: 0, note: "'Tifoso' = aficionado / hincha."
  },
  {
    id: "S5_N1_7", week: "S5", subLevel: "N1", level: "N1", topic: "futbol", type: "mcq", skill: "produccion", modes: ["normal", "cancha"],
    prompt: "Estás solo frente al arco y pides que te pasen el balón ('¡Pásala!'):",
    speak: "Passala! Sono solo!", phonetic: "PAS-sa-la! SO-no SO-lo",
    glossary: { passala: "pásala", "sono solo": "estoy solo" },
    options: ["Passala!", "Tirala fuori!", "Fermati!", "Cammina!"],
    optionNotes: [
      "¡Eso! 'Passala!' (pásala) o 'Dai, passa!' (pasa).",
      "Eso dice 'tírala afuera'.",
      "Eso dice 'detente'.",
      "Eso dice 'camina'."
    ],
    answer: 0, note: "'Passala!' = pásala · 'Tira!' = ¡tira / pega!"
  },
  {
    id: "S5_N1_8", week: "S5", subLevel: "N1", level: "N1", topic: "futbol", type: "mcq", skill: "comprension", modes: ["normal", "cancha"],
    prompt: "Tu disparo pega directo en el poste y sale. En italiano pegó en:",
    speak: "Nooo, ha preso il palo!", phonetic: "ha PRE-zo il PA-lo",
    glossary: { palo: "poste", traversa: "travesaño" },
    options: ["Il palo (el poste)", "La rete (la red)", "La panchina (la banca)", "Il fischietto (el silbato)"],
    optionNotes: [
      "¡Exacto! 'Palo' = poste vertical y 'traversa' = travesaño.",
      "'Rete' es la red (cuando entra el gol).",
      "'Panchina' es la banca de suplentes.",
      "'Fischietto' es el silbato del árbitro."
    ],
    answer: 0, note: "Palo = poste · Traversa = travesaño."
  },
  {
    id: "S5_N1_9", week: "S5", subLevel: "N1", level: "N1", topic: "jerga", type: "mcq", skill: "comprension", modes: ["normal", "cancha"],
    prompt: "Tu amigo ve un túnel o una jugada de fantasía y grita: 'Che figata!'. Significa:",
    speak: "Che figata!", phonetic: "ke fi-GA-ta",
    glossary: { "che figata": "¡qué chingón / qué pasada!" },
    options: ["¡Qué chingón / qué pasada!", "¡Qué mala suerte!", "¡Qué robo!", "¡Qué cansancio!"],
    optionNotes: [
      "¡Bien! 'Che figata!' = algo genial/espectacular.",
      "Mala suerte es 'che sfiga!'.",
      "Robo es 'che furto!'.",
      "Cansancio es 'che fatica!'."
    ],
    answer: 0, note: "'Che figata!' (genial) ↔ 'Che sfiga!' (mala suerte)."
  },
  {
    id: "S5_N1_10", week: "S5", subLevel: "N1", level: "N1", topic: "futbol", type: "mcq", skill: "comprension", modes: ["normal", "cancha"],
    prompt: "A falta de 5 minutos preguntas 'Quanto manca?' y responden 'Cinque minuti più recupero!'. ¿Qué es 'recupero'?",
    speak: "Cinque minuti più recupero!", phonetic: "CHIN-kue mi-NU-ti PIÙ re-KU-pe-ro",
    glossary: { "quanto manca": "¿cuánto falta?", recupero: "tiempo agregado / compensación" },
    options: ["El tiempo agregado / de compensación", "El descanso de medio tiempo", "Los penales", "El calentamiento"],
    optionNotes: [
      "¡Correcto! 'Recupero' = tiempo agregado.",
      "Descanso es 'intervallo'.",
      "Penales es 'rigori'.",
      "Calentamiento es 'riscaldamento'."
    ],
    answer: 0, note: "'Quanto manca?' = ¿cuánto falta para que acabe?"
  },

  // =====================================================================
  // S5 · N2 (10 ejercicios: Reacciones reales, reclamos y celebración)
  // =====================================================================
  {
    id: "S5_N2_1", week: "S5", subLevel: "N2", level: "N2", topic: "futbol", type: "mcq", skill: "produccion", modes: ["normal", "cancha"],
    prompt: "Tu compañero clava un golazo al ángulo. ¿Cómo lo celebras como italiano?",
    speak: "Che gol! Sei un fenomeno!", phonetic: "ke GOL! sei un fe-NO-me-no",
    glossary: { fenomeno: "crack / fenómeno", bomber: "goleador / killer" },
    options: ["Che gol! Sei un fenomeno!", "Che sfiga! Che palo!", "Partitaccia oggi!", "Non vale niente!"],
    optionNotes: [
      "¡Eso! 'Che gol! Sei un fenomeno!' o 'Grande bomber!'.",
      "'Che sfiga' es cuando fallan por mala suerte.",
      "'Partitaccia' es un partido malísimo.",
      "'Non vale' es para reclamar."
    ],
    answer: 0, note: "En Italia a un delantero goleador le dicen 'bomber'."
  },
  {
    id: "S5_N2_2", week: "S5", subLevel: "N2", level: "N2", topic: "futbol", type: "mcq", skill: "produccion", modes: ["normal", "cancha"],
    prompt: "El balón pega en los dos postes y sale en la línea. Sueltas un seguro '¡Qué mala suerte!':",
    speak: "Nooo, che sfiga!", phonetic: "NO-o, ke SFI-ga",
    glossary: { sfiga: "mala suerte / sal" },
    options: ["Che sfiga!", "Che figata!", "Ci siamo!", "In bocca al lupo!"],
    optionNotes: [
      "¡Exacto! 'Che sfiga!' = ¡qué mala suerte / qué sal!",
      "'Che figata' es lo opuesto: ¡qué pasada!",
      "'Ci siamo' significa ya estamos listos.",
      "'In bocca al lupo' desea buena suerte antes de empezar."
    ],
    answer: 0, note: "'Che sfiga!' es apta para todo público y súper expresiva."
  },
  {
    id: "S5_N2_3", week: "S5", subLevel: "N2", level: "N2", topic: "futbol", type: "mcq", skill: "produccion", modes: ["normal", "cancha"],
    prompt: "El rival mete gol con la mano y protestas en la cancha:",
    speak: "Ma dai, è mano! Non vale!", phonetic: "ma DAI, è MA-no! non VA-le",
    glossary: { "ma dai": "¡no manches! / ¡venga ya!", "non vale": "no se vale / no cuenta" },
    options: ["Ma dai, non vale!", "Figurati, prego!", "Buon appetito!", "In bocca al lupo!"],
    optionNotes: [
      "¡Bien! 'Ma dai, non vale!' = ¡no manches, no se vale!",
      "'Figurati' significa de nada.",
      "'Buon appetito' es buen provecho.",
      "'In bocca al lupo' es buena suerte."
    ],
    answer: 0, note: "'Non vale!' = ¡no se vale!"
  },
  {
    id: "S5_N2_4", week: "S5", subLevel: "N2", level: "N2", topic: "futbol", type: "mcq", skill: "comprension", modes: ["normal", "cancha"],
    prompt: "Tu defensa te grita: 'Occhio dietro! Uomo!'. ¿De qué te está avisando?",
    speak: "Occhio dietro! Hai l'uomo!", phonetic: "OK-kio DIE-tro! hai LUO-mo",
    glossary: { occhio: "¡ojo! / ¡cuidado!", dietro: "atrás / espalda", uomo: "marca / rival encima" },
    options: ["¡Cuidado atrás, te cae un rival encima!", "Que mires al cielo", "Que pidas cambio", "Que el balón salió"],
    optionNotes: [
      "¡Correcto! 'Occhio!' = ¡aguas/cuidado! y 'Uomo!' = ¡te marcan por detrás!",
      "No habla del cielo.",
      "No pide cambio.",
      "No dice que salió el balón."
    ],
    answer: 0, note: "'Occhio!' = ¡aguas / cuidado! (en cancha, en la calle o en el bar)."
  },
  {
    id: "S5_N2_5", week: "S5", subLevel: "N2", level: "N2", topic: "futbol", type: "mcq", skill: "comprension", modes: ["normal", "cancha"],
    prompt: "Al terminar el juego dicen: 'Oggi abbiamo giocato una partitaccia e lui ha fatto un fallaccio'. ¿Qué pasó?",
    speak: "Partitaccia e fallaccio", phonetic: "par-ti-TAT-cha e fal-LAT-cho",
    glossary: { partitaccia: "partido malísimo", fallaccio: "falta durísima / entrada sucia" },
    options: ["Un partido malísimo y una falta durísima", "Un partidazo y un golazo", "Una final de copa", "Un entrenamiento ligero"],
    optionNotes: [
      "¡Exacto! El sufijo '-accia/-accio' convierte algo en malo, feo o sucio.",
      "Lo opuesto (sufijo '-one'): 'partitone' y 'golone'.",
      "No menciona final.",
      "No fue ligero."
    ],
    answer: 0, note: "Sufijo -accio/-accia = malo/pesado (partitaccia, fallaccio, figuraccia)."
  },
  {
    id: "S5_N2_6", week: "S5", subLevel: "N2", level: "N2", topic: "futbol", type: "mcq", skill: "produccion", modes: ["normal", "cancha"],
    prompt: "Tu compañero te pide disculpas porque dio mal el pase. Le dices de buena onda 'No pasa nada, tranquilo':",
    speak: "Tranquillo, fa niente!", phonetic: "tran-KUIL-lo, fa NIEN-te",
    glossary: { tranquillo: "tranquilo", "fa niente": "no pasa nada" },
    options: ["Tranquillo, fa niente!", "Che palle!", "Non rompere!", "Che furto!"],
    optionNotes: [
      "¡Bien! 'Tranquillo, fa niente!' mantiene el buen ambiente en el equipo.",
      "'Che palle' es qué fastidio.",
      "'Non rompere' es no molestes.",
      "'Che furto' es qué robo."
    ],
    answer: 0, note: "'Fa niente!' = no pasa nada."
  },
  {
    id: "S5_N2_7", week: "S5", subLevel: "N2", level: "N2", topic: "futbol", type: "mcq", skill: "comprension", modes: ["normal", "cancha"],
    prompt: "En una jugada rápida escuchas: 'Uno-due! Dai e vai!'. ¿Qué jugada te piden hacer?",
    speak: "Dai e vai! Uno-due!", phonetic: "DAI e VAI! U-no DU-e",
    glossary: { "dai e vai": "pared (toca y muévete)", "uno-due": "pared rápida" },
    options: ["Una pared (tocar y picar al espacio)", "Tirar desde media cancha", "Hacer tiempo", "Cambiar de banda"],
    optionNotes: [
      "¡Exacto! 'Dai e vai' (literal: da y ve) o 'uno-due' = hacer una pared.",
      "No es tiro lejano.",
      "No es hacer tiempo.",
      "Cambiar de banda es 'cambia gioco'."
    ],
    answer: 0, note: "'Dai e vai' = pared."
  },
  {
    id: "S5_N2_8", week: "S5", subLevel: "N2", level: "N2", topic: "futbol", type: "mcq", skill: "produccion", modes: ["normal", "cancha"],
    prompt: "Estás exhausto después de correr todo el partido y dices '¡Qué cansancio / qué friega!':",
    speak: "Mamma mia, che fatica!", phonetic: "MAM-ma MI-a, ke fa-TI-ka",
    glossary: { fatica: "cansancio / esfuerzo físico" },
    options: ["Che fatica!", "Che figata!", "Che buono!", "Che fortuna!"],
    optionNotes: [
      "¡Correcto! 'Che fatica!' = qué cansancio / qué esfuerzo.",
      "'Che figata' es qué chingón.",
      "'Che buono' es qué rico.",
      "'Che fortuna' es qué suerte."
    ],
    answer: 0, note: "'Che fatica!' = qué cansancio."
  },
  {
    id: "S5_N2_9", week: "S5", subLevel: "N2", level: "N2", topic: "futbol", type: "mcq", skill: "comprension", modes: ["normal", "cancha"],
    prompt: "El capitán grita: 'Tutti dietro! Difendiamo il risultato!'. ¿Qué ordena?",
    speak: "Tutti dietro! Difendiamo il risultato!", phonetic: "TUT-ti DIE-tro! di-fen-DIA-mo il ri-zul-TA-to",
    glossary: { dietro: "atrás", risultato: "marcador / resultado" },
    options: ["Todos atrás a defender el marcador", "Todos al ataque", "Salir de la cancha", "Cobrar el tiro de esquina"],
    optionNotes: [
      "¡Bien! 'Tutti dietro' = todos a defender.",
      "Todos al ataque sería 'tutti avanti'.",
      "No pide salir.",
      "No habla de córner."
    ],
    answer: 0, note: "Avanti = adelante/ataque · Dietro = atrás/defensa."
  },
  {
    id: "S5_N2_10", week: "S5", subLevel: "N2", level: "N2", topic: "futbol", type: "mcq", skill: "produccion", modes: ["normal", "cancha"],
    prompt: "Les toca cobrar un penal decisivo y te ofreces con seguridad ('¡Yo lo tiro!'):",
    speak: "Ci sto, lo tiro io!", phonetic: "chi STO, lo TI-ro IO",
    glossary: { "lo tiro io": "lo tiro yo" },
    options: ["Lo tiro io!", "Lo tiri tu!", "Non voglio tirare!", "Che ne so?"],
    optionNotes: [
      "¡Eso! En italiano poner el 'io' al final ('Lo tiro io!') enfatiza 'YO me encargo'.",
      "Eso dice 'tíralo tú'.",
      "Eso dice 'no quiero tirar'.",
      "Eso dice '¿qué sé yo?'."
    ],
    answer: 0, note: "Verbo + 'io' al final = énfasis ('Pago io', 'Lo tiro io', 'Guido io')."
  },

  // =====================================================================
  // S5 · N3 (10 ejercicios: Oído de cancha, pronunciación GLI/GN/SC y mecánica)
  // =====================================================================
  {
    id: "S5_N3_1", week: "S5", subLevel: "N3", level: "N3", topic: "pronunciacion", type: "mcq", skill: "comprension", modes: ["normal", "cancha"],
    prompt: "👂 Escucha el audio y elige exactamente qué frase dijeron en la cancha:",
    speak: "Occhio dietro! Hai l'uomo!", phonetic: "OK-kio DIE-tro! hai LUO-mo",
    options: ["Occhio dietro! Hai l'uomo!", "Calcio di rigore!", "È finita in pareggio!", "Per che squadra tifi?"],
    optionNotes: [
      "¡Buen oído! Dijeron 'Occhio dietro! Hai l'uomo!'.",
      "No marcó penal.",
      "No terminó en empate.",
      "No preguntó a qué equipo le vas."
    ],
    answer: 0, note: "'Occhio' se pronuncia 'ok-kio' (la H endurece la C)."
  },
  {
    id: "S5_N3_2", week: "S5", subLevel: "N3", level: "N3", topic: "pronunciacion", type: "mcq", skill: "produccion", modes: ["normal", "cancha"],
    prompt: "¿Por qué importa alargar la doble 'l' en 'palla' (balón) frente a 'pala' (pala)?",
    speak: "Passa la palla!", phonetic: "PAS-sa la PAL-la",
    glossary: { palla: "balón / pelota" },
    options: ["Porque cambia el significado de la palabra ('balón' vs 'pala')", "No importa, suenan idéntico", "La doble L suena como Y española", "La segunda L es muda"],
    optionNotes: [
      "¡Exacto! En italiano las consonantes dobles se pronuncian con una pausa breve y cambian el sentido.",
      "Sí cambian de sonido y significado.",
      "En italiano 'll' nunca suena como Y; suena como una L larga.",
      "Ninguna L es muda."
    ],
    answer: 0, note: "Palla = balón · Pala = pala."
  },
  {
    id: "S5_N3_3", week: "S5", subLevel: "N3", level: "N3", topic: "verbos", type: "mcq", skill: "produccion", modes: ["normal", "cancha"],
    prompt: "Conjuga 'tirare' (tirar) en imperativo a tu compañero: '¡Tira al arco!' → '___ in porta!'",
    speak: "Tira in porta!", phonetic: "TI-ra in POR-ta",
    glossary: { tira: "¡tira! (tú)", porta: "portería" },
    options: ["Tira", "Tiro", "Tiriamo", "Tirate"],
    optionNotes: [
      "¡Bien! Para dar una orden rápida a 'tú' en verbos -ARE se termina en '-a': 'Tira!', 'Passa!', 'Corri!'.",
      "'Tiro' es 'yo tiro'.",
      "'Tiriamo' es 'tiremos' (nosotros).",
      "'Tirate' es 'tiren' (ustedes)."
    ],
    answer: 0, note: "Imperativo rápido en cancha: Passa! Tira! Guarda! Ascolta!"
  },
  {
    id: "S5_N3_4", week: "S5", subLevel: "N3", level: "N3", topic: "pronunciacion", type: "mcq", skill: "comprension", modes: ["normal", "cancha"],
    prompt: "👂 Escucha el audio y selecciona la frase exacta:",
    speak: "Che gol! Sei un fenomeno!", phonetic: "ke GOL! sei un fe-NO-me-no",
    options: ["Che gol! Sei un fenomeno!", "Nooo, che sfiga!", "Tranquillo, fa niente!", "Mamma mia, che fatica!"],
    optionNotes: [
      "¡Excelente! Celebrando el golazo.",
      "No dijo 'che sfiga'.",
      "No dijo 'fa niente'.",
      "No dijo 'che fatica'."
    ],
    answer: 0, note: "C + H + E = KE ('che')."
  },
  {
    id: "S5_N3_5", week: "S5", subLevel: "N3", level: "N3", topic: "gramatica", type: "mcq", skill: "produccion", modes: ["normal", "cancha"],
    prompt: "Fusión de preposición: 'El balón entró en la red' (in + la = nella): 'La palla è entrata ___ rete!'",
    speak: "La palla è entrata nella rete!", phonetic: "è en-TRA-ta NEL-la RE-te",
    options: ["nella", "in la", "sulla", "della"],
    optionNotes: [
      "¡Correcto! 'In + la' siempre se fusiona en 'nella'.",
      "Nunca se escribe separado 'in la'.",
      "'Sulla' es sobre la.",
      "'Della' es de la."
    ],
    answer: 0, note: "In + la = nella."
  },
  {
    id: "S5_N3_6", week: "S5", subLevel: "N3", level: "N3", topic: "verbos", type: "mcq", skill: "produccion", modes: ["normal", "cancha"],
    prompt: "Verbo 'vincere' (ganar): '¡Hoy ganamos nosotros!' → 'Oggi ___ noi!'",
    speak: "Oggi vinciamo noi!", phonetic: "OD-yi vin-CHA-mo NOI",
    glossary: { vincere: "ganar", perdere: "perder" },
    options: ["vinciamo", "vinchiamo", "vinco", "vincono"],
    optionNotes: [
      "¡Eso! 'Noi vinciamo' (suena 'vin-cha-mo').",
      "'Vinchiamo' no existe.",
      "'Vinco' es 'yo gano'.",
      "'Vincono' es 'ellos ganan'."
    ],
    answer: 0, note: "Vincere (ganar) ↔ Perdere (perder)."
  },
  {
    id: "S5_N3_7", week: "S5", subLevel: "N3", level: "N3", topic: "pronunciacion", type: "mcq", skill: "comprension", modes: ["normal", "cancha"],
    prompt: "👂 Escucha el audio y marca la opción correcta:",
    speak: "Cinque minuti più recupero!", phonetic: "CHIN-kue mi-NU-ti PIÙ re-KU-pe-ro",
    options: ["Cinque minuti più recupero!", "Ma dai, è mano! Non vale!", "Tutti dietro! Difendiamo!", "Dai e vai! Uno-due!"],
    optionNotes: [
      "¡Buen oído! Tiempo agregado anunciado.",
      "No reclamó mano.",
      "No mandó todos atrás.",
      "No pidió pared."
    ],
    answer: 0, note: "'Recupero' = tiempo de compensación."
  },
  {
    id: "S5_N3_8", week: "S5", subLevel: "N3", level: "N3", topic: "pronunciacion", type: "mcq", skill: "comprension", modes: ["normal", "cancha"],
    prompt: "¿Cómo suena la 'sc' en 'scivolata' (barrida) y 'uscire' (salir)?",
    speak: "Che scivolata pulita!", phonetic: "ke shi-vo-LA-ta pu-LI-ta",
    glossary: { scivolata: "barrida / entrada al ras" },
    options: ["Como 'SH' inglesa (shivolata / ushire)", "Como 'SK' fuerte (skivolata)", "Como 'S' normal", "Como 'CH'"],
    optionNotes: [
      "¡Exacto! SC + E/I siempre suena como 'SH' ('pesce' = peshe, 'scivolata' = shivolata).",
      "Para sonar 'SK' necesita H ('schermo' = skermo).",
      "No suena S simple.",
      "No suena CH."
    ],
    answer: 0, note: "SC + E/I = SH · SC + H + E/I = SK."
  },
  {
    id: "S5_N3_9", week: "S5", subLevel: "N3", level: "N3", topic: "gramatica", type: "mcq", skill: "produccion", modes: ["normal", "cancha"],
    prompt: "Pronombre pegado al imperativo: 'Pasa el balón' = 'Passa la palla', pero '¡Pásamela!' se pega en una palabra:",
    speak: "Passamela! Sono libero!", phonetic: "PAS-sa-me-la! SO-no LI-be-ro",
    glossary: { passamela: "pásamela" },
    options: ["Passamela!", "Me la passa!", "Passa me la!", "La passa me!"],
    optionNotes: [
      "¡Crack! En italiano los pronombres se pegan al final del imperativo: 'Passa + me + la = Passamela!'.",
      "En orden afirmativo van pegados al final.",
      "No se escriben separados.",
      "Orden incorrecto."
    ],
    answer: 0, note: "Passami (pásame) · Passala (pásala) · Passamela (pásamela)."
  },
  {
    id: "S5_N3_10", week: "S5", subLevel: "N3", level: "N3", topic: "pronunciacion", type: "mcq", skill: "comprension", modes: ["normal", "cancha"],
    prompt: "👂 Escucha el audio y elige qué frase dijeron:",
    speak: "Per che squadra tifi?", phonetic: "per ke SKUAD-ra TI-fi",
    options: ["Per che squadra tifi?", "Passala! Sono solo!", "Nooo, ha preso il palo!", "Ci sto, lo tiro io!"],
    optionNotes: [
      "¡Muy bien! Preguntó a qué equipo le vas.",
      "No dijo 'passala'.",
      "No dijo 'ha preso il palo'.",
      "No dijo 'lo tiro io'."
    ],
    answer: 0, note: "'Squadra' = equipo."
  },

  // =====================================================================
  // S5 · N4 (10 ejercicios: Armar frases de cancha y conjugar en acción)
  // =====================================================================
  {
    id: "S5_N4_1", week: "S5", subLevel: "N4", level: "N4", topic: "futbol", type: "sentence_builder", skill: "produccion", modes: ["normal", "cancha"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#065f46"/><circle cx="90" cy="48" r="8" fill="#fbbf24"><animate attributeName="cx" values="90;195" dur="1.4s" repeatCount="indefinite"/></circle><text x="12" y="18" fill="#fef08a" font-size="11" font-weight="bold">🥅 CELEBRAR EL GOLAZO</text></svg>`,
    prompt: "Arma la celebración: '¡Qué golazo, eres un fenómeno!'",
    speak: "Che gol sei un fenomeno", phonetic: "ke GOL sei un fe-NO-me-no",
    targetTokens: ["Che", "gol", "sei", "un", "fenomeno"], extraTokens: ["è", "siamo"],
    options: ["Che gol sei un fenomeno"], optionNotes: ["¡Exacto! Tú eres = 'tu sei'."], answer: 0, note: "'Che gol! Sei un fenomeno!'."
  },
  {
    id: "S5_N4_2", week: "S5", subLevel: "N4", level: "N4", topic: "futbol", type: "sentence_builder", skill: "produccion", modes: ["normal", "cancha"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#1e293b"/><text x="18" y="46" font-size="26">⚽ 🏃‍♂️ 📣</text><text x="12" y="18" fill="#38bdf8" font-size="11" font-weight="bold">PEDIR EL BALÓN SOLO</text></svg>`,
    prompt: "Arma el grito en cancha: '¡Pásamela chavo, estoy solo aquí!'",
    speak: "Passamela raga sono solo qui", phonetic: "PAS-sa-me-la RA-ga SO-no SO-lo KUI",
    targetTokens: ["Passamela", "raga", "sono", "solo", "qui"], extraTokens: ["sei", "dietro"],
    options: ["Passamela raga sono solo qui"], optionNotes: ["¡Perfecto!"], answer: 0, note: "'Passamela! Sono solo!'."
  },
  {
    id: "S5_N4_3", week: "S5", subLevel: "N4", level: "N4", topic: "futbol", type: "sentence_builder", skill: "produccion", modes: ["normal", "cancha"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#7f1d1d"/><text x="18" y="46" font-size="26">✋ 🚫 🟨</text><text x="12" y="18" fill="#fecaca" font-size="11" font-weight="bold">PROTESTAR UNA MANO</text></svg>`,
    prompt: "Arma el reclamo: '¡No manches árbitro, fue mano, no se vale!'",
    speak: "Ma dai arbitro è mano non vale", phonetic: "ma DAI AR-bit-ro è MA-no non VA-le",
    targetTokens: ["Ma", "dai", "arbitro", "è", "mano", "non", "vale"], extraTokens: ["portiere", "e"],
    options: ["Ma dai arbitro è mano non vale"], optionNotes: ["¡100% italiano de cancha!"], answer: 0, note: "'È mano! Non vale!'."
  },
  {
    id: "S5_N4_4", week: "S5", subLevel: "N4", level: "N4", topic: "futbol", type: "sentence_builder", skill: "produccion", modes: ["normal", "cancha"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#0f172a"/><text x="18" y="46" font-size="26">🏆 💪 ⚽</text><text x="12" y="18" fill="#34d399" font-size="11" font-weight="bold">NOI + VINCERE</text></svg>`,
    prompt: "Arma y conjuga 'vincere': '¡Vamos chavos, hoy ganamos nosotros!'",
    speak: "Dai raga oggi vinciamo noi", phonetic: "DAI RA-ga OD-yi vin-CHA-mo NOI",
    targetTokens: ["Dai", "raga", "oggi", "vinciamo", "noi"], extraTokens: ["vinco", "ieri"],
    options: ["Dai raga oggi vinciamo noi"], optionNotes: ["¡Eso!"], answer: 0, note: "'Oggi vinciamo noi!'."
  },
  {
    id: "S5_N4_5", week: "S5", subLevel: "N4", level: "N4", topic: "futbol", type: "sentence_builder", skill: "produccion", modes: ["normal", "cancha"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#312e81"/><text x="18" y="46" font-size="26">🎯 ⚽ 🧤</text><text x="12" y="18" fill="#e0e7ff" font-size="11" font-weight="bold">PEDIR EL PENAL</text></svg>`,
    prompt: "Arma la frase: '¡Va, le entro, el penal lo tiro yo!'",
    speak: "Ci sto il rigore lo tiro io", phonetic: "chi STO il ri-GO-re lo TI-ro IO",
    targetTokens: ["Ci", "sto", "il", "rigore", "lo", "tiro", "io"], extraTokens: ["fuorigioco", "tu"],
    options: ["Ci sto il rigore lo tiro io"], optionNotes: ["¡Crack absoluto!"], answer: 0, note: "'Il rigore lo tiro io!'."
  },
  {
    id: "S5_N4_6", week: "S5", subLevel: "N4", level: "N4", topic: "futbol", type: "mcq", skill: "produccion", modes: ["normal", "cancha"],
    prompt: "Avisas a tu compañero que tiene un rival a su espalda: '___ dietro! Hai l'uomo!'",
    speak: "Occhio dietro! Hai l'uomo!", phonetic: "OK-kio DIE-tro! hai LUO-mo",
    options: ["Occhio", "Mano", "Palo", "Cambio"],
    optionNotes: [
      "¡Exacto! 'Occhio!' = ¡cuidado / aguas!",
      "'Mano' es mano.",
      "'Palo' es poste.",
      "'Cambio' es cambio."
    ],
    answer: 0, note: "'Occhio!' = ¡aguas!"
  },
  {
    id: "S5_N4_7", week: "S5", subLevel: "N4", level: "N4", topic: "futbol", type: "mcq", skill: "produccion", modes: ["normal", "cancha"],
    prompt: "Quitas presión después de un error de tu compañero: 'Tranquillo, ___!'",
    speak: "Tranquillo, fa niente!", phonetic: "tran-KUIL-lo, fa NIEN-te",
    options: ["fa niente", "che sfiga", "non vale", "che fatica"],
    optionNotes: [
      "¡Bien! 'Fa niente!' = no pasa nada.",
      "'Che sfiga' es qué mala suerte.",
      "'Non vale' es no se vale.",
      "'Che fatica' es qué cansancio."
    ],
    answer: 0, note: "'Tranquillo, fa niente!'."
  },
  {
    id: "S5_N4_8", week: "S5", subLevel: "N4", level: "N4", topic: "futbol", type: "sentence_builder", skill: "produccion", modes: ["normal", "cancha"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#1e293b"/><text x="18" y="46" font-size="26">🤝 2️⃣➖2️⃣</text><text x="12" y="18" fill="#fbbf24" font-size="11" font-weight="bold">RESULTADO FINAL</text></svg>`,
    prompt: "Arma la frase: 'Al final el partido terminó en empate'",
    speak: "Alla fine la partita è finita in pareggio", phonetic: "al-la FI-ne la par-TI-ta è fi-NI-ta in pa-RED-yo",
    targetTokens: ["Alla", "fine", "la", "partita", "è", "finita", "in", "pareggio"], extraTokens: ["rigore", "ha"],
    options: ["Alla fine la partita è finita in pareggio"], optionNotes: ["¡Impecable! 'È finita' usa 'essere' porque 'partita' es femenino."], answer: 0, note: "'Alla fine' = al final."
  },
  {
    id: "S5_N4_9", week: "S5", subLevel: "N4", level: "N4", topic: "futbol", type: "mcq", skill: "produccion", modes: ["normal", "cancha"],
    prompt: "Le preguntas a tu amigo italiano: '¿A qué equipo le vas?' → 'Per che ___ tifi?'",
    speak: "Per che squadra tifi?", phonetic: "per ke SKUAD-ra TI-fi",
    options: ["squadra", "partita", "porta", "palla"],
    optionNotes: [
      "¡Correcto! 'Squadra' = equipo.",
      "'Partita' es partido.",
      "'Porta' es portería.",
      "'Palla' es balón."
    ],
    answer: 0, note: "'Squadra' = equipo."
  },
  {
    id: "S5_N4_10", week: "S5", subLevel: "N4", level: "N4", topic: "futbol", type: "mcq", skill: "produccion", modes: ["normal", "cancha"],
    prompt: "Fallaron un gol cantado en el poste y sueltas: 'Nooo, ___!'",
    speak: "Nooo, che sfiga!", phonetic: "NO-o, ke SFI-ga",
    options: ["che sfiga", "che figata", "che bello", "che buono"],
    optionNotes: [
      "¡Exacto! 'Che sfiga!' = ¡qué mala suerte!",
      "'Che figata' es ¡qué chingón!.",
      "'Che bello' es ¡qué bonito!.",
      "'Che buono' es ¡qué rico!."
    ],
    answer: 0, note: "'Che sfiga!'."
  },

  // =====================================================================
  // S5 · N5 (10 ejercicios: Jefe de Semana 5 — Reto total de cancha)
  // =====================================================================
  {
    id: "S5_N5_1", week: "S5", subLevel: "N5", level: "N5", topic: "futbol", type: "mcq", skill: "comprension", modes: ["normal", "cancha"],
    prompt: "👑 Reto S5: Traduce esta secuencia de partido: 'Passamela! Occhio dietro! Tira! Nooo, ha preso il palo, che sfiga!'",
    speak: "Passamela! Occhio dietro! Tira! Nooo, ha preso il palo, che sfiga!", phonetic: "PAS-sa-me-la! OK-kio DIE-tro! TI-ra! ha PRE-zo il PA-lo, ke SFI-ga!",
    options: ["¡Pásamela! ¡Cuidado atrás! ¡Tira! ¡Nooo, pegó en el poste, qué mala suerte!", "¡Quédate atrás! ¡Pide cambio! ¡Golazo al ángulo, qué chingón!", "¡Fuera de lugar! ¡Penal! ¡El portero la atajó, qué robo!", "¡Vamos al ataque! ¡Tiempo agregado! ¡Ganamos 3-0!"],
    optionNotes: [
      "¡Perfecto! Entendiste cada grito de la jugada de principio a fin.",
      "No habla de cambio ni de golazo.",
      "No habla de penal ni de portero.",
      "No habla de tiempo agregado ni victoria."
    ],
    answer: 0, note: "Dominas la velocidad real de una jugada en Italia."
  },
  {
    id: "S5_N5_2", week: "S5", subLevel: "N5", level: "N5", topic: "futbol", type: "sentence_builder", skill: "produccion", modes: ["normal", "cancha"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#312e81"/><text x="18" y="46" font-size="26">👑 ⚽ 🔥</text><text x="12" y="18" fill="#e0e7ff" font-size="11" font-weight="bold">JEFE S5 · CHARLA TÉCNICA</text></svg>`,
    prompt: "👑 Arma la frase: 'Todos atrás chavos, defendemos el resultado que falta poco'",
    speak: "Tutti dietro raga difendiamo il risultato che manca poco", phonetic: "TUT-ti DIE-tro RA-ga di-fen-DIA-mo il ri-zul-TA-to ke MAN-ka PO-ko",
    targetTokens: ["Tutti", "dietro", "raga", "difendiamo", "il", "risultato", "che", "manca", "poco"], extraTokens: ["avanti", "molto"],
    options: ["Tutti dietro raga difendiamo il risultato che manca poco"], optionNotes: ["¡Capitán nato!"], answer: 0, note: "'Manca poco' = falta poco."
  },
  {
    id: "S5_N5_3", week: "S5", subLevel: "N5", level: "N5", topic: "futbol", type: "mcq", skill: "comprension", modes: ["normal", "cancha"],
    prompt: "👑 Reto S5: Relaciona cada palabra con su significado real: 'portiere', 'rigore', 'palo', 'recupero':",
    speak: "Portiere, rigore, palo, recupero", phonetic: "por-TIE-re, ri-GO-re, PA-lo, re-KU-pe-ro",
    options: ["Portero · Penal · Poste · Tiempo agregado", "Delantero · Córner · Red · Medio tiempo", "Árbitro · Falta · Banca · Calentamiento", "Defensa · Fuera de lugar · Silbato · Empate"],
    optionNotes: [
      "¡Crack! Las 4 palabras clave del fútbol italiano.",
      "No son esas posiciones ni jugadas.",
      "No corresponde a árbitro ni banca.",
      "No corresponde a fuera de lugar ni empate."
    ],
    answer: 0, note: "Vocabulario esencial de cancha."
  },
  {
    id: "S5_N5_4", week: "S5", subLevel: "N5", level: "N5", topic: "futbol", type: "mcq", skill: "comprension", modes: ["normal", "cancha"],
    prompt: "👑 Reto S5: ¿Qué significa el sufijo '-accio / -accia' en 'partitaccia' y 'fallaccio'?",
    speak: "Che partitaccia, hanno fatto un fallaccio!", phonetic: "ke par-ti-TAT-cha, AN-no FAT-to un fal-LAT-cho",
    options: ["Algo malo, feo, sucio o desagradable", "Algo pequeño y tierno", "Algo gigante y espectacular", "Algo muy rápido"],
    optionNotes: [
      "¡Exacto! '-accio/-accia' es el sufijo peyorativo del italiano.",
      "Pequeño sería '-ino/-etta'.",
      "Grande sería '-one/-ona'.",
      "No indica velocidad."
    ],
    answer: 0, note: "Partitaccia (mal partido), fallaccio (falta sucia), figuraccia (oso)."
  },
  {
    id: "S5_N5_5", week: "S5", subLevel: "N5", level: "N5", topic: "futbol", type: "sentence_builder", skill: "produccion", modes: ["normal", "cancha"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#064e3b"/><text x="18" y="46" font-size="26">🙌 ⚽ 👏</text><text x="12" y="18" fill="#a7f3d0" font-size="11" font-weight="bold">JEFE S5 · ANIMAR AL COMPAÑERO</text></svg>`,
    prompt: "👑 Arma la frase: 'Tranquilo no pasa nada, ¡vamos que hoy ganamos!'",
    speak: "Tranquillo fa niente dai che oggi vinciamo", phonetic: "tran-KUIL-lo fa NIEN-te DAI ke OD-yi vin-CHA-mo",
    targetTokens: ["Tranquillo", "fa", "niente", "dai", "che", "oggi", "vinciamo"], extraTokens: ["sfiga", "perdiamo"],
    options: ["Tranquillo fa niente dai che oggi vinciamo"], optionNotes: ["¡Brutal! 'Dai che...' = ¡venga que...!."], answer: 0, note: "'Dai che...' = ¡venga que...!"
  },
  {
    id: "S5_N5_6", week: "S5", subLevel: "N5", level: "N5", topic: "pronunciacion", type: "mcq", skill: "comprension", modes: ["normal", "cancha"],
    prompt: "👑 Reto S5: ¿Cómo se pronuncia 'scivolata' (barrida) y 'fuorigioco' (fuera de lugar)?",
    speak: "Scivolata e fuorigioco", phonetic: "shi-vo-LA-ta e fuo-ri-YO-ko",
    options: ["'shivolata' (sc+i = sh) y 'fuoriyoko' (gi+o = yo)", "'skivolata' y 'fuorigioko'", "'chivolata' y 'fuorihoko'", "'sivolata' y 'fuorizoko'"],
    optionNotes: [
      "¡Bien! Dominas las reglas de pronunciación SC+I y GI+O.",
      "SC+I no suena 'ski'.",
      "SC+I no suena 'chi'.",
      "No suena S simple."
    ],
    answer: 0, note: "SC+I = SH · GI+O = YO."
  },
  {
    id: "S5_N5_7", week: "S5", subLevel: "N5", level: "N5", topic: "futbol", type: "mcq", skill: "produccion", modes: ["normal", "cancha"],
    prompt: "👑 Reto S5: Estás solo en el área, pides el balón pegando el pronombre y avisas que tiras tú:",
    speak: "Passamela! Sono solo, tiro io!", phonetic: "PAS-sa-me-la! SO-no SO-lo, TI-ro IO",
    options: ["Passamela! Sono solo, tiro io!", "Passa me la! Sei solo, tiri tu!", "Prendila! Siamo soli, tirano loro!", "Lasciala! Sono stanco, non tiro!"],
    optionNotes: [
      "¡Nivel nativo total! Pronombre pegado ('Passamela') + sujeto enfático al final ('tiro io').",
      "Pronombre separado y persona equivocada.",
      "Cambia a 'tú' y 'ellos'.",
      "Eso dice 'déjala, estoy cansado'."
    ],
    answer: 0, note: "'Passamela! Tiro io!'."
  },
  {
    id: "S5_N5_8", week: "S5", subLevel: "N5", level: "N5", topic: "futbol", type: "sentence_builder", skill: "produccion", modes: ["normal", "cancha"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#1e293b"/><text x="18" y="46" font-size="26">🧤 👏 🌟</text><text x="12" y="18" fill="#38bdf8" font-size="11" font-weight="bold">JEFE S5 · ATAJADÓN</text></svg>`,
    prompt: "👑 Arma la felicitación al portero: '¡Qué atajada, eres un fenómeno!'",
    speak: "Che parata sei un fenomeno", phonetic: "ke pa-RA-ta sei un fe-NO-me-no",
    glossary: { parata: "atajada" },
    targetTokens: ["Che", "parata", "sei", "un", "fenomeno"], extraTokens: ["sfiga", "è"],
    options: ["Che parata sei un fenomeno"], optionNotes: ["¡Impecable! 'Parata' = atajada."], answer: 0, note: "'Che parata!' = ¡qué atajadón!"
  },
  {
    id: "S5_N5_9", week: "S5", subLevel: "N5", level: "N5", topic: "futbol", type: "mcq", skill: "comprension", modes: ["normal", "cancha"],
    prompt: "👑 Reto S5: Si después del partido dicen 'Dai raga, adesso tutti al bar, il primo giro lo offro io!', ¿qué toca?",
    speak: "Adesso tutti al bar, il primo giro lo offro io!", phonetic: "a-DES-so TUT-ti al bar, il PRI-mo YI-ro lo OF-fro IO",
    options: ["Ir todos al bar y el que habla invita la primera ronda", "Irse a dormir sin hablar", "Pagar cada quien su entrada", "Jugar otro partido mañana"],
    optionNotes: [
      "¡Exacto! El tercer tiempo obligatorio después de la cancha.",
      "No se van a dormir.",
      "Él invita la primera ronda ('il primo giro lo offro io').",
      "No habla de mañana."
    ],
    answer: 0, note: "Cancha + bar = la combinación social perfecta."
  },
  {
    id: "S5_N5_10", week: "S5", subLevel: "N5", level: "N5", topic: "futbol", type: "mcq", skill: "produccion", modes: ["normal", "cancha"],
    prompt: "👑 Cierre S5: Resumen de un partidazo: '¡Qué partido chavos, ganamos 3-2 en el tiempo agregado, qué pasada!'",
    speak: "Che partitone raga, abbiamo vinto tre a due nel recupero, che figata!", phonetic: "ke par-ti-TO-ne RA-ga, ab-BIA-mo VIN-to TRE a DU-e nel re-KU-pe-ro, ke fi-GA-ta",
    options: ["Che partitone raga, abbiamo vinto tre a due nel recupero, che figata!", "Che partitaccia raga, abbiamo perso tre a due, che sfiga!", "Che noia raga, è finita in pareggio, buonanotte!", "Che fatica raga, fuorigioco e rigore, permesso!"],
    optionNotes: [
      "¡Semana 5 dominada al 100%! Ya hablas fútbol real en Italia.",
      "Eso dice 'qué mal partido, perdimos, qué mala suerte'.",
      "Eso dice 'qué aburrimiento, terminó en empate'.",
      "Mezcla palabras sueltas."
    ],
    answer: 0, note: "¡Listo para la Semana 6 (Universidad, chisme y memes)!"
  }
];
