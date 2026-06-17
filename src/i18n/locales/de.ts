import type { Locale } from "../types";

// German translation of the Bulgarian source.
export const de: Locale = {
  code: "de",
  ui: {
    langName: "Deutsch",
    title: "Psychosomatik des Körpers",
    subtitle: "Eine symbolische Karte des menschlichen Körpers",
    intro:
      "Klicke auf einen Körperteil, um seine psychosomatische Deutung zu sehen. Wechsle zwischen Vorder- und Rückansicht oder suche nach dem Namen.",
    disclaimer:
      "Dies ist eine psychosomatische / symbolische Deutung, keine medizinische Diagnose.",
    viewFront: "Vorne",
    viewBack: "Hinten",
    viewSide: "Seite",
    viewFace: "Gesicht",
    viewProfile: "Gesicht (Profil)",
    selectPrompt: "Wähle einen Körperteil aus dem Diagramm oder suche nach dem Namen.",
    searchPlaceholder: "Nach einem Körperteil suchen…",
    noResults: "Keine Treffer",
    skinButton: "Haut / ganzer Körper",
    close: "Schließen",
    partsInRegion: "Teile",
    language: "Sprache",
  },
  regions: {
    head: "Kopf & Gesicht",
    neck: "Hals",
    shoulders: "Schultern",
    chest: "Brustkorb",
    arms: "Arme",
    elbows: "Ellbogen",
    forearms: "Unterarme",
    wrists: "Handgelenke",
    hands: "Hände",
    fingers: "Finger",
    abdomen: "Bauch",
    pelvis: "Becken & Leiste",
    thighs: "Oberschenkel & Beine",
    knees: "Knie",
    lowerlegs: "Unterschenkel",
    ankles: "Knöchel",
    feet: "Füße",
    back: "Rücken",
    shoulderBlades: "Schulterblätter",
    spine: "Wirbelsäule",
    sacrum: "Kreuzbein & Steißbein",
    buttocks: "Gesäß",
    skin: "Haut & Körperbehaarung",
  },
  groups: {
    skull: "Schädel",
    face: "Gesicht",
    eyes: "Augen",
    nose: "Nase",
    mouth: "Mund",
    ears: "Ohren",
    cheeksJaw: "Wangen & Kiefer",
    hair: "Haare",
    expression: "Mimik",
  },
  parts: {
    skullCrown: {
      name: "Schädel — Scheitelpunkt",
      meaning: "Die Grenze zwischen dem Menschlichen und dem Göttlichen.",
    },
    skullParietal: {
      name: "Schädel — Scheitelbereich",
      meaning:
        "Trauer; bei starkem Stress greifen sich Menschen an den Kopf.",
    },
    skullOcciput: {
      name: "Schädel — Hinterhaupt",
      meaning: "Zweifel; Skeptiker kratzen sich am Hinterkopf.",
    },
    skullFrontal: {
      name: "Schädel — Stirnbereich",
      meaning: "Wie die Stirn — ein Gefühl für die Gegenwart.",
    },
    forehead: {
      name: "Die Stirn",
      meaning:
        "Ein Gefühl für die Gegenwart; mit der rechten Hand berührt — die Zeit wird knapp; mit der linken Hand — Gedanken.",
    },
    head: {
      name: "Der Kopf",
      meaning:
        "Unzufriedenheit; die Wahrheit ist nicht das, was du siehst, sondern das, was du fühlst.",
    },
    face: {
      name: "Das Gesicht",
      meaning: "Das Selbstbild und die Legende unseres Erbes.",
    },
    eyes: {
      name: "Die Augen",
      meaning: "Simulation; ein introvertierter oder extrovertierter Blick.",
    },
    pupils: { name: "Die Pupillen", meaning: "Wahrhaftigkeit und Echtheit." },
    eyelids: {
      name: "Die Augenlider",
      meaning:
        "Glück; rechts — das Bild vom Glück des Vaters; links — das der Mutter.",
    },
    eyelashes: { name: "Die Wimpern", meaning: "Empathie, Mitgefühl." },
    eyebrows: {
      name: "Die Augenbrauen",
      meaning:
        "Inspiration und Kreativität; wir reißen die Augen weit auf, um besser zu sehen.",
    },
    gaze: { name: "Der Blick", meaning: "Charisma." },
    nose: {
      name: "Die Nase",
      meaning:
        "Intuition, Narzissmus; eine kleine Nase — mit Daumen und Zeigefinger zusammengedrückt; eine große — flachgedrückt.",
    },
    nostrils: {
      name: "Die Nasenlöcher",
      meaning:
        "Das linke — Scharfsinn, Witz, Spiritualität; das rechte — Wachstum durch Lernen.",
    },
    mouth: { name: "Der Mund", meaning: "Neid." },
    teeth: {
      name: "Die Zähne",
      meaning:
        "Verfault — von den Vorfahren ererbte Frustration; die Unfähigkeit, sich zu widersetzen.",
    },
    tongue: {
      name: "Die Zunge",
      meaning: "Selbsterhaltungstrieb; die Wahl der Worte.",
    },
    ears: { name: "Die Ohren", meaning: "Egoismus und Anmaßung." },
    earlobe: {
      name: "Das Ohrläppchen",
      meaning: "Rechtes Läppchen — Erotik; linkes Läppchen — sexuelle Fantasien.",
    },
    sideburns: { name: "Die Koteletten", meaning: "Sozialer Narzissmus." },
    cheeks: {
      name: "Die Wangen",
      meaning: "Links — Großzügigkeit; rechts — Mut; alle Küsse und Ohrfeigen.",
    },
    chin: { name: "Das Kinn", meaning: "Trotz." },
    jaws: {
      name: "Die Kiefer",
      meaning:
        "Festigkeit; ein Merkmal der Selbsterhaltung; unten — Wut; oben — Entschlossenheit.",
    },
    beard: {
      name: "Der Bart",
      meaning:
        "Männer sind mit der Vergangenheit zerstritten; Frauen schneiden ihr Haar kurz.",
    },
    mustache: { name: "Der Schnurrbart", meaning: "Improvisation." },
    hair: {
      name: "Das Haar",
      meaning: "Selbstliebe; wenn es leidet, sitzt starker Stress tief verwurzelt.",
    },
    voice: { name: "Die Stimme", meaning: "Der Träger der Überzeugung." },

    throat: {
      name: "Der Hals (Kehle)",
      meaning: "Angst; ein Schal ist eine Rüstung, die vor der Angst schützt.",
    },
    neck: { name: "Der Nacken", meaning: "Selbstvertrauen." },
    cervicalVertebrae: {
      name: "Halswirbel",
      meaning: "Glaube; Knochensporne sind ein Mangel an Glauben.",
    },

    shoulders: {
      name: "Die Schultern",
      meaning: "Verantwortung; rechts — väterliche; links — mütterliche.",
    },

    chestPlural: {
      name: "Die Brust",
      meaning: "Ein Symbol der Liebe; absoluter Schutz.",
    },
    breast: {
      name: "Die Brust",
      meaning:
        "Geborgenheit; eine Fata Morgana zur Überwindung von Ängsten; ein Synonym für Liebe / Schutz.",
    },
    sternum: { name: "Das Brustbein", meaning: "Kritik." },
    nipples: { name: "Die Brustwarzen", meaning: "Ein Symbol der Erotik." },
    torso: { name: "Der Rumpf", meaning: "Stress." },
    solarPlexus: {
      name: "Der Solarplexus",
      meaning: "Mut und Angst — zwei Seiten derselben Medaille.",
    },

    armsOverall: {
      name: "Arm — Handgelenk — Schulter",
      meaning:
        "Rechts — von Handlung und Aggression; links — Freiheit des Glaubens und des Denkens.",
    },
    biceps: {
      name: "Der Bizeps",
      meaning: "Links — Selbsterhaltungstrieb; rechts — Energie.",
    },
    armpits: {
      name: "Die Achseln",
      meaning: "Links — Optimismus / Sympathie; rechts — Pessimismus / Antipathie.",
    },

    elbows: {
      name: "Die Ellbogen",
      meaning:
        "Rechts — das Vollendete oder das Versagen; links — Glaube oder Zweifel.",
    },
    forearms: {
      name: "Die Unterarme",
      meaning: "Aberglaube und Widerstand gegen Frustration.",
    },
    wrists: {
      name: "Die Handgelenke",
      meaning: "Rechts — eine rationale Entscheidung; links — eine impulsive Entscheidung.",
    },

    handsComm: { name: "Hände — Handgelenke — Finger", meaning: "Kommunikation." },
    palms: {
      name: "Die Handflächen",
      meaning:
        "Links — Zärtlichkeit, lindert Schmerzen; rechts — Mitgefühl, stellt wieder her und stimuliert.",
    },
    backOfHand: {
      name: "Der Handrücken",
      meaning: "Links — Findigkeit; rechts — Gerissenheit.",
    },

    fingersHands: { name: "Die Finger", meaning: "Kreativität." },
    thumbs: {
      name: "Die Daumen",
      meaning: "Links — Vorstellungskraft und Genuss; rechts — Verlangen und Motivation.",
    },
    indexFingers: {
      name: "Die Zeigefinger",
      meaning: "Berufung und Selbstbehauptung.",
    },
    middleFingers: {
      name: "Die Mittelfinger",
      meaning: "Rechts — Selbstglaube; links — Selbstachtung.",
    },
    ringFingers: {
      name: "Die Ringfinger",
      meaning: "Links — Leidenschaft; rechts — Entschlossenheit und Wille.",
    },
    littleFingers: {
      name: "Die kleinen Finger",
      meaning: "Links — Gedächtnis / Erinnerung; rechts — Ehrgeiz / die Zukunft.",
    },
    nails: {
      name: "Die Nägel",
      meaning:
        "Disziplin, Ordnung; ihr Fehlen — ungepflegte Nägel.",
    },
    fingertips: {
      name: "Die Fingerkuppen",
      meaning: "Empathie; Sensibilität.",
    },

    belly: {
      name: "Der Bauch",
      meaning: "Humor und Hoffnung; wer nicht lacht, hat keine Hoffnung.",
    },
    lowerAbdomen: {
      name: "Der Unterbauch",
      meaning:
        "Parasitäre Gedanken; geistige Verschmutzung ist schädlicher als die der Umwelt.",
    },
    navel: { name: "Der Nabel", meaning: "Individualismus; absoluter Egoismus." },
    waist: { name: "Die Taille", meaning: "Fatalismus und Unterwerfung." },

    pelvisBone: { name: "Das Becken", meaning: "Fruchtbarkeit." },
    pubis: {
      name: "Das Schambein",
      meaning: "Das Überdenken des Problems; Aufschub.",
    },
    groin: {
      name: "Die Leiste",
      meaning: "Rechts — Kritik; links — Zweifel.",
    },
    hip: {
      name: "Die Hüfte",
      meaning: "Rechts — Ungeduld; links — Ehrgeiz.",
    },
    flanks: { name: "Die Flanken", meaning: "Eitelkeit; Gleichgültigkeit." },
    genitals: { name: "Die Genitalien", meaning: "Libido." },
    penis: { name: "Der Penis", meaning: "Arroganz." },
    testicles: { name: "Die Hoden", meaning: "Aggressivität." },
    vagina: {
      name: "Die Vagina",
      meaning: "Das Geheimnisvolle weckt die Neugier.",
    },
    clitoris: {
      name: "Die Klitoris",
      meaning: "Fleischliche Lust; Befriedigung des Egos.",
    },
    perineum: {
      name: "Der Damm",
      meaning: "Unbewusste Impulse.",
    },

    thighs: {
      name: "Die Oberschenkel",
      meaning:
        "Links — Toleranz; rechts — Intoleranz; eine Hand zwischen den Schenkeln — wohin die Handfläche zeigt.",
    },
    legs: {
      name: "Die Beine",
      meaning:
        "Freiheit und Rebellion; rechts — Freiheit, Toleranz; links — Rebellion, mangelnde Reife.",
    },
    knees: {
      name: "Die Knie",
      meaning:
        "Ego — Aggressivität oder Unterwerfung; rechts — Aggression; links — Unterwerfung.",
    },

    shins: {
      name: "Die Schienbeine",
      meaning:
        "Selbstbeherrschung; links — Beherrschung des Intellekts; rechts — Beherrschung der Emotionen.",
    },
    calves: { name: "Die Waden", meaning: "Kampflust." },
    shinMuscles: {
      name: "Die Schienbeinmuskeln",
      meaning: "Schuld und erwartete Bestrafung.",
    },
    ankles: {
      name: "Die Knöchel",
      meaning:
        "Motivation — unerledigte Angelegenheiten; links — Angst; rechts — Misserfolg.",
    },

    heels: {
      name: "Die Fersen",
      meaning: "Erfolg; rechts — Entscheidungsfindung; links — Wille.",
    },
    footArch: {
      name: "Das Fußgewölbe",
      meaning: "Rechts — purer / grausamer Realismus; links — Aufrichtigkeit.",
    },
    footInstep: { name: "Der Spann des Fußes", meaning: "Sinnlichkeit." },
    toes: { name: "Die Zehen", meaning: "Frustration." },

    back: {
      name: "Der Rücken",
      meaning:
        "Emotionale Widerstandsfähigkeit; wer Berührung nicht mag, weiß nicht zu lieben.",
    },
    shoulderBlades: {
      name: "Die Schulterblätter",
      meaning: "Intuition; bringt uns zum Nachdenken.",
    },
    spine: {
      name: "Die Wirbelsäule",
      meaning:
        "Weisheit; sich über krankhaften Ehrgeiz und Machtgier erheben.",
    },
    vertebrae: {
      name: "Die Wirbel",
      meaning:
        "Schuld; schmerzende paravertebrale Muskeln, Knochensporne, Wirbel.",
    },
    lumbar: {
      name: "Die Lendenwirbel",
      meaning:
        "Beharrlichkeit — eine positive Eigenschaft; Verbitterung — ein Makel; Unbeständigkeit — baut den Stress ab.",
    },
    lowerBack: {
      name: "Das Kreuz",
      meaning:
        "Beharrlichkeit — eine positive Eigenschaft; Verbitterung — ein Makel; Unbeständigkeit — baut den Stress ab.",
    },
    sacrum: { name: "Das Kreuzbein", meaning: "Selbsterhaltungstrieb." },
    coccyx: {
      name: "Das Steißbein",
      meaning:
        "Enthusiasmus; Energie — die Wirbelsäule; Sublimation der Libido.",
    },
    buttocks: { name: "Das Gesäß", meaning: "Provokation." },
    buttCrack: {
      name: "Die Gesäßspalte",
      meaning:
        "Der Sitz der Leidenschaften; sinnlicher als die weibliche Brust.",
    },
    anus: {
      name: "Der After",
      meaning: "Selbsterkenntnis — die Scham beginnt in der Kindheit.",
    },

    skin: { name: "Die Haut", meaning: "Sensibilität." },
    bodyHair: {
      name: "Die Körperbehaarung",
      meaning:
        "Selbsterhaltung; die Behaarteren haben ein besseres Immunsystem.",
    },
  },
};
