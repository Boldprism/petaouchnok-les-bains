export type Lang = "fr" | "en" | "ru";

export const SIGN_NAMES: Record<Lang, string[]> = {
  fr: ["Bélier","Taureau","Gémeaux","Cancer","Lion","Vierge","Balance","Scorpion","Sagittaire","Capricorne","Verseau","Poissons"],
  en: ["Aries","Taurus","Gemini","Cancer","Leo","Virgo","Libra","Scorpio","Sagittarius","Capricorn","Aquarius","Pisces"],
  ru: ["Овен","Телец","Близнецы","Рак","Лев","Дева","Весы","Скорпион","Стрелец","Козерог","Водолей","Рыбы"],
};

export const PLANET_NAMES_I18N: Record<Lang, Record<string, string>> = {
  fr: { sun:"Soleil", moon:"Lune", mercury:"Mercure", venus:"Vénus", mars:"Mars", jupiter:"Jupiter", saturn:"Saturne", uranus:"Uranus", neptune:"Neptune", pluto:"Pluton" },
  en: { sun:"Sun", moon:"Moon", mercury:"Mercury", venus:"Venus", mars:"Mars", jupiter:"Jupiter", saturn:"Saturn", uranus:"Uranus", neptune:"Neptune", pluto:"Pluto" },
  ru: { sun:"Солнце", moon:"Луна", mercury:"Меркурий", venus:"Венера", mars:"Марс", jupiter:"Юпитер", saturn:"Сатурн", uranus:"Уран", neptune:"Нептун", pluto:"Плутон" },
};

export const EL_I18N: Record<Lang, Record<string, string>> = {
  fr: { feu:"feu", terre:"terre", air:"air", eau:"eau" },
  en: { feu:"fire", terre:"earth", air:"air", eau:"water" },
  ru: { feu:"огонь", terre:"земля", air:"воздух", eau:"вода" },
};

export const MOD_I18N: Record<Lang, Record<string, string>> = {
  fr: { cardinal:"cardinal", fixe:"fixe", mutable:"mutable" },
  en: { cardinal:"cardinal", fixe:"fixed", mutable:"mutable" },
  ru: { cardinal:"кардинальный", fixe:"фиксированный", mutable:"мутабельный" },
};

export interface UIStrings {
  chartTitle: string;
  dateInfo: string;
  labels: { sun:string; moon:string; asc:string; mc:string };
  tabs: { wheel:string; planets:string; houses:string; house8:string };
  tableHeaders: string[];
  ascendantLabel: string;
  mcLabel: string;
  wheelFooter: {
    houses: string; housesVal: string;
    location: string; locationVal: string;
    utTime: string; utTimeVal: string;
    algo: string; algoVal: string;
  };
  housesHeader: { sub: string; title: string; click: string };
  house8Header: { sub: string; title: string; subtitle: string };
  planetBanner: string;
  inSign: string;
  h8SeeTab: string;
  ruler: string;
  planetsPresent: string;
  none: string;
}

export const UI: Record<Lang, UIStrings> = {
  fr: {
    chartTitle: "CARTE NATALE",
    dateInfo: "7 AOÛT 2000 · 20h42 CEST · AVIGNON",
    labels: { sun:"SOLEIL", moon:"LUNE", asc:"ASCENDANT", mc:"M.DU CIEL" },
    tabs: { wheel:"THÈME NATAL", planets:"PLANÈTES", houses:"12 MAISONS", house8:"MAISON VIII" },
    tableHeaders: ["Astre","Signe","Degré","Maison","Élément","Modalité"],
    ascendantLabel: "Ascendant",
    mcLabel: "Milieu du Ciel",
    wheelFooter: {
      houses: "Système de maisons :", housesVal: "Maisons égales (30° par maison depuis l'Ascendant)",
      location: "Lieu :", locationVal: "Avignon 43°56'N 4°48'E",
      utTime: "Heure UT :", utTimeVal: "18h42 (CEST −2h)",
      algo: "Algorithmes :", algoVal: "Jean Meeus (Soleil, Lune, ASC/MC) · astronomy-engine (planètes géocentriques)",
    },
    housesHeader: { sub:"SYSTÈME DE MAISONS ÉGALES", title:"Les Douze Maisons", click:"Cliquer sur une maison pour lire son interprétation" },
    house8Header: { sub:"INTERPRÉTATION APPROFONDIE", title:"Maison VIII — L'Abîme & la Renaissance", subtitle:"Scorpion · Pluton · Eau Fixe" },
    planetBanner: "PLANÈTES EN MAISON 8",
    inSign: "en",
    h8SeeTab: "→ Voir l'onglet « MAISON VIII » pour l'interprétation complète en 7 sections.",
    ruler: "Maître",
    planetsPresent: "Planètes présentes",
    none: "aucune",
  },
  en: {
    chartTitle: "NATAL CHART",
    dateInfo: "AUGUST 7, 2000 · 8:42 PM CEST · AVIGNON",
    labels: { sun:"SUN", moon:"MOON", asc:"ASCENDANT", mc:"MIDHEAVEN" },
    tabs: { wheel:"NATAL CHART", planets:"PLANETS", houses:"12 HOUSES", house8:"HOUSE VIII" },
    tableHeaders: ["Body","Sign","Degree","House","Element","Modality"],
    ascendantLabel: "Ascendant",
    mcLabel: "Midheaven",
    wheelFooter: {
      houses: "House system:", housesVal: "Equal houses (30° per house from the Ascendant)",
      location: "Location:", locationVal: "Avignon 43°56'N 4°48'E",
      utTime: "UT Time:", utTimeVal: "6:42 PM (CEST −2h)",
      algo: "Algorithms:", algoVal: "Jean Meeus (Sun, Moon, ASC/MC) · astronomy-engine (geocentric planets)",
    },
    housesHeader: { sub:"EQUAL HOUSE SYSTEM", title:"The Twelve Houses", click:"Click a house to read its interpretation" },
    house8Header: { sub:"DETAILED INTERPRETATION", title:"House VIII — The Abyss & Rebirth", subtitle:"Scorpio · Pluto · Fixed Water" },
    planetBanner: "PLANETS IN HOUSE 8",
    inSign: "in",
    h8SeeTab: "→ See the \"HOUSE VIII\" tab for the full 7-section interpretation.",
    ruler: "Ruler",
    planetsPresent: "Planets present",
    none: "none",
  },
  ru: {
    chartTitle: "НАТАЛЬНАЯ КАРТА",
    dateInfo: "7 АВГУСТА 2000 · 20:42 CEST · АВИНЬОН",
    labels: { sun:"СОЛНЦЕ", moon:"ЛУНА", asc:"АСЦЕНДЕНТ", mc:"МС" },
    tabs: { wheel:"НАТАЛЬНАЯ КАРТА", planets:"ПЛАНЕТЫ", houses:"12 ДОМОВ", house8:"ДОМ VIII" },
    tableHeaders: ["Тело","Знак","Градус","Дом","Стихия","Модальность"],
    ascendantLabel: "Асцендент",
    mcLabel: "Середина Неба",
    wheelFooter: {
      houses: "Система домов:", housesVal: "Равные дома (30° на дом от Асцендента)",
      location: "Место:", locationVal: "Авиньон 43°56'с.ш. 4°48'в.д.",
      utTime: "Время UT:", utTimeVal: "18:42 (CEST −2ч)",
      algo: "Алгоритмы:", algoVal: "Жан Меус (Солнце, Луна, АСЦ/МС) · astronomy-engine (геоцентрические планеты)",
    },
    housesHeader: { sub:"СИСТЕМА РАВНЫХ ДОМОВ", title:"Двенадцать Домов", click:"Нажмите на дом, чтобы прочитать интерпретацию" },
    house8Header: { sub:"ДЕТАЛЬНАЯ ИНТЕРПРЕТАЦИЯ", title:"Дом VIII — Бездна и Возрождение", subtitle:"Скорпион · Плутон · Фиксированная Вода" },
    planetBanner: "ПЛАНЕТЫ В 8-М ДОМЕ",
    inSign: "в",
    h8SeeTab: "→ Перейдите во вкладку «ДОМ VIII» для полной интерпретации в 7 разделах.",
    ruler: "Управитель",
    planetsPresent: "Планеты в доме",
    none: "нет",
  },
};

