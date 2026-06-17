import type { Locale } from "../types";

// Italian translation of the Bulgarian source.
export const it: Locale = {
  code: "it",
  ui: {
    langName: "Italiano",
    title: "Psicosomatica del corpo",
    subtitle: "Una mappa simbolica del corpo umano",
    intro:
      "Clicca su una parte del corpo per vedere la sua interpretazione psicosomatica. Passa dalla vista frontale a quella posteriore o cerca per nome.",
    disclaimer:
      "Questa è un'interpretazione psicosomatica / simbolica, non una diagnosi medica.",
    viewFront: "Davanti",
    viewBack: "Dietro",
    viewSide: "Profilo",
    viewFace: "Viso",
    viewProfile: "Viso (profilo)",
    selectPrompt: "Scegli una parte del corpo dallo schema o cerca per nome.",
    searchPlaceholder: "Cerca una parte del corpo…",
    noResults: "Nessuna corrispondenza",
    skinButton: "Pelle / tutto il corpo",
    close: "Chiudi",
    partsInRegion: "parti",
    language: "Lingua",
  },
  regions: {
    head: "Testa e viso",
    neck: "Collo",
    shoulders: "Spalle",
    chest: "Torace",
    arms: "Braccia",
    elbows: "Gomiti",
    forearms: "Avambracci",
    wrists: "Polsi",
    hands: "Mani",
    fingers: "Dita delle mani",
    abdomen: "Addome",
    pelvis: "Bacino e inguine",
    thighs: "Cosce e gambe",
    knees: "Ginocchia",
    lowerlegs: "Gambe (parte inferiore)",
    ankles: "Caviglie",
    feet: "Piedi",
    back: "Schiena",
    shoulderBlades: "Scapole",
    spine: "Colonna vertebrale",
    sacrum: "Sacro e coccige",
    buttocks: "Glutei",
    skin: "Pelle e peluria",
  },
  groups: {
    skull: "Cranio",
    face: "Viso",
    eyes: "Occhi",
    nose: "Naso",
    mouth: "Bocca",
    ears: "Orecchie",
    cheeksJaw: "Guance e mascella",
    hair: "Capelli",
    expression: "Espressione",
  },
  parts: {
    skullCrown: {
      name: "Cranio — sommità",
      meaning: "Il confine tra l'umano e il divino.",
    },
    skullParietal: {
      name: "Cranio — zona parietale",
      meaning:
        "Il dolore; sotto forte stress ci si afferra la testa.",
    },
    skullOcciput: {
      name: "Cranio — occipite",
      meaning: "Dubbio; gli scettici si grattano la nuca.",
    },
    skullFrontal: {
      name: "Cranio — zona frontale",
      meaning: "Come la fronte — un senso del presente.",
    },
    forehead: {
      name: "La fronte",
      meaning:
        "Un senso del presente; toccata con la mano destra — il tempo che si esaurisce; con la mano sinistra — i pensieri.",
    },
    head: {
      name: "La testa",
      meaning:
        "Scontento; la verità non è ciò che vedi, ma ciò che senti.",
    },
    face: {
      name: "Il viso",
      meaning: "L'immagine di sé e la leggenda della nostra eredità.",
    },
    eyes: {
      name: "Gli occhi",
      meaning: "Simulazione; uno sguardo introverso o estroverso.",
    },
    pupils: { name: "Le pupille", meaning: "Sincerità e autenticità." },
    eyelids: {
      name: "Le palpebre",
      meaning:
        "Felicità; destra — l'immagine della felicità del padre; sinistra — quella della madre.",
    },
    eyelashes: { name: "Le ciglia", meaning: "Empatia, compassione." },
    eyebrows: {
      name: "Le sopracciglia",
      meaning:
        "Ispirazione e creatività; spalanchiamo gli occhi per vedere meglio.",
    },
    gaze: { name: "Lo sguardo", meaning: "Carisma." },
    nose: {
      name: "Il naso",
      meaning:
        "Intuito, narcisismo; un naso piccolo — lo si stringe con pollice e indice; uno grande — lo si appiattisce.",
    },
    nostrils: {
      name: "Le narici",
      meaning:
        "La sinistra — acume, arguzia, spiritualità; la destra — crescita attraverso l'apprendimento.",
    },
    mouth: { name: "La bocca", meaning: "Invidia." },
    teeth: {
      name: "I denti",
      meaning:
        "Cariati — frustrazione ereditata dagli antenati; l'incapacità di opporsi.",
    },
    tongue: {
      name: "La lingua",
      meaning: "Istinto di autoconservazione; la scelta delle parole.",
    },
    ears: { name: "Le orecchie", meaning: "Egoismo e presunzione." },
    earlobe: {
      name: "Il lobo dell'orecchio",
      meaning: "Lobo destro — erotismo; lobo sinistro — fantasie sessuali.",
    },
    sideburns: { name: "Le basette", meaning: "Narcisismo sociale." },
    cheeks: {
      name: "Le guance",
      meaning: "Sinistra — generosità; destra — coraggio; tutti i baci e gli schiaffi.",
    },
    chin: { name: "Il mento", meaning: "Sfida." },
    jaws: {
      name: "Le mascelle",
      meaning:
        "Fermezza; un tratto di autoconservazione; inferiore — rabbia; superiore — risolutezza.",
    },
    beard: {
      name: "La barba",
      meaning:
        "Gli uomini sono in conflitto con il passato; le donne si tagliano i capelli corti.",
    },
    mustache: { name: "I baffi", meaning: "Improvvisazione." },
    hair: {
      name: "I capelli",
      meaning: "Amor proprio; quando soffrono, dentro si annida un forte stress.",
    },
    voice: { name: "La voce", meaning: "Il veicolo della convinzione." },

    throat: {
      name: "Il collo (gola)",
      meaning: "Paura; la sciarpa è un'armatura che difende dalla paura.",
    },
    neck: { name: "Il collo", meaning: "Fiducia in se stessi." },
    cervicalVertebrae: {
      name: "Vertebre cervicali",
      meaning: "Fede; gli osteofiti sono una mancanza di fede.",
    },

    shoulders: {
      name: "Le spalle",
      meaning: "Responsabilità; destra — paterna; sinistra — materna.",
    },

    chestPlural: {
      name: "Il petto",
      meaning: "Un simbolo dell'amore; protezione assoluta.",
    },
    breast: {
      name: "Il seno",
      meaning:
        "Sicurezza; un miraggio per superare le paure; un sinonimo di amore / protezione.",
    },
    sternum: { name: "Lo sterno", meaning: "Spirito critico." },
    nipples: { name: "I capezzoli", meaning: "Un simbolo dell'erotismo." },
    torso: { name: "Il torso", meaning: "Stress." },
    solarPlexus: {
      name: "Il plesso solare",
      meaning: "Coraggio e paura — due facce della stessa medaglia.",
    },

    armsOverall: {
      name: "Braccio — polso — spalla",
      meaning:
        "Destro — dell'azione e dell'aggressività; sinistro — libertà di fede e di pensiero.",
    },
    biceps: {
      name: "I bicipiti",
      meaning: "Sinistro — istinto di autoconservazione; destro — energia.",
    },
    armpits: {
      name: "Le ascelle",
      meaning: "Sinistra — ottimismo / simpatia; destra — pessimismo / antipatia.",
    },

    elbows: {
      name: "I gomiti",
      meaning:
        "Destro — ciò che è compiuto o il fallimento; sinistro — fede o dubbio.",
    },
    forearms: {
      name: "Gli avambracci",
      meaning: "Superstizione e resistenza alla frustrazione.",
    },
    wrists: {
      name: "I polsi",
      meaning: "Destro — una decisione razionale; sinistro — una decisione impulsiva.",
    },

    handsComm: { name: "Mani — polsi — dita", meaning: "Comunicazione." },
    palms: {
      name: "I palmi",
      meaning:
        "Sinistro — tenerezza, allevia il dolore; destro — compassione, ripristina e stimola.",
    },
    backOfHand: {
      name: "Il dorso della mano",
      meaning: "Sinistro — ingegnosità; destro — astuzia.",
    },

    fingersHands: { name: "Le dita delle mani", meaning: "Creatività." },
    thumbs: {
      name: "I pollici",
      meaning: "Sinistro — immaginazione e piacere; destro — desiderio e motivazione.",
    },
    indexFingers: {
      name: "Gli indici",
      meaning: "Vocazione e autoaffermazione.",
    },
    middleFingers: {
      name: "I medi",
      meaning: "Destro — fiducia in se stessi; sinistro — rispetto di sé.",
    },
    ringFingers: {
      name: "Gli anulari",
      meaning: "Sinistro — passione; destro — risolutezza e volontà.",
    },
    littleFingers: {
      name: "I mignoli",
      meaning: "Sinistro — memoria / ricordo; destro — ambizione / il futuro.",
    },
    nails: {
      name: "Le unghie",
      meaning:
        "Disciplina, organizzazione; la loro assenza — unghie trascurate.",
    },
    fingertips: {
      name: "I polpastrelli",
      meaning: "Empatia; sensibilità.",
    },

    belly: {
      name: "La pancia",
      meaning: "Umorismo e speranza; chi non ride non ha speranza.",
    },
    lowerAbdomen: {
      name: "Il basso ventre",
      meaning:
        "Pensieri parassiti; l'inquinamento mentale è più nocivo dell'ambiente.",
    },
    navel: { name: "L'ombelico", meaning: "Individualismo; egoismo assoluto." },
    waist: { name: "La vita", meaning: "Fatalismo e sottomissione." },

    pelvisBone: { name: "Il bacino", meaning: "Fertilità." },
    pubis: {
      name: "Il pube",
      meaning: "Riconsiderare il problema; rinvio.",
    },
    groin: {
      name: "L'inguine",
      meaning: "Destro — spirito critico; sinistro — dubbio.",
    },
    hip: {
      name: "L'anca",
      meaning: "Destra — impazienza; sinistra — ambizione.",
    },
    flanks: { name: "I fianchi", meaning: "Vanità; noncuranza." },
    genitals: { name: "I genitali", meaning: "Libido." },
    penis: { name: "Il pene", meaning: "Arroganza." },
    testicles: { name: "I testicoli", meaning: "Aggressività." },
    vagina: {
      name: "La vagina",
      meaning: "Il mistero suscita la curiosità.",
    },
    clitoris: {
      name: "Il clitoride",
      meaning: "Piacere carnale; gratificazione dell'ego.",
    },
    perineum: {
      name: "Il perineo",
      meaning: "Impulsi inconsci.",
    },

    thighs: {
      name: "Le cosce",
      meaning:
        "Sinistra — tolleranza; destra — intolleranza; una mano tra le cosce — dove indica il palmo.",
    },
    legs: {
      name: "Le gambe",
      meaning:
        "Libertà e ribellione; destra — libertà, tolleranza; sinistra — ribellione, mancanza di maturità.",
    },
    knees: {
      name: "Le ginocchia",
      meaning:
        "Ego — aggressività o sottomissione; destro — aggressione; sinistro — sottomissione.",
    },

    shins: {
      name: "Gli stinchi",
      meaning:
        "Autocontrollo; sinistro — padronanza dell'intelletto; destro — padronanza delle emozioni.",
    },
    calves: { name: "I polpacci", meaning: "Combattività." },
    shinMuscles: {
      name: "I muscoli della tibia",
      meaning: "Senso di colpa e punizione attesa.",
    },
    ankles: {
      name: "Le caviglie",
      meaning:
        "Motivazione — affari incompiuti; sinistra — ansia; destra — fallimento.",
    },

    heels: {
      name: "I talloni",
      meaning: "Successo; destro — prendere decisioni; sinistro — volontà.",
    },
    footArch: {
      name: "L'arco del piede",
      meaning: "Destro — realismo puro / crudele; sinistro — sincerità.",
    },
    footInstep: { name: "Il collo del piede", meaning: "Sensualità." },
    toes: { name: "Le dita dei piedi", meaning: "Frustrazione." },

    back: {
      name: "La schiena",
      meaning:
        "Resilienza emotiva; chi non ama il contatto non sa amare.",
    },
    shoulderBlades: {
      name: "Le scapole",
      meaning: "Intuizione; ci fa pensare.",
    },
    spine: {
      name: "La colonna vertebrale",
      meaning:
        "Saggezza; elevarsi al di sopra di ambizioni malsane e della sete di potere.",
    },
    vertebrae: {
      name: "Le vertebre",
      meaning:
        "Senso di colpa; muscoli paravertebrali dolorosi, osteofiti, vertebre.",
    },
    lumbar: {
      name: "Le vertebre lombari",
      meaning:
        "Perseveranza — una qualità positiva; amarezza — un difetto; incostanza — allenta lo stress.",
    },
    lowerBack: {
      name: "La zona lombare",
      meaning:
        "Perseveranza — una qualità positiva; amarezza — un difetto; incostanza — allenta lo stress.",
    },
    sacrum: { name: "Il sacro", meaning: "Istinto di autoconservazione." },
    coccyx: {
      name: "Il coccige",
      meaning:
        "Entusiasmo; energia — la colonna vertebrale; sublimazione della libido.",
    },
    buttocks: { name: "I glutei", meaning: "Provocazione." },
    buttCrack: {
      name: "Il solco dei glutei",
      meaning:
        "La sede delle passioni; più sensuale del seno femminile.",
    },
    anus: {
      name: "L'ano",
      meaning: "Scoperta di sé — la vergogna inizia nell'infanzia.",
    },

    skin: { name: "La pelle", meaning: "Sensibilità." },
    bodyHair: {
      name: "La peluria del corpo",
      meaning:
        "Autoconservazione; i più pelosi hanno un sistema immunitario migliore.",
    },
  },
};
