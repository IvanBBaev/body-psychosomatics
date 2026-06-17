import type { Locale } from "../types";

// French translation of the Bulgarian source.
export const fr: Locale = {
  code: "fr",
  ui: {
    langName: "Français",
    title: "Psychosomatique du corps",
    subtitle: "Une carte symbolique du corps humain",
    intro:
      "Cliquez sur une partie du corps pour découvrir son interprétation psychosomatique. Basculez entre la vue de face et la vue de dos ou recherchez par nom.",
    disclaimer:
      "Il s'agit d'une interprétation psychosomatique / symbolique, et non d'un diagnostic médical.",
    viewFront: "De face",
    viewBack: "De dos",
    viewSide: "De profil",
    viewFace: "Visage",
    viewProfile: "Visage (profil)",
    selectPrompt: "Choisissez une partie du corps sur le schéma ou recherchez par nom.",
    searchPlaceholder: "Rechercher une partie du corps…",
    noResults: "Aucune correspondance",
    skinButton: "Peau / corps entier",
    close: "Fermer",
    partsInRegion: "parties",
    language: "Langue",
  },
  regions: {
    head: "Tête et visage",
    neck: "Cou",
    shoulders: "Épaules",
    chest: "Cage thoracique",
    arms: "Bras",
    elbows: "Coudes",
    forearms: "Avant-bras",
    wrists: "Poignets",
    hands: "Mains",
    fingers: "Doigts des mains",
    abdomen: "Abdomen",
    pelvis: "Bassin et aine",
    thighs: "Cuisses et jambes",
    knees: "Genoux",
    lowerlegs: "Jambes (bas)",
    ankles: "Chevilles",
    feet: "Pieds",
    back: "Dos",
    shoulderBlades: "Omoplates",
    spine: "Colonne vertébrale",
    sacrum: "Sacrum et coccyx",
    buttocks: "Fessier",
    skin: "Peau et pilosité",
  },
  groups: {
    skull: "Crâne",
    face: "Visage",
    eyes: "Yeux",
    nose: "Nez",
    mouth: "Bouche",
    ears: "Oreilles",
    cheeksJaw: "Joues et mâchoire",
    hair: "Cheveux",
    expression: "Expression",
  },
  parts: {
    skullCrown: {
      name: "Crâne — sommet",
      meaning: "La frontière entre l'humain et le divin.",
    },
    skullParietal: {
      name: "Crâne — zone pariétale",
      meaning:
        "Le chagrin ; on se tient la tête lors d'un stress intense.",
    },
    skullOcciput: {
      name: "Crâne — occiput",
      meaning: "Le doute ; les sceptiques se grattent la nuque.",
    },
    skullFrontal: {
      name: "Crâne — zone frontale",
      meaning: "Comme le front — un sens du présent.",
    },
    forehead: {
      name: "Le front",
      meaning:
        "Un sens du présent ; touché de la main droite — le temps manque ; de la main gauche — les pensées.",
    },
    head: {
      name: "La tête",
      meaning:
        "Le mécontentement ; la vérité n'est pas ce que vous voyez, mais ce que vous ressentez.",
    },
    face: {
      name: "Le visage",
      meaning: "L'image de soi et la légende de notre héritage.",
    },
    eyes: {
      name: "Les yeux",
      meaning: "La simulation ; un regard introverti ou extraverti.",
    },
    pupils: { name: "Les pupilles", meaning: "Authenticité et sincérité." },
    eyelids: {
      name: "Les paupières",
      meaning:
        "Le bonheur ; droite — l'image du bonheur du père ; gauche — celle de la mère.",
    },
    eyelashes: { name: "Les cils", meaning: "Empathie, compassion." },
    eyebrows: {
      name: "Les sourcils",
      meaning:
        "Inspiration et créativité ; nous ouvrons grand les yeux pour mieux voir.",
    },
    gaze: { name: "Le regard", meaning: "Le charisme." },
    nose: {
      name: "Le nez",
      meaning:
        "Intuition, narcissisme ; un petit nez — pincé entre le pouce et l'index ; un grand — aplati.",
    },
    nostrils: {
      name: "Les narines",
      meaning:
        "La gauche — perspicacité, esprit, spiritualité ; la droite — croissance par l'apprentissage.",
    },
    mouth: { name: "La bouche", meaning: "L'envie." },
    teeth: {
      name: "Les dents",
      meaning:
        "Cariées — frustration héritée des ancêtres ; l'incapacité à résister.",
    },
    tongue: {
      name: "La langue",
      meaning: "L'instinct de conservation ; le choix des mots.",
    },
    ears: { name: "Les oreilles", meaning: "Égoisme et prétention." },
    earlobe: {
      name: "Le lobe de l'oreille",
      meaning: "Lobe droit — érotisme ; lobe gauche — fantasmes sexuels.",
    },
    sideburns: { name: "Les favoris", meaning: "Narcissisme social." },
    cheeks: {
      name: "Les joues",
      meaning: "Gauche — générosité ; droite — courage ; tous les baisers et les gifles.",
    },
    chin: { name: "Le menton", meaning: "Le défi." },
    jaws: {
      name: "Les mâchoires",
      meaning:
        "La fermeté ; un trait de conservation ; inférieure — colère ; supérieure — détermination.",
    },
    beard: {
      name: "La barbe",
      meaning:
        "Les hommes sont en rupture avec le passé ; les femmes se coupent les cheveux court.",
    },
    mustache: { name: "La moustache", meaning: "L'improvisation." },
    hair: {
      name: "Les cheveux",
      meaning: "L'amour de soi ; quand ils souffrent, un stress intense s'y loge.",
    },
    voice: { name: "La voix", meaning: "Le vecteur de la conviction." },

    throat: {
      name: "Le cou (la gorge)",
      meaning: "La peur ; l'écharpe est une armure qui protège de la peur.",
    },
    neck: { name: "Le cou", meaning: "La confiance en soi." },
    cervicalVertebrae: {
      name: "Les vertèbres cervicales",
      meaning: "La foi ; les becs osseux sont un manque de foi.",
    },

    shoulders: {
      name: "Les épaules",
      meaning: "La responsabilité ; droite — paternelle ; gauche — maternelle.",
    },

    chestPlural: {
      name: "La poitrine",
      meaning: "Un symbole d'amour ; la protection absolue.",
    },
    breast: {
      name: "Le sein",
      meaning:
        "La sécurité ; un mirage pour surmonter les peurs ; un synonyme d'amour / de protection.",
    },
    sternum: { name: "Le sternum", meaning: "La critique." },
    nipples: { name: "Les mamelons", meaning: "Un symbole d'érotisme." },
    torso: { name: "Le torse", meaning: "Le stress." },
    solarPlexus: {
      name: "Le plexus solaire",
      meaning: "Courage et peur — les deux faces d'une même pièce.",
    },

    armsOverall: {
      name: "Bras — poignet — épaule",
      meaning:
        "Droit — de l'action et de l'agression ; gauche — liberté de la foi et de la pensée.",
    },
    biceps: {
      name: "Les biceps",
      meaning: "Gauche — instinct de conservation ; droit — énergie.",
    },
    armpits: {
      name: "Les aisselles",
      meaning: "Gauche — optimisme / sympathie ; droite — pessimisme / antipathie.",
    },

    elbows: {
      name: "Les coudes",
      meaning:
        "Droit — l'accompli ou l'échec ; gauche — la foi ou le doute.",
    },
    forearms: {
      name: "Les avant-bras",
      meaning: "Superstition et résistance à la frustration.",
    },
    wrists: {
      name: "Les poignets",
      meaning: "Droit — une décision rationnelle ; gauche — une décision impulsive.",
    },

    handsComm: { name: "Mains — poignets — doigts", meaning: "La communication." },
    palms: {
      name: "Les paumes",
      meaning:
        "Gauche — tendresse, soulage la douleur ; droite — compassion, restaure et stimule.",
    },
    backOfHand: {
      name: "Le dos de la main",
      meaning: "Gauche — débrouillardise ; droite — ruse.",
    },

    fingersHands: { name: "Les doigts", meaning: "La créativité." },
    thumbs: {
      name: "Les pouces",
      meaning: "Gauche — imagination et plaisir ; droit — désir et motivation.",
    },
    indexFingers: {
      name: "Les index",
      meaning: "Vocation et affirmation de soi.",
    },
    middleFingers: {
      name: "Les majeurs",
      meaning: "Droit — confiance en soi ; gauche — respect de soi.",
    },
    ringFingers: {
      name: "Les annulaires",
      meaning: "Gauche — passion ; droit — résolution et volonté.",
    },
    littleFingers: {
      name: "Les auriculaires",
      meaning: "Gauche — mémoire / souvenir ; droit — ambition / l'avenir.",
    },
    nails: {
      name: "Les ongles",
      meaning:
        "Discipline, organisation ; leur absence — des ongles négligés.",
    },
    fingertips: {
      name: "Le bout des doigts",
      meaning: "Empathie ; sensibilité.",
    },

    belly: {
      name: "Le ventre",
      meaning: "Humour et espoir ; qui ne rit pas n'a pas d'espoir.",
    },
    lowerAbdomen: {
      name: "Le bas-ventre",
      meaning:
        "Les pensées parasites ; la pollution mentale est plus nocive que celle de l'environnement.",
    },
    navel: { name: "Le nombril", meaning: "L'individualisme ; l'égoisme absolu." },
    waist: { name: "La taille", meaning: "Fatalisme et soumission." },

    pelvisBone: { name: "Le bassin", meaning: "La fertilité." },
    pubis: {
      name: "Le pubis",
      meaning: "Réexaminer le problème ; report.",
    },
    groin: {
      name: "L'aine",
      meaning: "Droite — critique ; gauche — doute.",
    },
    hip: {
      name: "La hanche",
      meaning: "Droite — impatience ; gauche — ambition.",
    },
    flanks: { name: "Les flancs", meaning: "Vanité ; nonchalance." },
    genitals: { name: "Les organes génitaux", meaning: "La libido." },
    penis: { name: "Le pénis", meaning: "L'arrogance." },
    testicles: { name: "Les testicules", meaning: "L'agressivité." },
    vagina: {
      name: "Le vagin",
      meaning: "Le mystère éveille la curiosité.",
    },
    clitoris: {
      name: "Le clitoris",
      meaning: "Plaisir charnel ; gratification de l'ego.",
    },
    perineum: {
      name: "Le périnée",
      meaning: "Les pulsions inconscientes.",
    },

    thighs: {
      name: "Les cuisses",
      meaning:
        "Gauche — tolérance ; droite — intolérance ; une main entre les cuisses — là où la paume pointe.",
    },
    legs: {
      name: "Les jambes",
      meaning:
        "Liberté et rébellion ; droite — liberté, tolérance ; gauche — rébellion, manque de maturité.",
    },
    knees: {
      name: "Les genoux",
      meaning:
        "Ego — agressivité ou soumission ; droit — agression ; gauche — soumission.",
    },

    shins: {
      name: "Les tibias",
      meaning:
        "La maîtrise de soi ; gauche — maîtrise de l'intellect ; droit — maîtrise des émotions.",
    },
    calves: { name: "Les mollets", meaning: "La combativité." },
    shinMuscles: {
      name: "Les muscles tibiaux",
      meaning: "Culpabilité et châtiment attendu.",
    },
    ankles: {
      name: "Les chevilles",
      meaning:
        "La motivation — affaires inachevées ; gauche — anxiété ; droite — échec.",
    },

    heels: {
      name: "Les talons",
      meaning: "Le succès ; droit — prise de décision ; gauche — volonté.",
    },
    footArch: {
      name: "La voûte plantaire",
      meaning: "Droite — réalisme pur / cruel ; gauche — sincérité.",
    },
    footInstep: { name: "Le cou-de-pied", meaning: "La sensualité." },
    toes: { name: "Les orteils", meaning: "La frustration." },

    back: {
      name: "Le dos",
      meaning:
        "La résilience émotionnelle ; qui n'aime pas le contact ne sait pas aimer.",
    },
    shoulderBlades: {
      name: "Les omoplates",
      meaning: "L'intuition ; elles nous font réfléchir.",
    },
    spine: {
      name: "La colonne vertébrale",
      meaning:
        "La sagesse ; s'élever au-dessus des ambitions malsaines et de la soif de pouvoir.",
    },
    vertebrae: {
      name: "Les vertèbres",
      meaning:
        "La culpabilité ; muscles paravertébraux douloureux, becs osseux, vertèbres.",
    },
    lumbar: {
      name: "Les vertèbres lombaires",
      meaning:
        "Persévérance — une qualité positive ; amertume — un défaut ; inconstance — atténue le stress.",
    },
    lowerBack: {
      name: "Le bas du dos",
      meaning:
        "Persévérance — une qualité positive ; amertume — un défaut ; inconstance — atténue le stress.",
    },
    sacrum: { name: "Le sacrum", meaning: "L'instinct de conservation." },
    coccyx: {
      name: "Le coccyx",
      meaning:
        "L'enthousiasme ; l'énergie — la colonne vertébrale ; la sublimation de la libido.",
    },
    buttocks: { name: "Les fesses", meaning: "La provocation." },
    buttCrack: {
      name: "Le sillon interfessier",
      meaning:
        "Le siège des passions ; plus sensuel que la poitrine féminine.",
    },
    anus: {
      name: "L'anus",
      meaning: "La découverte de soi — la honte commence dans l'enfance.",
    },

    skin: { name: "La peau", meaning: "La sensibilité." },
    bodyHair: {
      name: "La pilosité corporelle",
      meaning:
        "La conservation ; les plus poilus ont un meilleur système immunitaire.",
    },
  },
};