export interface HouseEntry {
  num: number;
  name: string;
  ruler: string;
  icon: string;
  paras: string[];
}

export const HOUSE_DATA_I18N: Record<Lang, HouseEntry[]> = {
  fr: [
    { num:1, name:"Identité & Apparence", ruler:"⛢ Uranus", icon:"◉", paras:[
      "Ta Maison 1 en Verseau donne à ton apparence quelque chose d'indéfinissable — un mélange de détachement et d'originalité qui désoriente les gens au premier abord. Tu ne rentres pas dans les cases. Les gens ne savent pas trop quoi faire de toi, et c'est exactement là où tu te sens à l'aise.",
      "Configuration exceptionnelle : Uranus, le maître de ton Ascendant, est lui aussi en Verseau et très proche de ton Ascendant. Une conjonction Uranus-ASC indique une vie hors des rails normaux — une identité qui évolue par ruptures brusques, qui refuse la fossilisation, et qui bouscule involontairement les systèmes autour d'elle.",
      "Ce que tu montres en premier aux autres — ce masque social Verseau — est rationnel, légèrement détaché, parfois froid. Mais c'est un masque sur une intensité (Lune Scorpion) et un besoin de reconnaissance (Soleil Lion) que tu révèles seulement à ceux qui méritent de te voir vraiment.",
    ]},
    { num:2, name:"Argent & Valeurs Profondes", ruler:"♆ Neptune", icon:"◈", paras:[
      "La Maison 2 en Poissons donne un rapport à l'argent et aux possessions profondément non-matérialiste. Ce n'est pas que l'argent ne compte pas — c'est que ta valeur profonde ne se mesure pas en termes financiers. Tu sais instinctivement que ce qui compte vraiment dans une vie ne se compte pas.",
      "Neptune comme maître de cette maison renforce cette dimension : les frontières entre « à moi » et « à nous » peuvent être floues, et tu peux traverser des phases où l'argent arrive ou disparaît de façon mystérieuse, presque indépendamment de ta volonté. La rigueur financière est quelque chose que tu dois construire activement.",
      "Tes vraies valeurs sont intangibles : la liberté, la profondeur des connexions, l'authenticité, la quête de sens. Ce pour quoi tu te battrais vraiment n'a pas de prix sur le marché.",
    ]},
    { num:3, name:"Communication & Pensée", ruler:"♂ Mars", icon:"◇", paras:[
      "La Maison 3 en Bélier colore ta façon de penser et de communiquer d'une franchise directe, parfois tranchante. Ton esprit va droit au but, impatient avec les détours et les sous-entendus. Quand tu penses quelque chose, tu le dis — et tu attends la même franchise en retour.",
      "Mars comme maître donne un esprit combatif au sens stimulant : tu aimes débattre, challenger les idées, pousser les concepts jusqu'à leurs limites. Ce n'est pas de l'agressivité — c'est une façon de tester la solidité des choses et des gens. Un argument qui ne résiste pas à ton questionnement ne mérite pas d'être défendu.",
      "Dans l'enfance, tu as probablement appris très tôt à défendre ta propre vision des choses — face à des frères et sœurs, des camarades, ou simplement face à un environnement qui ne pensait pas comme toi. Cette indépendance de pensée est une force centrale de ton identité.",
    ]},
    { num:4, name:"Foyer, Racines & Famille", ruler:"♀ Vénus", icon:"◎", paras:[
      "La Maison 4 en Taureau parle d'un besoin profond de stabilité dans le domaine des racines. Tu as besoin d'un espace physique qui soit vraiment à toi — beau, confortable, sécurisé. L'endroit où tu vis a une importance émotionnelle réelle, pas anecdotique. Un environnement chaotique te vide.",
      "Saturne est en Taureau dans cette maison — enfance structurée par une figure d'autorité sérieuse (souvent le père), des attentes élevées, et un rapport à la sécurité construit dans une certaine rigueur. Jupiter est en Gémeaux dans cette maison aussi, ce qui ajoute une dimension curieuse et philosophique aux origines : le foyer comme lieu d'apprentissage et d'échanges.",
      "La tension productive de ton thème : l'Ascendant Verseau cherche la liberté et le changement, mais ta Maison 4 Taureau a besoin de racines profondes et de permanence. Tu es quelqu'un qui a besoin d'un ancrage solide pour pouvoir s'envoler — pas malgré lui, mais grâce à lui.",
    ]},
    { num:5, name:"Créativité, Amour & Plaisir", ruler:"☿ Mercure", icon:"✦", paras:[
      "La Maison 5 en Gémeaux colore ta créativité et ta façon d'aimer d'une légèreté intellectuelle qui contraste avec l'intensité profonde du reste de ton thème. Dans le jeu, dans la création, dans les débuts amoureux — tu sais être léger, curieux, drôle. C'est une soupape vitale.",
      "En amour, tu es attiré par les esprits vifs, les conversations qui n'en finissent pas, les gens avec qui tu ne t'ennuies jamais. L'ennui est ta terreur romantique principale. Un partenaire brillant et stimulant intellectuellement est non-négociable — mais attention : c'est en Maison 7 (Lion) que se joue vraiment la profondeur de tes partenariats.",
      "Cette Maison 5 est sans planète résidente : un espace d'élan créatif pur, léger et disponible, que tu actives par choix plutôt que par pression planétaire.",
    ]},
    { num:6, name:"Travail, Santé & Quotidien", ruler:"☽ Lune", icon:"⊕", paras:[
      "La Maison 6 en Cancer parle d'un rapport au travail quotidien profondément émotionnel. Tu as besoin de te sentir en confiance dans ton environnement professionnel — un cadre humain, chaleureux, où les relations comptent vraiment. Un contexte froid, compétitif ou sans âme te vide rapidement.",
      "La santé en Cancer révèle une connexion forte entre ton état émotionnel et ton corps. Les périodes de stress se manifestent souvent physiquement — fatigue subite, troubles digestifs, résistance immunitaire qui baisse. Prendre soin de ton corps passe inévitablement par prendre soin de ce que tu ressens.",
      "Mars et Mercure sont tous deux en Lion dans cette maison — une énergie de travail intense, théâtrale, qui veut être vue et reconnue. Tu travailles par vagues d'engagement total. Mars en Lion impose son rythme par passion ; Mercure en Lion pense vite et communique avec éclat dans l'action. Ensemble, ils donnent un style professionnel direct et brillant : tu fais les choses avec panache, et tu attends, même inconsciemment, que la qualité de ce que tu produis soit remarquée.",
    ]},
    { num:7, name:"Partenariats & Relations Clés", ruler:"☉ Soleil", icon:"⊗", paras:[
      "La Maison 7 en Lion est l'une des positions les plus remarquables de ton thème : ton Soleil natal est très probablement dans cette maison. Cela signifie que tes partenariats — amoureux surtout, mais aussi professionnels — sont une zone clé de ton expression vitale. L'autre devient un miroir de ta propre identité.",
      "Tu es attiré par des partenaires qui ont de la présence, du charisme, une vraie lumière intérieure. Quelqu'un de terne ne te stimule pas. Mais le revers de cette configuration : tu peux chercher dans l'autre une validation que tu n'arrives pas à te donner à toi-même, ou entrer en compétition avec un partenaire fort au lieu de construire avec lui.",
      "Vénus en Vierge dans cette maison indique un partenaire avec qui tu cherches quelque chose de bien fait, d'attentionné, de précis dans son engagement. L'amour n'est pas seulement une émotion ici — c'est une pratique, un soin quotidien, une attention aux détails qui dit mieux que les grands gestes. Avec le Soleil en Lion en Maison 7 aussi, tes grandes rencontres ont un effet structurant sur qui tu deviens. Elles ne sont pas des accessoires de ta vie — elles en sont des révélateurs.",
    ]},
    { num:8, name:"Transformation & Abîme", ruler:"☿ Mercure", icon:"⬛", paras:[
      "La Maison 8 en Vierge apporte une dimension analytique à tes transformations profondes. Mercure comme maître indique que tu traverses tes morts symboliques avec une part de toi qui observe, décortique, cherche à comprendre. Tu ne te contentes pas de traverser — tu analyses ce qui se passe en toi.",
      "C'est la maison la plus développée de ce document. Elle gouverne ta relation à la perte, à la fusion, à la sexualité comme acte sacré, aux héritages, au mystère. Avec la Lune en Scorpion en résonance directe, c'est la zone la plus chargée énergétiquement de tout ton thème.",
      "Ta vie sera marquée par des renaissances profondes — des avant/après clairement délimités. Ce qui sort de chaque traversée est une version plus distillée, plus authentique, plus puissante de toi-même.",
    ]},
    { num:9, name:"Philosophie, Voyage & Sens", ruler:"♀ Vénus", icon:"◐", paras:[
      "La Maison 9 en Balance parle d'une quête de sens centrée sur l'équilibre, la justice, et la beauté comme principe. Ta philosophie de vie cherche à réconcilier les contraires plutôt qu'à les trancher. Tu peux voir plusieurs côtés d'une même question avec une aisance qui parfois t'empêche de te positionner clairement.",
      "Ta Lune est peut-être dans cette zone — ce qui ferait du voyage, de la philosophie et de l'élargissement du regard une dimension viscéralement émotionnelle de ta vie. Tu te sens plus toi-même quand tu es en mouvement, quand tu découvres, quand ton horizon s'élargit. L'immobilité intellectuelle est une forme d'étouffement.",
      "Le risque Balance en Maison 9 : rester éternellement dans l'entre-deux des croyances, voir tous les points de vue au point de ne plus savoir où tu en es toi-même. Ta quête de sens est sincère — mais elle demande à un moment de choisir, pas seulement de peser.",
    ]},
    { num:10, name:"Vocation & Image Publique", ruler:"♇ Pluton", icon:"△", paras:[
      "La Maison 10 en Scorpion donne une image publique intense, magnétique, et potentiellement polarisante. Les gens qui te croisent dans un contexte professionnel ne restent pas indifférents — tu crées une impression forte, difficile à ignorer, parfois difficile à cerner. On te perçoit comme quelqu'un qui sait des choses que les autres ne savent pas.",
      "Ta vocation est liée à la transformation — des idées, des situations, des personnes. Tu fais bien les choses qui demandent d'aller là où les autres n'osent pas : la psychologie des profondeurs, l'investigation, la recherche, les domaines qui impliquent de soulever des couvercles. La Lune ici (si elle s'y trouve) ajoute une dimension émotionnelle intense à ton image publique.",
      "Pluton comme maître indique que ta carrière connaîtra probablement plusieurs morts et renaissances professionnelles — des ruptures radicales qui redéfinissent complètement ta trajectoire. Ce n'est pas un chemin linéaire. C'est une ascension par cycles de destruction et de reconstruction.",
    ]},
    { num:11, name:"Amitiés, Groupes & Projets", ruler:"♃ Jupiter", icon:"⊙", paras:[
      "La Maison 11 en Sagittaire parle d'amitiés diverses, élargies, souvent internationales ou philosophiques — des gens qui viennent d'horizons très différents du tien et qui t'élargissent. Tu n'accumules pas les relations sociales : tu as peu d'amis proches, mais ils sont choisis avec une exigence réelle.",
      "Pluton dans cette maison (probable) est une configuration intense : tes amitiés ne sont pas anodines. Elles traversent des crises, des trahisons, des loyautés absolues. Une amitié profonde avec toi c'est pour la vie — jusqu'à ce que la confiance soit brisée, auquel cas le rideau tombe définitivement.",
      "Tes projets collectifs ont naturellement une dimension transformatrice. Tu n'es pas fait pour les groupes qui maintiennent le statu quo — tu gravites vers ceux qui cherchent à changer quelque chose en profondeur, à challenger les systèmes établis, à construire quelque chose de radicalement différent.",
    ]},
    { num:12, name:"L'Invisible & la Vie Intérieure", ruler:"♄ Saturne", icon:"◑", paras:[
      "La Maison 12 en Capricorne parle d'une dimension intérieure sérieuse, structurée, presque austère. Ce que tu construis dans la solitude et le silence est quelque chose de très solide — pas de la rêverie, mais une architecture intérieure réelle. Saturne comme maître indique que tes plus grandes ressources cachées viennent de ta capacité à tenir face aux contraintes.",
      "Neptune dans cette maison (probable) dissout légèrement cette rigueur capricornienne : une part de toi est aussi très poreuse à l'invisible, aux intuitions, aux rêves. Tu peux avoir une vie spirituelle ou créative très riche que tu n'exposes pratiquement pas — quelque chose qui appartient uniquement à toi.",
      "La Maison 12 est aussi le lieu de ce que tu n'as pas encore conscientisé. Avec Capricorne ici, tes zones d'ombre sont liées à la rigidité, au contrôle, à la difficulté de lâcher des structures qui ne te servent plus. L'intégration de cette maison passe par accepter que la dissolution de certaines constructions intérieures n'est pas un échec — c'est une libération.",
    ]},
  ],
  en: [
    { num:1, name:"Identity & Appearance", ruler:"⛢ Uranus", icon:"◉", paras:[
      "Your Aquarius Ascendant gives your appearance something indefinable — a blend of detachment and originality that unsettles people at first. You don't fit neatly into categories. People aren't quite sure what to make of you, and that's exactly where you feel most at home.",
      "Exceptional configuration: Uranus, the ruler of your Ascendant, is also in Aquarius and very close to your Ascendant. A Uranus-ASC conjunction indicates a life off the beaten track — an identity that evolves through sudden breaks, that refuses to fossilize, and that involuntarily disrupts the systems around it.",
      "What you first show others — this Aquarian social mask — is rational, slightly detached, sometimes cold. But it's a mask over an intensity (Scorpio Moon) and a need for recognition (Leo Sun) that you reveal only to those who deserve to truly see you.",
    ]},
    { num:2, name:"Money & Core Values", ruler:"♆ Neptune", icon:"◈", paras:[
      "Pisces in House 2 gives your relationship with money and possessions a deeply non-materialistic quality. It's not that money doesn't matter — it's that your deepest values can't be measured in financial terms. You instinctively know that what truly counts in life can't be counted.",
      "Neptune as ruler reinforces this dimension: the boundaries between 'mine' and 'ours' can be blurry, and you may go through phases where money arrives or disappears in mysterious ways, almost independently of your will. Financial discipline is something you need to build actively.",
      "Your true values are intangible: freedom, depth of connection, authenticity, the search for meaning. What you would genuinely fight for has no market price.",
    ]},
    { num:3, name:"Communication & Thought", ruler:"♂ Mars", icon:"◇", paras:[
      "Aries in House 3 colours your thinking and communication with a direct, sometimes sharp frankness. Your mind goes straight to the point, impatient with detours and hints. When you think something, you say it — and you expect the same frankness in return.",
      "Mars as ruler gives a combative edge in a stimulating sense: you like to debate, challenge ideas, push concepts to their limits. It's not aggression — it's a way of testing the solidity of things and people. An argument that doesn't withstand your questioning doesn't deserve to be defended.",
      "In childhood, you probably learned early to defend your own perspective — against siblings, classmates, or simply an environment that didn't think like you. This independence of thought is a core strength of your identity.",
    ]},
    { num:4, name:"Home, Roots & Family", ruler:"♀ Venus", icon:"◎", paras:[
      "Taurus in House 4 speaks of a deep need for stability in the realm of roots. You need a physical space that is truly yours — beautiful, comfortable, secure. Where you live has real emotional significance. A chaotic environment depletes you.",
      "Saturn is in Taurus in this house — childhood structured by a serious authority figure (often the father), high expectations, and a sense of security built through rigor. Jupiter is also in Gemini in this house, adding a curious and philosophical dimension to your origins: home as a place of learning and exchange.",
      "The productive tension of your chart: the Aquarius Ascendant seeks freedom and change, but your Taurus House 4 needs deep roots and permanence. You are someone who needs solid grounding in order to take flight — not despite it, but because of it.",
    ]},
    { num:5, name:"Creativity, Love & Pleasure", ruler:"☿ Mercury", icon:"✦", paras:[
      "Gemini in House 5 colours your creativity and way of loving with an intellectual lightness that contrasts with the deep intensity of the rest of your chart. In play, in creation, in the beginnings of love — you know how to be light, curious, funny. It's a vital release valve.",
      "In love, you're drawn to quick minds, conversations that never end, people with whom you're never bored. Boredom is your primary romantic terror. A brilliant, intellectually stimulating partner is non-negotiable — but note: it's House 7 (Leo) where the real depth of your partnerships plays out.",
      "This House 5 has no resident planet: a space of pure creative impulse, light and available, that you activate by choice rather than by planetary pressure.",
    ]},
    { num:6, name:"Work, Health & Daily Life", ruler:"☽ Moon", icon:"⊕", paras:[
      "Cancer in House 6 speaks of a deeply emotional relationship to daily work. You need to feel trusted in your professional environment — a human, warm setting where relationships genuinely matter. A cold, competitive or soulless context drains you quickly.",
      "Cancer-ruled health reveals a strong connection between your emotional state and your body. Stress manifests physically — sudden fatigue, digestive issues, dropping immune resistance. Taking care of your body inevitably means taking care of what you feel.",
      "Mars and Mercury are both in Leo in this house — an intense, theatrical work energy that wants to be seen and recognized. You work in waves of total engagement. Mars in Leo sets the pace through passion; Mercury in Leo thinks fast and communicates brilliantly in action. Together they produce a direct and brilliant professional style: you do things with flair, and expect — even unconsciously — that the quality of your work will be noticed.",
    ]},
    { num:7, name:"Partnerships & Key Relations", ruler:"☉ Sun", icon:"⊗", paras:[
      "Leo in House 7 is one of the most remarkable placements in your chart: your natal Sun is in this house. This means your partnerships — romantic above all, but also professional — are a key zone of your vital expression. The other becomes a mirror of your own identity.",
      "You're drawn to partners with presence, charisma, a genuine inner light. Someone dull doesn't stimulate you. But the flip side: you may seek in the other a validation you can't quite give yourself, or compete with a strong partner instead of building with them.",
      "Venus in Virgo in this house points to a partner with whom you seek something well-crafted, attentive, precise in its commitment. Love here isn't just an emotion — it's a practice, a daily care, an attention to detail that speaks louder than grand gestures. With the Leo Sun also in House 7, your great encounters have a structuring effect on who you become. They are not accessories to your life — they are its revealers.",
    ]},
    { num:8, name:"Transformation & The Abyss", ruler:"☿ Mercury", icon:"⬛", paras:[
      "Virgo in House 8 brings an analytical dimension to your deep transformations. Mercury as ruler means you undergo your symbolic deaths with a part of you that observes, dissects, seeks to understand. You don't just cross through — you analyze what is happening inside you.",
      "This is the most developed house in this document. It governs your relationship to loss, to fusion, to sexuality as a sacred act, to inheritance, to mystery. With the Scorpio Moon in direct resonance, it is the most energetically charged zone of your entire chart.",
      "Your life will be marked by deep rebirths — clearly defined before-and-afters. What emerges from each crossing is a more distilled, authentic, powerful version of yourself.",
    ]},
    { num:9, name:"Philosophy, Travel & Meaning", ruler:"♀ Venus", icon:"◐", paras:[
      "Libra in House 9 speaks of a search for meaning centered on balance, justice, and beauty as a principle. Your philosophy of life seeks to reconcile opposites rather than cut between them. You can see multiple sides of the same question with an ease that sometimes prevents you from taking a clear stance.",
      "Your Moon may be in this zone — which would make travel, philosophy and the broadening of perspective a viscerally emotional dimension of your life. You feel most yourself when in motion, when discovering, when your horizon expands. Intellectual immobility is a form of suffocation.",
      "The Libra risk in House 9: remaining eternally between beliefs, seeing all points of view to the point of no longer knowing where you yourself stand. Your search for meaning is sincere — but at some point it demands choosing, not just weighing.",
    ]},
    { num:10, name:"Vocation & Public Image", ruler:"♇ Pluto", icon:"△", paras:[
      "Scorpio in House 10 gives a powerful, magnetic, potentially polarizing public image. People who encounter you professionally don't remain indifferent — you make a strong impression, hard to ignore, sometimes hard to read. You are perceived as someone who knows things others don't.",
      "Your vocation is linked to transformation — of ideas, situations, people. You excel at things that require going where others dare not: depth psychology, investigation, research, domains that involve lifting lids. The Moon here (if present) adds an intense emotional dimension to your public image.",
      "Pluto as ruler indicates your career will likely undergo several professional deaths and rebirths — radical breaks that completely redefine your trajectory. It's not a linear path. It's an ascent through cycles of destruction and reconstruction.",
    ]},
    { num:11, name:"Friendships, Groups & Projects", ruler:"♃ Jupiter", icon:"⊙", paras:[
      "Sagittarius in House 11 speaks of diverse, wide-ranging friendships — often international or philosophical — people from very different horizons who broaden you. You don't accumulate social relationships: you have few close friends, but they are chosen with real discernment.",
      "Pluto in this house (likely) is an intense configuration: your friendships are not trivial. They traverse crises, betrayals, absolute loyalties. A deep friendship with you is for life — until trust is broken, at which point the curtain falls definitively.",
      "Your collective projects naturally have a transformative dimension. You are not built for groups that maintain the status quo — you gravitate toward those seeking to change something deeply, to challenge established systems, to build something radically different.",
    ]},
    { num:12, name:"The Invisible & Inner Life", ruler:"♄ Saturn", icon:"◑", paras:[
      "Capricorn in House 12 speaks of a serious, structured, almost austere inner dimension. What you build in solitude and silence is something very solid — not daydreaming, but a real inner architecture. Saturn as ruler indicates that your greatest hidden resources come from your ability to hold steady against constraints.",
      "Neptune in this house (likely) gently dissolves this Capricornian rigor: a part of you is also very porous to the invisible, to intuitions, to dreams. You may have a very rich spiritual or creative inner life that you barely expose — something that belongs entirely to you.",
      "House 12 is also the site of what you haven't yet made conscious. With Capricorn here, your shadow zones are linked to rigidity, control, the difficulty of releasing structures that no longer serve you. Integration of this house comes through accepting that the dissolution of certain inner constructs is not failure — it's liberation.",
    ]},
  ],
  ru: [
    { num:1, name:"Идентичность и Внешность", ruler:"⛢ Уран", icon:"◉", paras:[
      "Асцендент в Водолее придаёт твоей внешности нечто неопределимое — смесь отстранённости и оригинальности, которая сбивает с толку при первом знакомстве. Ты не вписываешься в рамки. Люди не совсем понимают, что с тобой делать, и именно здесь тебе комфортнее всего.",
      "Исключительная конфигурация: Уран, управитель твоего Асцендента, тоже находится в Водолее и очень близко к нему. Соединение Уран-АСЦ указывает на жизнь вне обычных рельсов — личность, которая развивается через резкие разрывы, отказывается от застывания и невольно нарушает окружающие системы.",
      "То, что ты первым демонстрируешь другим — эта водолейская социальная маска — рационально, слегка отстранённо, иногда холодно. Но это маска, скрывающая интенсивность (Луна в Скорпионе) и потребность в признании (Солнце во Льве), которую ты открываешь лишь тем, кто заслуживает видеть тебя по-настоящему.",
    ]},
    { num:2, name:"Деньги и Ценности", ruler:"♆ Нептун", icon:"◈", paras:[
      "Рыбы во 2-м Доме придают твоему отношению к деньгам и вещам глубоко нематериалистический характер. Дело не в том, что деньги не важны — просто твои истинные ценности не измеряются финансовыми показателями. Ты инстинктивно знаешь, что по-настоящему важное в жизни нельзя подсчитать.",
      "Нептун как управитель усиливает эту тенденцию: границы между «моим» и «нашим» могут быть размытыми, и ты можешь проходить через фазы, когда деньги приходят или исчезают загадочным образом, почти независимо от твоей воли. Финансовая дисциплина — это то, что тебе нужно активно выстраивать.",
      "Твои истинные ценности нематериальны: свобода, глубина связей, подлинность, поиск смысла. То, за что ты действительно стал бы бороться, не имеет рыночной цены.",
    ]},
    { num:3, name:"Общение и Мышление", ruler:"♂ Марс", icon:"◇", paras:[
      "Овен в 3-м Доме окрашивает твоё мышление и общение прямой, порой острой откровенностью. Твой ум идёт прямо к сути, нетерпеливый к обходным путям и недосказанности. Когда ты думаешь что-то, ты это говоришь — и ожидаешь той же прямоты в ответ.",
      "Марс как управитель придаёт твоему уму боевой настрой в стимулирующем смысле: ты любишь дискутировать, оспаривать идеи, доводить концепции до их пределов. Это не агрессия — это способ проверить прочность вещей и людей. Аргумент, не выдерживающий твоих вопросов, не заслуживает защиты.",
      "В детстве ты, вероятно, рано научился отстаивать свою точку зрения — перед братьями и сёстрами, одноклассниками или просто средой, мыслящей иначе. Эта независимость мышления — одна из ключевых сил твоей личности.",
    ]},
    { num:4, name:"Дом, Корни и Семья", ruler:"♀ Венера", icon:"◎", paras:[
      "Телец в 4-м Доме говорит о глубокой потребности в стабильности в сфере корней. Тебе нужно физическое пространство, которое по-настоящему твоё — красивое, уютное, защищённое. Место, где ты живёшь, имеет для тебя реальную эмоциональную значимость. Хаотичная обстановка опустошает тебя.",
      "Сатурн в Тельце в этом доме — детство, структурированное серьёзной фигурой авторитета (чаще всего отцом), высокими ожиданиями и ощущением безопасности, выстроенным в определённой строгости. Юпитер тоже находится в Близнецах в этом доме, добавляя любознательное и философское измерение происхождению: дом как место учёбы и обмена.",
      "Продуктивное напряжение твоей карты: Асцендент в Водолее ищет свободы и перемен, но твой 4-й Дом в Тельце нуждается в глубоких корнях и постоянстве. Ты — тот, кому нужен прочный якорь, чтобы взлететь — не вопреки ему, а благодаря ему.",
    ]},
    { num:5, name:"Творчество, Любовь и Удовольствие", ruler:"☿ Меркурий", icon:"✦", paras:[
      "Близнецы в 5-м Доме окрашивают твоё творчество и способ любить интеллектуальной лёгкостью, контрастирующей с глубокой интенсивностью остальной карты. В игре, в творчестве, в начале влюблённости — ты умеешь быть лёгким, любопытным, весёлым. Это жизненно важный клапан.",
      "В любви тебя привлекают живые умы, бесконечные разговоры, люди, с которыми тебе никогда не скучно. Скука — твой главный романтический страх. Блестящий, интеллектуально стимулирующий партнёр необходим. Но настоящая глубина партнёрств разворачивается в 7-м Доме (Лев).",
      "В этом 5-м Доме нет планет-резидентов: пространство чистого творческого импульса, лёгкое и доступное, которое ты активируешь по выбору, а не под давлением планет.",
    ]},
    { num:6, name:"Работа, Здоровье и Быт", ruler:"☽ Луна", icon:"⊕", paras:[
      "Рак в 6-м Доме говорит о глубоко эмоциональном отношении к повседневной работе. Тебе нужно чувствовать доверие в профессиональной среде — человечную, тёплую атмосферу, где отношения по-настоящему важны. Холодная, конкурентная или бездушная обстановка быстро истощает тебя.",
      "Здоровье под знаком Рака обнаруживает сильную связь между твоим эмоциональным состоянием и телом. Стресс проявляется физически — внезапная усталость, проблемы с пищеварением, снижение иммунитета. Забота о теле неизбежно означает заботу о своих чувствах.",
      "Марс и Меркурий оба находятся во Льве в этом доме — интенсивная, театральная рабочая энергия, которая хочет быть увиденной и признанной. Ты работаешь волнами тотального вовлечения. Марс во Льве задаёт ритм через страсть; Меркурий во Льве думает быстро и блестяще общается в действии. Вместе они дают прямой и блестящий профессиональный стиль: ты делаешь всё с размахом и ждёшь — пусть даже бессознательно — что качество твоей работы будет замечено.",
    ]},
    { num:7, name:"Партнёрства и Ключевые Связи", ruler:"☉ Солнце", icon:"⊗", paras:[
      "Лев в 7-м Доме — одно из самых примечательных положений в твоей карте: твоё натальное Солнце находится в этом доме. Это означает, что партнёрства — прежде всего романтические, но также профессиональные — являются ключевой зоной твоего жизненного выражения. Другой становится зеркалом твоей собственной личности.",
      "Тебя привлекают партнёры с присутствием, харизмой, истинным внутренним светом. Скучный человек тебя не стимулирует. Но обратная сторона: ты можешь искать в другом признание, которое не можешь дать себе сам, или конкурировать с сильным партнёром вместо того, чтобы строить вместе с ним.",
      "Венера в Деве в этом доме указывает на партнёра, с которым ты ищешь что-то хорошо сделанное, внимательное, точное в своей преданности. Любовь здесь — не просто эмоция: это практика, ежедневная забота, внимание к деталям, которое говорит громче громких слов. Солнце во Льве тоже находится в 7-м Доме: твои великие встречи оказывают структурирующее воздействие на то, кем ты становишься. Они не украшение твоей жизни — они её откровение.",
    ]},
    { num:8, name:"Трансформация и Бездна", ruler:"☿ Меркурий", icon:"⬛", paras:[
      "Дева в 8-м Доме привносит аналитическое измерение в твои глубокие трансформации. Меркурий как управитель означает, что ты переживаешь свои символические смерти с частью себя, которая наблюдает, анализирует, стремится понять. Ты не просто проходишь — ты анализируешь, что происходит внутри тебя.",
      "Это наиболее развитый дом в данном документе. Он управляет твоим отношением к потере, слиянию, сексуальности как священному акту, наследству, тайне. С Луной в Скорпионе в прямом резонансе — это наиболее энергетически заряженная зона всей твоей карты.",
      "Твоя жизнь будет отмечена глубокими возрождениями — чёткими «до» и «после». То, что выходит из каждого перехода — более дистиллированная, подлинная, мощная версия тебя самого.",
    ]},
    { num:9, name:"Философия, Путешествия и Смысл", ruler:"♀ Венера", icon:"◐", paras:[
      "Весы в 9-м Доме говорят о поиске смысла, сосредоточенном на равновесии, справедливости и красоте как принципе. Твоя философия жизни стремится примирить противоположности, а не разрубить между ними. Ты можешь видеть несколько сторон одного и того же вопроса с лёгкостью, которая иногда мешает тебе занять чёткую позицию.",
      "Твоя Луна может быть в этой зоне — это сделало бы путешествия, философию и расширение кругозора глубоко эмоциональным измерением твоей жизни. Ты чувствуешь себя наиболее собой в движении, в открытиях, когда твой горизонт расширяется. Интеллектуальная неподвижность — это форма удушья.",
      "Риск Весов в 9-м Доме: оставаться вечно между убеждениями, видеть все точки зрения до такой степени, что перестаёшь понимать, где ты сам. Твой поиск смысла искренен — но в какой-то момент он требует выбора, а не только взвешивания.",
    ]},
    { num:10, name:"Призвание и Публичный Образ", ruler:"♇ Плутон", icon:"△", paras:[
      "Скорпион в 10-м Доме придаёт публичному образу интенсивность, магнетизм и потенциально поляризующий характер. Люди, встречающие тебя в профессиональном контексте, не остаются равнодушными — ты производишь сильное впечатление, которое сложно игнорировать, а порой и расшифровать. Тебя воспринимают как человека, знающего то, чего не знают другие.",
      "Твоё призвание связано с трансформацией — идей, ситуаций, людей. Тебе хорошо даётся то, что требует идти туда, куда другие не решаются: глубинная психология, расследование, исследование, сферы, предполагающие снятие крышек. Луна здесь (если она присутствует) добавляет интенсивное эмоциональное измерение к твоему публичному образу.",
      "Плутон как управитель указывает на то, что твоя карьера, вероятно, пройдёт через несколько профессиональных смертей и возрождений — радикальных разрывов, полностью переопределяющих твою траекторию. Это не линейный путь. Это восхождение через циклы разрушения и восстановления.",
    ]},
    { num:11, name:"Дружба, Группы и Проекты", ruler:"♃ Юпитер", icon:"⊙", paras:[
      "Стрелец в 11-м Доме говорит о разнообразных, широких дружеских связях — часто международных или философских: людях с очень разными горизонтами, которые расширяют тебя. Ты не накапливаешь социальные связи: у тебя мало близких друзей, но они выбраны с подлинной взыскательностью.",
      "Плутон в этом доме (вероятно) — это интенсивная конфигурация: твои дружеские связи не случайны. Они проходят через кризисы, предательства, абсолютную преданность. Глубокая дружба с тобой — на всю жизнь, пока не нарушено доверие, после чего занавес опускается окончательно.",
      "Твои коллективные проекты естественным образом имеют трансформирующее измерение. Ты не создан для групп, поддерживающих статус-кво — ты тяготеешь к тем, кто стремится что-то глубоко изменить, бросить вызов устоявшимся системам, построить нечто радикально иное.",
    ]},
    { num:12, name:"Невидимое и Внутренняя Жизнь", ruler:"♄ Сатурн", icon:"◑", paras:[
      "Козерог в 12-м Доме говорит о серьёзном, структурированном, почти аскетическом внутреннем измерении. То, что ты строишь в одиночестве и тишине, — нечто очень прочное: не мечтания, а настоящая внутренняя архитектура. Сатурн как управитель указывает: твои величайшие скрытые ресурсы исходят из способности держаться под давлением ограничений.",
      "Нептун в этом доме (вероятно) мягко растворяет эту козероговую строгость: часть тебя очень восприимчива к невидимому, к интуиции, к снам. У тебя может быть очень богатая духовная или творческая внутренняя жизнь, которую ты почти не демонстрируешь — нечто, принадлежащее только тебе.",
      "12-й Дом — это также место того, что ты ещё не осознал. С Козерогом здесь твои теневые зоны связаны с жёсткостью, контролем, трудностью отпустить структуры, которые тебе больше не служат. Интеграция этого дома приходит через принятие того, что растворение определённых внутренних конструкций — не поражение, а освобождение.",
    ]},
  ],
};

export interface House8SectionEntry {
  icon: string;
  title: string;
  content: string[];
}

export const HOUSE8_I18N: Record<Lang, House8SectionEntry[]> = {
  fr: [
    { icon:"⬛", title:"Ce qu'est la Maison 8", content:[
      "La Maison 8 est la plus abyssale du zodiaque. Elle gouverne les eaux souterraines de l'existence — là où les choses se transforment, meurent, et renaissent. C'est la maison de Pluton et du Scorpion : la mort symbolique, la fusion totale, le sexe sacré, les héritages, les tabous, et tout ce qui se passe dans l'obscurité.",
      "Elle est souvent mal comprise parce qu'elle touche à ce que la société refuse de regarder en face : la finitude, la dépendance, l'abandon de soi dans l'autre. C'est pourtant l'une des maisons les plus puissantes — celle des grandes transformations et des renaissances profondes.",
    ]},
    { icon:"🌙", title:"La Lune en Scorpion — Une âme de Maison 8", content:[
      "Ta Lune en Scorpion te place naturellement en résonance directe avec les thèmes de la Maison 8, même si aucune planète n'y réside physiquement. Le Scorpion est le signe de la 8e maison par excellence — et y avoir ta Lune natale signifie que ton monde émotionnel entier est structuré selon les lois de cet espace.",
      "Tu ressens les choses avec une profondeur que les autres ne soupçonnent pas. Ce que tu laisses paraître en surface n'est que la partie émergée d'un iceberg émotionnel. Tu traverses des cycles intérieurs invisibles — des phases de contraction intense suivies de renaissances silencieuses.",
      "Ta mémoire émotionnelle est totale et presque physiologique. Une trahison, une perte, une humiliation — ton corps s'en souvient des années après que ta tête ait « pardonné ». Et inversement, une connexion profonde laisse en toi des traces indélébiles que rien n'efface.",
    ]},
    { icon:"🔥", title:"Transformation — Le cœur de ta Maison 8", content:[
      "Tu n'évolues pas progressivement. Tu n'accumules pas de petits changements progressifs vers une version améliorée de toi-même. Tu passes par des ruptures nettes, des morts symboliques, des avant/après clairement délimités dans ta vie. Quelque chose se brise — une relation, une croyance, une identité — et de ces ruines quelque chose de plus fort émerge.",
      "C'est souvent douloureux. Les autres peuvent avoir du mal à te suivre dans ces cycles : tu disparais, tu te refermes, tu traverses quelque chose d'intensément privé, puis tu ressurgis différent. Cette capacité à mourir et à renaître est ta plus grande force vitale — même si elle te coûte cher.",
      "Ta résistance au changement imposé de l'extérieur (typique des configurations fixes Lion/Scorpion/Verseau) ne contredit pas cette transformation : tu changes en profondeur, mais uniquement selon tes propres rythmes intérieurs. Jamais sous pression extérieure. Jamais selon le calendrier des autres.",
    ]},
    { icon:"🔗", title:"L'Union et la Vulnérabilité", content:[
      "La Maison 8 pose toujours la même question fondamentale : est-ce que je laisse l'autre entrer vraiment ? Pour toi, avec une Lune en Scorpion, la fusion totale — émotionnelle, physique, psychique — est à la fois l'aspiration la plus profonde et la terreur la plus viscérale.",
      "Tu as un besoin vital de connaissance totale de l'autre. Pas seulement la surface : les dessous, les zones d'ombre, les parties que l'autre cache. Et en retour, tu protèges jalousement ce que tu ressens à l'intérieur. Paradoxe scorpionne classique : tu veux tout savoir et donner tout, mais tu te dévoiles à compte-gouttes, progressivement, en testant la fiabilité de l'autre.",
      "Le risque : la possessivité, la jalousie comme forme de contrôle, et le repli total quand tu te sens menacé. La clé : apprendre à distinguer la vulnérabilité choisie (qui donne de la puissance) de la vulnérabilité subie (qui génère de la peur).",
    ]},
    { icon:"⚡", title:"Sexualité, Pouvoir et Argent Partagé", content:[
      "La sexualité dans la Maison 8 n'est pas un acte anodin. Pour toi, c'est un acte de révélation, de fusion des identités, qui n'a de sens que dans la profondeur. Le sexe sans connexion émotionnelle te laisse vide, voire perturbé. Tu cherches une forme de dissolution dans l'autre — et c'est précisément ce qui te terrifie aussi.",
      "La Maison 8 gouverne également les ressources partagées — argent commun dans un couple, héritages, investissements à deux, dettes. Tu peux avoir un rapport complexe à la dépendance matérielle envers les autres : besoin de contrôle absolu sur ta propre sécurité financière, ou au contraire, capacité à construire quelque chose de solide avec quelqu'un en qui tu as totalement confiance.",
      "Le pouvoir est un thème central. Tu le perçois instinctivement dans chaque relation : qui détient le pouvoir, comment il s'exerce, comment il circule. Tu peux être magnétiquement attirant pour les autres précisément parce que tu ne cherches pas le pouvoir superficiel.",
    ]},
    { icon:"🌑", title:"Le Mystère, l'Ésotérisme et la Mort", content:[
      "Tu as une attirance naturelle pour ce qui se passe « de l'autre côté » du voile du réel. Non par morbidité, mais parce que tu cherches la vérité là où elle se cache vraiment : en psychologie des profondeurs, en symbolisme, dans la mort comme concept philosophique, dans les dimensions invisibles de l'existence.",
      "Pluton en Sagittaire (ta génération) amplifie cette quête : vous êtes nés pour déstabiliser les grandes certitudes — religieuses, idéologiques, institutionnelles — et chercher un sens plus authentique au-delà des dogmes établis. Pour toi personnellement, cette quête est aussi intérieure : une archéologie de soi-même, un désir de comprendre tes propres abysses.",
      "Tu pourrais être naturellement doué pour la psychologie, l'analyse des motivations cachées, l'investigation, la recherche — tout ce qui implique de creuser sous la surface pour trouver la vérité que les autres ne voient pas.",
    ]},
    { icon:"✦", title:"Ce que la Maison 8 te dit en résumé", content:[
      "Ta vie sera marquée par de grandes transformations — des « morts » et des « renaissances » qui t'amèneront à une version de toi-même de plus en plus distillée, authentique, et profondément puissante. Ce n'est pas un chemin facile. Mais c'est le tien.",
      "Avec un Soleil en Lion qui veut briller au grand jour, une Lune en Scorpion qui habite les profondeurs, et un Ascendant Verseau qui regarde tout cela avec un certain détachement — tu es structurellement fait pour naviguer entre la lumière et l'ombre, entre l'exposition et le secret, entre la puissance affichée et la vulnérabilité cachée.",
      "La clé de ta Maison 8 : apprendre à lâcher sans te perdre, à t'unir sans te fondre, et à traverser l'obscurité en sachant que chaque descente est le début d'une montée.",
    ]},
  ],
  en: [
    { icon:"⬛", title:"What House 8 Is", content:[
      "House 8 is the most abyssal of the zodiac. It governs the underground waters of existence — where things transform, die, and are reborn. It is the house of Pluto and Scorpio: symbolic death, total fusion, sacred sexuality, inheritance, taboos, and everything that happens in darkness.",
      "It is often misunderstood because it touches what society refuses to look at directly: finitude, dependence, the surrender of self into the other. Yet it is one of the most powerful houses — the house of great transformations and deep rebirths.",
    ]},
    { icon:"🌙", title:"Moon in Scorpio — A House 8 Soul", content:[
      "Your Scorpio Moon places you in direct natural resonance with the themes of House 8, even if no planet physically resides there. Scorpio is the sign of the 8th house par excellence — and having your natal Moon there means your entire emotional world is structured according to its laws.",
      "You feel things with a depth others don't suspect. What you show on the surface is only the tip of an emotional iceberg. You go through invisible inner cycles — phases of intense contraction followed by silent rebirths.",
      "Your emotional memory is total and almost physiological. A betrayal, a loss, a humiliation — your body remembers it years after your mind has 'forgiven'. And conversely, a deep connection leaves indelible traces in you that nothing erases.",
    ]},
    { icon:"🔥", title:"Transformation — The Heart of Your House 8", content:[
      "You don't evolve gradually. You don't accumulate small changes toward an improved version of yourself. You go through sharp breaks, symbolic deaths, clearly defined before-and-afters in your life. Something shatters — a relationship, a belief, an identity — and from these ruins something stronger emerges.",
      "It is often painful. Others may struggle to follow you through these cycles: you disappear, you close up, you go through something intensely private, then you resurface different. This capacity to die and be reborn is your greatest vital force — even if it costs you dearly.",
      "Your resistance to externally imposed change (typical of fixed Leo/Scorpio/Aquarius configurations) doesn't contradict this transformation: you change deeply, but only according to your own inner rhythms. Never under outside pressure. Never according to others' schedules.",
    ]},
    { icon:"🔗", title:"Union and Vulnerability", content:[
      "House 8 always asks the same fundamental question: do I let the other truly enter? For you, with a Scorpio Moon, total fusion — emotional, physical, psychic — is both your deepest aspiration and your most visceral terror.",
      "You have a vital need to know the other totally. Not just the surface: the depths, the shadow areas, the parts the other hides. And in return, you jealously protect what you feel inside. Classic Scorpio paradox: you want to know everything and give everything, but you reveal yourself drop by drop, progressively, testing the other's reliability.",
      "The risk: possessiveness, jealousy as a form of control, and total withdrawal when you feel threatened. The key: learning to distinguish chosen vulnerability (which gives power) from suffered vulnerability (which generates fear).",
    ]},
    { icon:"⚡", title:"Sexuality, Power and Shared Resources", content:[
      "Sexuality in House 8 is not a trivial act. For you, it is an act of revelation, a fusion of identities, that only makes sense in depth. Sex without emotional connection leaves you empty, even disturbed. You seek a form of dissolution in the other — and that is precisely what terrifies you too.",
      "House 8 also governs shared resources — joint money in a couple, inheritances, joint investments, debts. You may have a complex relationship with material dependence on others: a need for absolute control over your own financial security, or on the contrary, the ability to build something solid with someone you totally trust.",
      "Power is a central theme. You instinctively perceive it in every relationship: who holds power, how it is exercised, how it flows. You can be magnetically attractive to others precisely because you don't seek superficial power.",
    ]},
    { icon:"🌑", title:"Mystery, Esotericism and Death", content:[
      "You have a natural attraction to what happens 'on the other side' of the veil of reality. Not from morbidity, but because you seek truth where it truly hides: in depth psychology, in symbolism, in death as a philosophical concept, in the invisible dimensions of existence.",
      "Pluto in Sagittarius (your generation) amplifies this quest: you were born to destabilize grand certainties — religious, ideological, institutional — and to seek more authentic meaning beyond established dogmas. For you personally, this quest is also inward: an archaeology of the self, a desire to understand your own abysses.",
      "You may be naturally gifted for psychology, the analysis of hidden motivations, investigation, research — anything that involves digging beneath the surface to find the truth others don't see.",
    ]},
    { icon:"✦", title:"What House 8 Tells You in Summary", content:[
      "Your life will be marked by great transformations — 'deaths' and 'rebirths' that will bring you to an ever more distilled, authentic, and deeply powerful version of yourself. It's not an easy path. But it's yours.",
      "With a Leo Sun that wants to shine in the open, a Scorpio Moon that inhabits the depths, and an Aquarius Ascendant that observes it all with a certain detachment — you are structurally built to navigate between light and shadow, between exposure and secret, between displayed power and hidden vulnerability.",
      "The key to your House 8: learning to let go without losing yourself, to unite without dissolving, and to cross the darkness knowing that every descent is the beginning of an ascent.",
    ]},
  ],
  ru: [
    { icon:"⬛", title:"Что такое 8-й Дом", content:[
      "8-й Дом — самый бездонный в зодиаке. Он управляет подземными водами существования — там, где вещи трансформируются, умирают и возрождаются. Это дом Плутона и Скорпиона: символическая смерть, тотальное слияние, священная сексуальность, наследство, табу и всё, что происходит в темноте.",
      "Его часто неправильно понимают, потому что он касается того, что общество отказывается рассматривать напрямую: конечности, зависимости, растворения себя в другом. Но это один из самых мощных домов — дом великих трансформаций и глубоких возрождений.",
    ]},
    { icon:"🌙", title:"Луна в Скорпионе — Душа 8-го Дома", content:[
      "Твоя Луна в Скорпионе естественно помещает тебя в прямой резонанс с темами 8-го Дома, даже если ни одна планета физически не обитает в нём. Скорпион — знак 8-го дома по преимуществу, и наличие твоей натальной Луны здесь означает, что весь твой эмоциональный мир структурирован по законам этого пространства.",
      "Ты чувствуешь вещи с глубиной, которую другие не подозревают. То, что ты демонстрируешь на поверхности, — лишь верхушка эмоционального айсберга. Ты проходишь через невидимые внутренние циклы — фазы интенсивного сжатия, за которыми следуют тихие возрождения.",
      "Твоя эмоциональная память тотальна и почти физиологична. Предательство, потеря, унижение — твоё тело помнит их спустя годы после того, как разум «простил». И наоборот, глубокая связь оставляет в тебе неизгладимые следы, которые ничто не стирает.",
    ]},
    { icon:"🔥", title:"Трансформация — Сердце твоего 8-го Дома", content:[
      "Ты не развиваешься постепенно. Ты не накапливаешь маленькие изменения в сторону улучшенной версии себя. Ты проходишь через резкие разрывы, символические смерти, чёткие «до» и «после» в своей жизни. Что-то разрушается — отношения, убеждение, личность — и из этих руин возникает нечто более сильное.",
      "Это часто болезненно. Другим может быть трудно следовать за тобой в этих циклах: ты исчезаешь, закрываешься, переживаешь что-то глубоко личное, а затем возникаешь другим. Эта способность умирать и возрождаться — твоя величайшая жизненная сила, даже если она обходится дорогой ценой.",
      "Твоё сопротивление переменам, навязанным извне (типичное для фиксированных конфигураций Лев/Скорпион/Водолей), не противоречит этой трансформации: ты меняешься глубоко, но только по своим собственным внутренним ритмам. Никогда под внешним давлением. Никогда по чужому расписанию.",
    ]},
    { icon:"🔗", title:"Союз и Уязвимость", content:[
      "8-й Дом всегда задаёт один и тот же фундаментальный вопрос: позволю ли я другому войти по-настоящему? Для тебя, с Луной в Скорпионе, тотальное слияние — эмоциональное, физическое, психическое — одновременно является твоим глубочайшим стремлением и самым глубоким страхом.",
      "Тебе жизненно необходимо знать другого полностью. Не только поверхность: глубины, теневые зоны, части, которые другой скрывает. И в ответ ты ревностно защищаешь то, что чувствуешь внутри. Классический скорпионский парадокс: ты хочешь знать всё и отдавать всё, но раскрываешься по капле, постепенно, проверяя надёжность другого.",
      "Риск: собственничество, ревность как форма контроля и полное отступление, когда чувствуешь угрозу. Ключ: научиться различать выбранную уязвимость (которая даёт силу) от вынужденной уязвимости (которая порождает страх).",
    ]},
    { icon:"⚡", title:"Сексуальность, Власть и Общие Ресурсы", content:[
      "Сексуальность в 8-м Доме — не тривиальный акт. Для тебя это акт откровения, слияния личностей, который имеет смысл только в глубине. Секс без эмоциональной связи оставляет тебя пустым, даже расстроенным. Ты ищешь форму растворения в другом — и именно это тебя также и ужасает.",
      "8-й Дом также управляет общими ресурсами — совместными деньгами в паре, наследством, совместными инвестициями, долгами. У тебя может быть сложное отношение к материальной зависимости от других: потребность в абсолютном контроле над собственной финансовой безопасностью или, напротив, способность строить что-то прочное с тем, кому ты полностью доверяешь.",
      "Власть — это центральная тема. Ты инстинктивно воспринимаешь её в каждых отношениях: кто держит власть, как она осуществляется, как циркулирует. Ты можешь быть магнетически привлекательным для других именно потому, что не ищешь поверхностной власти.",
    ]},
    { icon:"🌑", title:"Тайна, Эзотеризм и Смерть", content:[
      "У тебя есть естественное притяжение к тому, что происходит «по ту сторону» завесы реальности. Не из мрачности, а потому что ты ищешь истину там, где она по-настоящему скрывается: в глубинной психологии, в символизме, в смерти как философской концепции, в невидимых измерениях существования.",
      "Плутон в Стрельце (твоё поколение) усиливает этот поиск: вы рождены, чтобы дестабилизировать великие уверенности — религиозные, идеологические, институциональные — и искать более подлинный смысл за пределами установленных догм. Для тебя лично этот поиск также направлен внутрь: это археология себя, желание понять собственные бездны.",
      "Ты можешь быть природно одарён для психологии, анализа скрытых мотиваций, расследования, исследования — всего, что предполагает копание под поверхностью в поисках истины, которую другие не видят.",
    ]},
    { icon:"✦", title:"Что 8-й Дом говорит тебе — коротко", content:[
      "Твоя жизнь будет отмечена великими трансформациями — «смертями» и «возрождениями», которые приведут тебя к всё более дистиллированной, подлинной и глубоко мощной версии себя. Это нелёгкий путь. Но это твой путь.",
      "С Солнцем во Льве, стремящимся сиять на виду у всех, Луной в Скорпионе, обитающей в глубинах, и Асцендентом в Водолее, наблюдающим за всем этим с определённой отстранённостью — ты структурно создан для навигации между светом и тенью, между раскрытостью и тайной, между явной силой и скрытой уязвимостью.",
      "Ключ к твоему 8-му Дому: научиться отпускать, не теряя себя, соединяться, не растворяясь, и пересекать темноту, зная, что каждый спуск — это начало подъёма.",
    ]},
  ],
};
