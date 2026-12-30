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
    dateInfo: "18 AVRIL 1994 · 09h30 EEST · LÉPEL",
    labels: { sun:"SOLEIL", moon:"LUNE", asc:"ASCENDANT", mc:"M.DU CIEL" },
    tabs: { wheel:"THÈME NATAL", planets:"PLANÈTES", houses:"12 MAISONS", house8:"MAISON X" },
    tableHeaders: ["Astre","Signe","Degré","Maison","Élément","Modalité"],
    ascendantLabel: "Ascendant",
    mcLabel: "Milieu du Ciel",
    wheelFooter: {
      houses: "Système de maisons :", housesVal: "Maisons égales (30° par maison depuis l'Ascendant)",
      location: "Lieu :", locationVal: "Lépel 54°53'N 28°42'E",
      utTime: "Heure UT :", utTimeVal: "06h30 (EEST −3h)",
      algo: "Algorithmes :", algoVal: "Jean Meeus (Soleil, Lune, ASC/MC) · astronomy-engine (planètes géocentriques)",
    },
    housesHeader: { sub:"SYSTÈME DE MAISONS ÉGALES", title:"Les Douze Maisons · Ascendant Cancer", click:"Cliquer sur une maison pour lire son interprétation" },
    house8Header: { sub:"INTERPRÉTATION APPROFONDIE", title:"Maison X — Vocation Bélier", subtitle:"Soleil · Mercure · Feu Cardinal" },
    planetBanner: "PLANÈTES EN MAISON 10",
    inSign: "en",
    h8SeeTab: "→ Voir l'onglet « MAISON X » pour l'interprétation complète en 7 sections.",
    ruler: "Maître",
    planetsPresent: "Planètes présentes",
    none: "aucune",
  },
  en: {
    chartTitle: "NATAL CHART",
    dateInfo: "APRIL 18, 1994 · 9:30 AM EEST · LYEPYEL",
    labels: { sun:"SUN", moon:"MOON", asc:"ASCENDANT", mc:"MIDHEAVEN" },
    tabs: { wheel:"NATAL CHART", planets:"PLANETS", houses:"12 HOUSES", house8:"HOUSE X" },
    tableHeaders: ["Body","Sign","Degree","House","Element","Modality"],
    ascendantLabel: "Ascendant",
    mcLabel: "Midheaven",
    wheelFooter: {
      houses: "House system:", housesVal: "Equal houses (30° per house from the Ascendant)",
      location: "Location:", locationVal: "Lyepyel 54°53'N 28°42'E",
      utTime: "UT Time:", utTimeVal: "06:30 (EEST −3h)",
      algo: "Algorithms:", algoVal: "Jean Meeus (Sun, Moon, ASC/MC) · astronomy-engine (geocentric planets)",
    },
    housesHeader: { sub:"EQUAL HOUSE SYSTEM", title:"The Twelve Houses · Cancer Ascendant", click:"Click a house to read its interpretation" },
    house8Header: { sub:"DETAILED INTERPRETATION", title:"House X — Aries Vocation", subtitle:"Sun · Mercury · Cardinal Fire" },
    planetBanner: "PLANETS IN HOUSE 10",
    inSign: "in",
    h8SeeTab: "→ See the \"HOUSE X\" tab for the full 7-section interpretation.",
    ruler: "Ruler",
    planetsPresent: "Planets present",
    none: "none",
  },
  ru: {
    chartTitle: "НАТАЛЬНАЯ КАРТА",
    dateInfo: "18 АПРЕЛЯ 1994 · 09:30 EEST · ЛЕПЕЛЬ",
    labels: { sun:"СОЛНЦЕ", moon:"ЛУНА", asc:"АСЦЕНДЕНТ", mc:"МС" },
    tabs: { wheel:"НАТАЛЬНАЯ КАРТА", planets:"ПЛАНЕТЫ", houses:"12 ДОМОВ", house8:"ДОМ X" },
    tableHeaders: ["Тело","Знак","Градус","Дом","Стихия","Модальность"],
    ascendantLabel: "Асцендент",
    mcLabel: "Середина Неба",
    wheelFooter: {
      houses: "Система домов:", housesVal: "Равные дома (30° на дом от Асцендента)",
      location: "Место:", locationVal: "Лепель 54°53'с.ш. 28°42'в.д.",
      utTime: "Время UT:", utTimeVal: "06:30 (EEST −3ч)",
      algo: "Алгоритмы:", algoVal: "Жан Меус (Солнце, Луна, АСЦ/МС) · astronomy-engine (геоцентрические планеты)",
    },
    housesHeader: { sub:"СИСТЕМА РАВНЫХ ДОМОВ", title:"Двенадцать Домов · Асцендент Рак", click:"Нажмите на дом, чтобы прочитать интерпретацию" },
    house8Header: { sub:"ДЕТАЛЬНАЯ ИНТЕРПРЕТАЦИЯ", title:"Дом X — Призвание Овна", subtitle:"Солнце · Меркурий · Кардинальный Огонь" },
    planetBanner: "ПЛАНЕТЫ В 10-М ДОМЕ",
    inSign: "в",
    h8SeeTab: "→ Перейдите во вкладку «ДОМ X» для полной интерпретации в 7 разделах.",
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
    { num:1, name:"Identité & Apparence", ruler:"☽ Lune (Cancer M1)", icon:"◉", paras:[
      "L'Ascendant Cancer est l'une des signatures les plus sensibles et réceptives du zodiaque. Ce que tu montres en premier aux autres n'est pas un masque — c'est une peau. Tu ressens l'environnement avant de le penser. Les ambiances, les tensions non-dites, les états émotionnels des autres t'atteignent directement.",
      "Configuration rare : ta Lune, maîtresse du Cancer et donc régente de ton Ascendant, est elle-même en Cancer dans cette Maison 1. C'est une double mise en valeur de la Lune — dans son domicile, dans la maison de l'identité. Ton monde intérieur se lit sur ton visage. Tu n'as pas de poker face face à ce qui compte vraiment.",
      "La première impression que tu laisses : quelqu'un de doux, intuitif, profond — quelqu'un qui vous regarde vraiment. Mais derrière cette douceur, une résistance intérieure très solide. Le Cancer protège ce qu'il aime avec une ténacité que peu soupçonnent.",
    ]},
    { num:2, name:"Argent & Valeurs Profondes", ruler:"☉ Soleil (Bélier M10)", icon:"◈", paras:[
      "La Maison 2 en Lion dit que ta valeur profonde est liée à l'expression, à la créativité, à la confiance en toi-même. Ce que tu possèdes doit avoir de l'éclat — pas nécessairement de la richesse, mais de la signification. Tu n'accumules pas par peur. Tu investis par fierté.",
      "Le Soleil, maître de ce signe, est en Maison 10 — ta sécurité matérielle passe donc par ta vocation. Quand tu es dans ta voie professionnelle, les ressources suivent. Quand tu travailles en dehors de ce qui t'anime, l'argent devient une source d'anxiété plutôt que de liberté.",
    ]},
    { num:3, name:"Communication & Pensée", ruler:"☿ Mercure (Bélier M10)", icon:"◇", paras:[
      "Vierge en Maison 3 indique un esprit analytique, précis dans ses mots. Tu choisis tes formulations avec soin — tu n'aimes pas le flou, les approximations, les mots qui ne disent pas exactement ce qu'ils veulent dire.",
      "Mercure, maître du signe, est en Bélier Maison 10 — donc ta pensée analytique est servie par un moteur rapide et direct. Tu analyses, mais tu ne t'éternises pas. Ta communication a une précision au service de l'efficacité, pas de la perfection pour elle-même.",
    ]},
    { num:4, name:"Foyer, Racines & Famille", ruler:"♀ Vénus (Taureau M11)", icon:"◎", paras:[
      "La Maison 4 en Balance parle d'un foyer imaginé harmonieux, équilibré, beau. Tu as besoin d'un espace de vie qui soit un refuge de qualité — visuellement soigné, socialement paisible. Les conflits domestiques te coûtent plus qu'ils ne semblent le faire.",
      "Vénus, sa régente, est en Taureau Maison 11 — les racines profondes sont nourries par la fidélité à un cercle de proches bien choisis. Ta notion de foyer est moins géographique qu'humaine : là où sont tes gens, là sont tes racines.",
    ]},
    { num:5, name:"Créativité, Amour & Plaisir", ruler:"♂ Mars (Bélier M9) · ♇ Pluton (Scorpion M5)", icon:"✦", paras:[
      "Jupiter et Pluton occupent la Maison 5 en Scorpion — la créativité est intense, les passions profondes, les amours potentiellement transformatrices. Tu ne vis pas les choses à moitié. Ce que tu ressens dans la sphère du plaisir et de l'amour a quelque chose d'absolu.",
      "Pluton en domicile ici (Scorpion M5) : la création artistique ou sensible est liée à des processus de mort et de renaissance. Ce que tu produits — quand tu te laisses aller — vient de quelque chose de profond, pas de décoratif. Jupiter amplifie tout cela en grandeur.",
    ]},
    { num:6, name:"Travail, Santé & Quotidien", ruler:"♃ Jupiter (Scorpion M5)", icon:"⊕", paras:[
      "Sagittaire en Maison 6 appelle un service qui a du sens. Le travail quotidien doit s'inscrire dans quelque chose de plus grand que lui-même — une mission, une philosophie, une direction. Sans cela, le quotidien te vide.",
      "Jupiter, maître du signe, est en Scorpion Maison 5 — l'élan de ta journée est alimenté par une passion profonde, presque obsessionnelle. Quand tu travailles sur ce qui t'enflamme vraiment, ton énergie quotidienne est quasi-inépuisable. La santé suit la même règle : le sens est un remède.",
    ]},
    { num:7, name:"Partenariats & Relations Clés", ruler:"♄ Saturne (Poissons M9)", icon:"⊗", paras:[
      "Uranus et Neptune habitent la Maison 7 en Capricorne — tes partenariats significatifs sont à la fois structurés et déstabilisants, profondément rêvés et parfois ébranlants. Tu attires des partenaires qui ont quelque chose d'atypique, d'idéaliste, ou qui incarnent une vision.",
      "Saturne, maître du signe, est en Poissons M9 — les engagements durables ont une dimension spirituelle ou philosophique. Tu ne t'engages pas légèrement. Et quand tu t'engages, c'est sérieux, à long terme, traversé d'une profondeur silencieuse que tu ne montres pas d'emblée.",
    ]},
    { num:8, name:"Transformation & Ressources Partagées", ruler:"⛢ Uranus (Capricorne M7) · ♄ Saturne (Poissons M9)", icon:"⬛", paras:[
      "La Maison 8 en Verseau suggère une approche collective, humaniste et parfois détachée des thèmes de transformation et de ressources partagées. Uranus, maître du signe, est en Capricorne M7 — les changements profonds de ta vie arrivent souvent à travers les partenariats. L'autre est un déclencheur de ta propre métamorphose.",
      "Les transitions majeures de vie ont souvent un caractère soudain, décisif — quelque chose bascule et rien n'est plus comme avant. Ce n'est pas de la tragédie. C'est ton mode de renouvellement. Verseau ici donne une capacité à observer ses propres crises avec une certaine distance analytique.",
    ]},
    { num:9, name:"Philosophie, Voyage & Sens", ruler:"♆ Neptune (Capricorne M7) · ♃ Jupiter (Scorpion M5)", icon:"◐", paras:[
      "Mars et Saturne occupent la Maison 9 en Poissons — la quête philosophique est à la fois ardente et disciplinée. Tu cherches un sens qui tienne, pas un idéal fragile. Mars en Bélier dans cette maison indique une énergie spirituelle combative : tu défends tes convictions, tu les mets à l'épreuve.",
      "Neptune maître du signe, en Capricorne M7 — ta vision du monde est formée en partie par tes rencontres significatives. Les voyages, réels ou intérieurs, ne sont pas des loisirs : ce sont des étapes de formation. Ce que tu découvres au loin te restructure en profondeur.",
    ]},
    { num:10, name:"Vocation & Image Publique", ruler:"♂ Mars (Bélier M9)", icon:"△", paras:[
      "Le Soleil et Mercure sont en Maison 10 en Bélier — ta vocation est pionnière, directe, tournée vers l'initiative. Tu n'es pas fait pour suivre — tu es fait pour ouvrir. L'image publique que tu projettes a quelque chose de décidé, de volontaire, de difficile à ignorer.",
      "Mars, maître du Bélier, est en Maison 9 — l'énergie professionnelle est guidée par une vision plus grande que le seul pragmatisme. Ta trajectoire de vie publique est alimentée par une conviction ou une philosophie qui lui donne du sens. Quand cette boussole est claire, l'action suit naturellement.",
      "C'est la maison développée en détail dans l'onglet MAISON X. Elle mérite un regard approfondi.",
    ]},
    { num:11, name:"Amitiés, Groupes & Projets", ruler:"♀ Vénus (Taureau M11)", icon:"⊙", paras:[
      "Vénus en Taureau dans sa propre Maison 11 — les amis sont fidèles, les valeurs partagées sont concrètes et durables. Tu ne changes pas d'amis comme de saison. Les liens que tu construis sont solides, sensoriellement riches, enracinés dans la confiance au long cours.",
      "Les projets collectifs ont une dimension artistique, sensorielle ou axée sur le beau et le concret. Tu n'es pas attiré par les révolutions abstraites. Tu préfères construire quelque chose de tangible, de beau, qui dure — avec des gens que tu choisis avec soin.",
    ]},
    { num:12, name:"L'Invisible & la Vie Intérieure", ruler:"☿ Mercure (Bélier M10)", icon:"◑", paras:[
      "Gémeaux en Maison 12 évoque des épreuves liées à la dualité, à la dispersion ou aux deux voix intérieures qui parfois se contredisent. Ta vie intérieure est peuplée d'idées, de récits multiples, de conversations avec toi-même.",
      "Mercure, maître du signe, est en Bélier M10 — ce qui travaille dans tes silences les plus profonds finit souvent par s'exprimer dans ta vie publique et professionnelle. L'intégration de la Maison 12 passe par accepter la multiplicité de ta pensée au lieu de chercher une vérité unique et close.",
    ]},
  ],
  en: [
    { num:1, name:"Identity & Appearance", ruler:"☽ Moon (Cancer H1)", icon:"◉", paras:[
      "The Cancer Ascendant is one of the most sensitive and receptive signatures in the zodiac. What you first show others is not a mask — it is skin. You feel the environment before you think it. Atmospheres, unspoken tensions, the emotional states of others reach you directly.",
      "Rare configuration: the Moon, ruler of Cancer and therefore ruler of your Ascendant, is itself in Cancer in this 1st House. A double emphasis on the Moon — in its domicile, in the house of identity. Your inner world shows on your face. You have no poker face for what truly matters.",
      "The first impression you leave: someone gentle, intuitive, deep — someone who truly looks at you. But behind that gentleness lies a very solid inner resistance. Cancer protects what it loves with a tenacity few suspect.",
    ]},
    { num:2, name:"Money & Core Values", ruler:"☉ Sun (Aries H10)", icon:"◈", paras:[
      "Leo in the 2nd House says your deep value is tied to expression, creativity, and self-confidence. What you possess should have brilliance — not necessarily wealth, but meaning. You don't accumulate out of fear. You invest out of pride.",
      "The Sun, ruler of this sign, is in House 10 — your material security comes through your vocation. When you're on your true professional path, resources follow. When you work outside what animates you, money becomes a source of anxiety rather than freedom.",
    ]},
    { num:3, name:"Communication & Thinking", ruler:"☿ Mercury (Aries H10)", icon:"◇", paras:[
      "Virgo in the 3rd House indicates an analytical mind, precise with words. You choose your formulations carefully — you dislike vagueness, approximations, words that don't say exactly what they mean.",
      "Mercury, ruler of the sign, is in Aries House 10 — your analytical mind is served by a fast, direct engine. You analyze, but you don't linger. Your communication has a precision in service of efficiency, not perfection for its own sake.",
    ]},
    { num:4, name:"Home, Roots & Family", ruler:"♀ Venus (Taurus H11)", icon:"◎", paras:[
      "Libra in the 4th House speaks of a home imagined harmonious, balanced, beautiful. You need a living space that is a quality refuge — visually refined, socially peaceful. Domestic conflicts cost you more than they appear to.",
      "Venus, its ruler, is in Taurus House 11 — your deep roots are nourished by loyalty to a carefully chosen circle of close ones. Your notion of home is less geographical than human: where your people are, there are your roots.",
    ]},
    { num:5, name:"Creativity, Love & Pleasure", ruler:"♂ Mars (Aries H9) · ♇ Pluto (Scorpio H5)", icon:"✦", paras:[
      "Jupiter and Pluto occupy the 5th House in Scorpio — creativity is intense, passions are deep, loves potentially transformative. You don't experience things by halves. What you feel in the sphere of pleasure and love has something absolute about it.",
      "Pluto at home here (Scorpio H5): artistic or creative expression is linked to processes of death and rebirth. What you produce — when you let yourself go — comes from something deep, not decorative. Jupiter amplifies all of this into grandeur.",
    ]},
    { num:6, name:"Work, Health & Daily Life", ruler:"♃ Jupiter (Scorpio H5)", icon:"⊕", paras:[
      "Sagittarius in the 6th House calls for service that has meaning. Daily work must be part of something larger than itself — a mission, a philosophy, a direction. Without that, the daily routine depletes you.",
      "Jupiter, ruler of the sign, is in Scorpio House 5 — the momentum of your day is fueled by deep, almost obsessional passion. When you work on what truly ignites you, your daily energy is nearly inexhaustible. Health follows the same rule: meaning is a remedy.",
    ]},
    { num:7, name:"Partnerships & Key Relationships", ruler:"♄ Saturn (Pisces H9)", icon:"⊗", paras:[
      "Uranus and Neptune occupy the 7th House in Capricorn — your significant partnerships are both structured and destabilizing, deeply dreamed and sometimes unsettling. You attract partners who have something atypical, idealistic, or who embody a vision.",
      "Saturn, ruler of the sign, is in Pisces H9 — lasting commitments have a spiritual or philosophical dimension. You don't commit lightly. And when you do commit, it's serious, long-term, traversed by a silent depth you don't show at first.",
    ]},
    { num:8, name:"Transformation & Shared Resources", ruler:"⛢ Uranus (Capricorn H7) · ♄ Saturn (Pisces H9)", icon:"⬛", paras:[
      "Aquarius in the 8th House suggests a collective, humanistic and sometimes detached approach to themes of transformation and shared resources. Uranus, ruler of the sign, is in Capricorn H7 — the deep changes in your life often arrive through partnerships. The other is a trigger for your own metamorphosis.",
      "Major life transitions often have a sudden, decisive quality — something shifts and nothing is the same afterward. This is not tragedy. It is your mode of renewal. Aquarius here gives a capacity to observe your own crises with a certain analytical distance.",
    ]},
    { num:9, name:"Philosophy, Travel & Meaning", ruler:"♆ Neptune (Capricorn H7) · ♃ Jupiter (Scorpio H5)", icon:"◐", paras:[
      "Mars and Saturn occupy the 9th House in Pisces — the philosophical quest is both ardent and disciplined. You seek meaning that holds, not a fragile ideal. Mars in Aries in this house indicates a combative spiritual energy: you defend your convictions, you put them to the test.",
      "Neptune, ruler of the sign, in Capricorn H7 — your worldview is partly shaped by your significant encounters. Journeys, real or inner, are not leisure: they are stages of formation. What you discover far away restructures you deeply.",
    ]},
    { num:10, name:"Vocation & Public Image", ruler:"♂ Mars (Aries H9)", icon:"△", paras:[
      "The Sun and Mercury are in House 10 in Aries — your vocation is pioneering, direct, oriented toward initiative. You are not made to follow — you are made to open. The public image you project has something decided, willful, difficult to ignore.",
      "Mars, ruler of Aries, is in House 9 — your professional energy is guided by a vision greater than pragmatism alone. Your public trajectory is fueled by a conviction or philosophy that gives it meaning. When that compass is clear, action follows naturally.",
      "This is the house developed in detail in the HOUSE X tab. It deserves a close look.",
    ]},
    { num:11, name:"Friendships, Groups & Projects", ruler:"♀ Venus (Taurus H11)", icon:"⊙", paras:[
      "Venus in Taurus in its own 11th House — friends are loyal, shared values are concrete and lasting. You don't change friends with the seasons. The bonds you build are solid, sensorially rich, rooted in long-term trust.",
      "Collective projects have an artistic, sensory or beauty-oriented dimension. You are not drawn to abstract revolutions. You prefer building something tangible, beautiful, lasting — with people you choose carefully.",
    ]},
    { num:12, name:"The Invisible & Inner Life", ruler:"☿ Mercury (Aries H10)", icon:"◑", paras:[
      "Gemini in the 12th House evokes trials linked to duality, dispersion, or two inner voices that sometimes contradict each other. Your inner life is populated by ideas, multiple narratives, conversations with yourself.",
      "Mercury, ruler of the sign, is in Aries H10 — what works in your deepest silences often ends up expressing itself in your public and professional life. Integrating the 12th House means accepting the multiplicity of your thinking instead of seeking a single, closed truth.",
    ]},
  ],
  ru: [
    { num:1, name:"Идентичность и внешность", ruler:"☽ Луна (Рак Д1)", icon:"◉", paras:[
      "Асцендент в Раке — одна из самых чувствительных и восприимчивых сигнатур зодиака. То, что ты первым показываешь другим, — не маска, а кожа. Ты чувствуешь окружение прежде, чем осмысляешь его. Атмосфера, невысказанные напряжения, эмоциональные состояния других достигают тебя напрямую.",
      "Редкая конфигурация: Луна, управительница Рака и, следовательно, управительница твоего Асцендента, сама находится в Раке в 1-м Доме. Двойной акцент на Луне — в её домициле, в доме идентичности. Твой внутренний мир читается на твоём лице. У тебя нет покерного лица там, где речь идёт о том, что действительно важно.",
      "Первое впечатление, которое ты производишь: кто-то мягкий, интуитивный, глубокий — кто-то, кто по-настоящему смотрит на тебя. Но за этой мягкостью скрывается очень твёрдое внутреннее сопротивление. Рак защищает то, что любит, с упорством, которое мало кто подозревает.",
    ]},
    { num:2, name:"Деньги и глубинные ценности", ruler:"☉ Солнце (Овен Д10)", icon:"◈", paras:[
      "Лев во 2-м Доме говорит о том, что твоя глубинная ценность связана с самовыражением, творчеством и уверенностью в себе. То, чем ты владеешь, должно иметь блеск — не обязательно богатство, но значимость. Ты не накапливаешь из страха. Ты инвестируешь из гордости.",
      "Солнце, управитель знака, находится в 10-м Доме — твоя материальная безопасность приходит через призвание. Когда ты на своём профессиональном пути, ресурсы следуют. Когда ты работаешь вне того, что тебя вдохновляет, деньги становятся источником тревоги, а не свободы.",
    ]},
    { num:3, name:"Общение и мышление", ruler:"☿ Меркурий (Овен Д10)", icon:"◇", paras:[
      "Дева в 3-м Доме указывает на аналитический ум, точный в словах. Ты тщательно выбираешь формулировки — не любишь расплывчатости, приблизительности, слов, которые не говорят именно то, что должны.",
      "Меркурий, управитель знака, находится в Овне в 10-м Доме — твой аналитический ум обслуживается быстрым и прямым мотором. Ты анализируешь, но не затягиваешь. Твоё общение обладает точностью на службе эффективности, а не совершенства ради совершенства.",
    ]},
    { num:4, name:"Дом, корни и семья", ruler:"♀ Венера (Телец Д11)", icon:"◎", paras:[
      "Весы в 4-м Доме говорят о доме, который видится гармоничным, сбалансированным, красивым. Тебе нужно жилое пространство, которое было бы качественным убежищем — визуально ухоженным, социально спокойным. Домашние конфликты стоят тебе дороже, чем кажется.",
      "Венера, его управительница, находится в Тельце в 11-м Доме — твои глубокие корни питаются верностью тщательно выбранному кругу близких. Твоё понятие дома — не столько географическое, сколько человеческое: где твои люди, там и твои корни.",
    ]},
    { num:5, name:"Творчество, любовь и удовольствие", ruler:"♂ Марс (Овен Д9) · ♇ Плутон (Скорпион Д5)", icon:"✦", paras:[
      "Юпитер и Плутон занимают 5-й Дом в Скорпионе — творчество интенсивно, страсти глубоки, любови потенциально трансформирующие. Ты не переживаешь вещи наполовину. То, что ты чувствуешь в сфере удовольствия и любви, имеет нечто абсолютное.",
      "Плутон дома здесь (Скорпион Д5): художественное или чувственное творчество связано с процессами смерти и возрождения. То, что ты производишь — когда позволяешь себе отпустить — приходит из глубины, а не из декоративного. Юпитер усиливает всё это до грандиозности.",
    ]},
    { num:6, name:"Работа, здоровье и повседневность", ruler:"♃ Юпитер (Скорпион Д5)", icon:"⊕", paras:[
      "Стрелец в 6-м Доме призывает к служению, которое имеет смысл. Ежедневная работа должна быть частью чего-то большего, чем она сама — миссии, философии, направления. Без этого рутина тебя истощает.",
      "Юпитер, управитель знака, находится в Скорпионе в 5-м Доме — движущая сила твоего дня питается глубокой, почти навязчивой страстью. Когда ты работаешь над тем, что по-настоящему тебя воспламеняет, твоя ежедневная энергия почти неисчерпаема. Здоровье следует тому же правилу: смысл — это лекарство.",
    ]},
    { num:7, name:"Партнёрства и ключевые отношения", ruler:"♄ Сатурн (Рыбы Д9)", icon:"⊗", paras:[
      "Уран и Нептун занимают 7-й Дом в Козероге — твои значимые партнёрства одновременно структурированы и дестабилизирующие, глубоко желанны и порой сотрясающие. Ты притягиваешь партнёров, которые имеют что-то нетипичное, идеалистическое или воплощающее видение.",
      "Сатурн, управитель знака, в Рыбах Д9 — прочные обязательства имеют духовное или философское измерение. Ты не обязываешься легко. И когда обязываешься — это серьёзно, надолго, пронизано молчаливой глубиной, которую ты не показываешь с первого взгляда.",
    ]},
    { num:8, name:"Трансформация и общие ресурсы", ruler:"⛢ Уран (Козерог Д7) · ♄ Сатурн (Рыбы Д9)", icon:"⬛", paras:[
      "Водолей в 8-м Доме предполагает коллективный, гуманистический и порой отстранённый подход к темам трансформации и общих ресурсов. Уран, управитель знака, в Козероге Д7 — глубокие изменения в твоей жизни часто приходят через партнёрства. Другой является триггером твоей собственной метаморфозы.",
      "Крупные жизненные переходы часто имеют внезапный, решительный характер — что-то переворачивается, и всё перестаёт быть прежним. Это не трагедия. Это твой способ обновления. Водолей здесь даёт способность наблюдать собственные кризисы с определённой аналитической дистанцией.",
    ]},
    { num:9, name:"Философия, путешествия и смысл", ruler:"♆ Нептун (Козерог Д7) · ♃ Юпитер (Скорпион Д5)", icon:"◐", paras:[
      "Марс и Сатурн занимают 9-й Дом в Рыбах — философский поиск одновременно пылкий и дисциплинированный. Ты ищешь смысл, который держится, а не хрупкий идеал. Марс в Овне в этом доме указывает на боевую духовную энергию: ты отстаиваешь свои убеждения, испытываешь их на прочность.",
      "Нептун, управитель знака, в Козероге Д7 — твоё мировоззрение отчасти формируется твоими значимыми встречами. Путешествия, реальные или внутренние, — не досуг: это этапы формирования. То, что ты открываешь вдали, реструктурирует тебя в глубину.",
    ]},
    { num:10, name:"Призвание и публичный образ", ruler:"♂ Марс (Овен Д9)", icon:"△", paras:[
      "Солнце и Меркурий находятся в 10-м Доме в Овне — твоё призвание первопроходческое, прямое, ориентированное на инициативу. Ты не создан следовать — ты создан открывать. Публичный образ, который ты проецируешь, имеет нечто решительное, волевое, что трудно игнорировать.",
      "Марс, управитель Овна, в 9-м Доме — профессиональная энергия направляется видением, большим, чем один только прагматизм. Твоя публичная траектория питается убеждением или философией, которая придаёт ей смысл. Когда этот компас ясен, действие следует естественно.",
      "Это дом, подробно рассмотренный во вкладке ДОМ X. Он заслуживает пристального взгляда.",
    ]},
    { num:11, name:"Дружба, группы и проекты", ruler:"♀ Венера (Телец Д11)", icon:"⊙", paras:[
      "Венера в Тельце в собственном 11-м Доме — друзья верные, общие ценности конкретны и долговечны. Ты не меняешь друзей по сезонам. Связи, которые ты строишь, прочны, богаты в чувственном отношении, укоренены в долгосрочном доверии.",
      "Коллективные проекты имеют художественное, сенсорное или ориентированное на красоту измерение. Тебя не привлекают абстрактные революции. Ты предпочитаешь строить что-то осязаемое, красивое, долговечное — с людьми, которых ты тщательно выбираешь.",
    ]},
    { num:12, name:"Невидимое и внутренняя жизнь", ruler:"☿ Меркурий (Овен Д10)", icon:"◑", paras:[
      "Близнецы в 12-м Доме вызывают испытания, связанные с двойственностью, рассеянностью или двумя внутренними голосами, которые иногда противоречат друг другу. Твоя внутренняя жизнь населена идеями, многочисленными нарративами, разговорами с самим собой.",
      "Меркурий, управитель знака, в Овне Д10 — то, что работает в твоих самых глубоких тишинах, часто в конечном итоге выражается в твоей публичной и профессиональной жизни. Интеграция 12-го Дома означает принятие множественности твоего мышления вместо поиска единой, закрытой истины.",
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
    { icon:"△", title:"La Maison X — L'espace de la vocation", content:[
      "La Maison 10 est le sommet du thème natal. Elle gouverne la façon dont tu t'inscris dans le monde visible — ta trajectoire professionnelle, ton image publique, l'empreinte que tu laisses sur ce qui t'entoure. C'est la maison du MC (Milieu du Ciel), le point le plus culminant du ciel au moment de la naissance.",
      "En Bélier, cette maison est colorée d'une énergie d'initiative, de pionnier, d'action directe. Bélier ne prépare pas indéfiniment : il commence. Il ouvre. Il tranche. Ce qui se manifeste dans ta vie publique porte cette marque — quelque chose de décidé, de non-négociable, qui va droit au but.",
    ]},
    { icon:"☉", title:"Soleil en Bélier M10 — L'identité qui conquiert le monde", content:[
      "Le Soleil en Maison 10 est l'une des configurations les plus explicites du zodiaque pour la question de la vocation. Ton identité profonde — ce que tu es en train de devenir — est directement liée à ce que tu construis dans le monde visible. Tu ne sépares pas qui tu es de ce que tu fais.",
      "En Bélier, ce Soleil est énergique, direct, pionnier. Tu ne brilleras pas en te fondant dans un collectif — tu brilleras en prenant la tête, en initiant, en osant être la première voix dans une direction. L'audace est une condition de ton expression la plus authentique.",
      "Le défi Soleil M10 : la reconnaissance extérieure peut devenir une dépendance si elle remplace la validation intérieure. Ta vocation t'appelle à construire quelque chose — pas seulement à être vu en train de le faire.",
    ]},
    { icon:"☿", title:"Mercure en Bélier M10 — La parole qui va droit au but", content:[
      "Mercure en Maison 10 place l'intelligence et la communication au centre de ta vie publique. Ta façon de penser, de formuler, d'articuler des idées est une composante centrale de ta trajectoire professionnelle. Ce que tu dis — et comment tu le dis — contribue à ta réputation.",
      "En Bélier, Mercure est vif, direct, impacient avec les précautions inutiles. Tu penses vite, tu parles vite, tu vas à l'essentiel. C'est un atout dans les environnements qui valorisent la clarté et la rapidité. Dans les environnements plus bureaucratiques, il faudra parfois freiner cette urgence.",
      "Mercure et le Soleil en Bélier M10 ensemble : non seulement tu agis, mais tu articules ton action. Tu n'es pas un acteur silencieux — tu penses à voix haute, tu proposes, tu définis. La parole est un outil de construction.",
    ]},
    { icon:"🔥", title:"Le Stellium Bélier M10 — Deux astres en résonance", content:[
      "Avoir deux luminaires majeurs (Soleil + Mercure) dans le même signe et la même maison constitue une concentration d'énergie remarquable. Cette conjonction fonctionne en amplificateur : ce que chacun ferait seul, ensemble ils le font avec plus de force, plus de cohérence, plus de portée.",
      "Bélier M10 : la vocation est unique, non-compartimentée. Tu ne sépares pas ta façon de penser de ta façon d'agir. Tu ne sépares pas ton image professionnelle de qui tu es vraiment. Cette intégration est une force — elle te rend authentique et lisible. C'est également exigeant : il n'y a pas beaucoup de refuge derrière un rôle.",
    ]},
    { icon:"♂", title:"Mars en M9 — Le moteur dans l'ombre de la vocation", content:[
      "Mars, maître du Bélier (et donc régent de ta Maison 10), est en Maison 9. Cela signifie que l'énergie qui propulse ta vocation (Mars) est alimentée depuis la Maison 9 — le domaine du sens, de la philosophie, des convictions, des voyages et de l'élargissement du regard.",
      "Autrement dit : ton moteur professionnel n'est pas l'ambition pour l'ambition. Il est alimenté par une vision, une conviction, quelque chose en quoi tu crois et que tu veux mettre en action dans le monde. Quand cette conviction est présente, l'élan est quasi-inépuisable. Quand elle est absente, même les projets prometteurs te laissent froid.",
      "Mars en Bélier M9 — Mars dans son propre signe, en domicile. L'énergie spirituelle et philosophique est martienne : combative, directe, prête à défendre ce en quoi elle croit. Tu ne cherches pas seulement un sens confortable. Tu cherches un sens pour lequel tu es prêt à te battre.",
    ]},
    { icon:"🌊", title:"Cancer M1 avec Lune — La profondeur derrière l'action", content:[
      "Un thème natal ne se lit jamais en silo. L'énergie Bélier M10 — directe, publique, conquérante — existe en dialogue permanent avec l'Ascendant Cancer et la Lune en M1.",
      "Ce que le monde voit de toi (Bélier M10) n'est pas tout ce que tu es. Derrière cette énergie d'action et d'initiative se trouve un monde intérieur Cancer-Lune : sensible, mémoriel, profondément attaché. Cette profondeur émotionnelle est ce qui donne une substance humaine à ton élan de feu. Sans elle, l'action serait sèche. Avec elle, elle est portée par quelque chose de réel.",
      "Le défi de cette polarité : ne pas laisser la sensibilité Cancer inhiber l'élan Bélier, ni laisser l'action Bélier anesthésier la profondeur Cancer. Les deux sont nécessaires. Les deux sont toi.",
    ]},
    { icon:"✦", title:"Ce que M10 Bélier dit en résumé", content:[
      "Ta vocation est pionnière. Elle s'exprime au premier plan — pas dans l'ombre. Elle est portée par une intelligence directe (Mercure) et une identité qui se construit en agissant (Soleil). Elle est alimentée par une conviction philosophique profonde (Mars M9).",
      "Ce que tu construis dans le monde visible a une résonance avec ce que tu es vraiment — un être Cancer-Lune, profond, intuitif, réceptif. Cette profondeur est ton carburant invisible. L'action Bélier en est l'expression visible.",
      "La trajectoire que ce thème te propose : sois la première voix dans la direction qui compte pour toi. Pas la plus bruyante. La première.",
    ]},
  ],
  en: [
    { icon:"△", title:"House X — The space of vocation", content:[
      "The 10th House is the apex of the natal chart. It governs the way you inscribe yourself in the visible world — your professional trajectory, your public image, the imprint you leave on what surrounds you. It is the house of the MC (Midheaven), the highest culminating point of the sky at the moment of birth.",
      "In Aries, this house is colored by an energy of initiative, pioneering, direct action. Aries does not prepare indefinitely: it begins. It opens. It cuts. What manifests in your public life carries this mark — something decided, non-negotiable, going straight to the point.",
    ]},
    { icon:"☉", title:"Sun in Aries H10 — The identity that conquers the world", content:[
      "The Sun in House 10 is one of the most explicit configurations in the zodiac for the question of vocation. Your deep identity — what you are becoming — is directly tied to what you build in the visible world. You do not separate who you are from what you do.",
      "In Aries, this Sun is energetic, direct, pioneering. You will not shine by blending into a collective — you will shine by taking the lead, initiating, daring to be the first voice in a direction. Audacity is a condition of your most authentic expression.",
      "The challenge of Sun in H10: external recognition can become a dependency if it replaces inner validation. Your vocation calls you to build something — not just to be seen doing it.",
    ]},
    { icon:"☿", title:"Mercury in Aries H10 — The word that cuts to the chase", content:[
      "Mercury in House 10 places intelligence and communication at the center of your public life. Your way of thinking, formulating, articulating ideas is a central component of your professional trajectory. What you say — and how you say it — contributes to your reputation.",
      "In Aries, Mercury is lively, direct, impatient with unnecessary precautions. You think fast, speak fast, go to the essential. This is an asset in environments that value clarity and speed. In more bureaucratic environments, it will sometimes be necessary to slow this urgency.",
      "Mercury and the Sun in Aries H10 together: not only do you act, you articulate your action. You are not a silent actor — you think aloud, you propose, you define. The word is a building tool.",
    ]},
    { icon:"🔥", title:"The Aries Stellium H10 — Two bodies in resonance", content:[
      "Having two major luminaries (Sun + Mercury) in the same sign and house constitutes a remarkable concentration of energy. This conjunction works as an amplifier: what each would do alone, together they do with more force, more coherence, more reach.",
      "Aries H10: vocation is unified, non-compartmentalized. You do not separate your way of thinking from your way of acting. You do not separate your professional image from who you truly are. This integration is a strength — it makes you authentic and readable. It is also demanding: there is not much refuge behind a role.",
    ]},
    { icon:"♂", title:"Mars in H9 — The engine behind the vocation", content:[
      "Mars, ruler of Aries (and therefore ruler of your 10th House), is in House 9. This means the energy that propels your vocation (Mars) is fueled from House 9 — the domain of meaning, philosophy, convictions, travel and broadening of perspective.",
      "In other words: your professional engine is not ambition for its own sake. It is fueled by a vision, a conviction, something you believe in and want to put into action in the world. When this conviction is present, the momentum is nearly inexhaustible. When absent, even promising projects leave you cold.",
      "Mars in Aries H9 — Mars in its own sign, in domicile. The spiritual and philosophical energy is Martian: combative, direct, ready to defend what it believes in. You are not looking for comfortable meaning. You are looking for meaning worth fighting for.",
    ]},
    { icon:"🌊", title:"Cancer H1 with Moon — The depth behind the action", content:[
      "A natal chart is never read in silos. The Aries H10 energy — direct, public, conquering — exists in permanent dialogue with the Cancer Ascendant and the Moon in H1.",
      "What the world sees of you (Aries H10) is not all you are. Behind this energy of action and initiative lies a Cancer-Moon inner world: sensitive, memorial, deeply attached. This emotional depth is what gives human substance to your fiery momentum. Without it, the action would be dry. With it, it is carried by something real.",
      "The challenge of this polarity: don't let Cancer sensitivity inhibit Aries momentum, nor let Aries action anesthetize Cancer depth. Both are necessary. Both are you.",
    ]},
    { icon:"✦", title:"What H10 Aries says in summary", content:[
      "Your vocation is pioneering. It expresses itself at the forefront — not in the shadows. It is carried by direct intelligence (Mercury) and an identity that builds itself through action (Sun). It is fueled by deep philosophical conviction (Mars H9).",
      "What you build in the visible world resonates with what you truly are — a Cancer-Moon being, deep, intuitive, receptive. This depth is your invisible fuel. Aries action is its visible expression.",
      "The trajectory this chart proposes: be the first voice in the direction that matters to you. Not the loudest. The first.",
    ]},
  ],
  ru: [
    { icon:"△", title:"Дом X — Пространство призвания", content:[
      "10-й Дом — вершина натальной карты. Он управляет тем, как ты вписываешься в видимый мир — твоей профессиональной траекторией, публичным образом, следом, который ты оставляешь на окружающем. Это дом МС (Середины Неба), высшей кульминирующей точки неба в момент рождения.",
      "В Овне этот дом окрашен энергией инициативы, первопроходчества, прямого действия. Овен не готовится бесконечно: он начинает. Он открывает. Он отсекает. То, что проявляется в твоей публичной жизни, несёт эту печать — нечто решённое, не подлежащее обсуждению, идущее прямо к сути.",
    ]},
    { icon:"☉", title:"Солнце в Овне Д10 — Идентичность, покоряющая мир", content:[
      "Солнце в 10-м Доме — одна из наиболее явных конфигураций зодиака для вопроса призвания. Твоя глубинная идентичность — то, кем ты становишься — напрямую связана с тем, что ты строишь в видимом мире. Ты не разделяешь то, кто ты есть, и то, что ты делаешь.",
      "В Овне это Солнце энергично, прямолинейно, первопроходческо. Ты не будешь сиять, растворяясь в коллективе — ты будешь сиять, возглавляя, инициируя, осмеливаясь быть первым голосом в каком-то направлении. Смелость — условие твоего наиболее подлинного самовыражения.",
      "Вызов Солнца в Д10: внешнее признание может стать зависимостью, если оно заменяет внутреннее подтверждение. Твоё призвание зовёт тебя строить что-то — а не просто быть увиденным за этим делом.",
    ]},
    { icon:"☿", title:"Меркурий в Овне Д10 — Слово, бьющее прямо в цель", content:[
      "Меркурий в 10-м Доме помещает интеллект и коммуникацию в центр твоей публичной жизни. Твой способ мышления, формулирования, артикуляции идей является центральным компонентом твоей профессиональной траектории. То, что ты говоришь — и как ты это говоришь — вносит вклад в твою репутацию.",
      "В Овне Меркурий живой, прямой, нетерпимый к излишним предосторожностям. Ты думаешь быстро, говоришь быстро, переходишь к сути. Это преимущество в средах, которые ценят ясность и скорость. В более бюрократических средах иногда придётся замедлять эту срочность.",
      "Меркурий и Солнце в Овне Д10 вместе: ты не только действуешь, но и артикулируешь своё действие. Ты не молчаливый актёр — ты думаешь вслух, предлагаешь, определяешь. Слово — это инструмент строительства.",
    ]},
    { icon:"🔥", title:"Стеллиум Овна Д10 — Два светила в резонансе", content:[
      "Иметь два главных светила (Солнце + Меркурий) в одном знаке и одном доме составляет замечательную концентрацию энергии. Эта конъюнкция работает как усилитель: то, что каждый делал бы в одиночку, вместе они делают с большей силой, большей согласованностью, большим охватом.",
      "Овен Д10: призвание едино, не разделено на отсеки. Ты не разделяешь свой способ мышления и способ действия. Ты не разделяешь свой профессиональный образ и то, кто ты есть на самом деле. Эта интеграция — сила, она делает тебя подлинным и понятным. Она также требовательна: за ролью не так много укрытия.",
    ]},
    { icon:"♂", title:"Марс в Д9 — Мотор за призванием", content:[
      "Марс, управитель Овна (и следовательно управитель твоего 10-го Дома), находится в 9-м Доме. Это означает, что энергия, движущая твоё призвание (Марс), питается из 9-го Дома — сферы смысла, философии, убеждений, путешествий и расширения кругозора.",
      "Иными словами: твой профессиональный мотор — не амбиция ради амбиции. Он питается видением, убеждением, чем-то, во что ты веришь и что хочешь воплотить в мире. Когда это убеждение присутствует, импульс почти неисчерпаем. Когда его нет, даже перспективные проекты оставляют тебя равнодушным.",
      "Марс в Овне Д9 — Марс в своём знаке, в домициле. Духовная и философская энергия марсианская: боевая, прямая, готовая защищать то, во что она верит. Ты ищешь не удобный смысл. Ты ищешь смысл, за который стоит бороться.",
    ]},
    { icon:"🌊", title:"Рак Д1 с Луной — Глубина за действием", content:[
      "Натальная карта никогда не читается по отдельным клеткам. Энергия Овна Д10 — прямая, публичная, завоевательная — существует в постоянном диалоге с Асцендентом в Раке и Луной в Д1.",
      "То, что мир видит в тебе (Овен Д10), — не всё, что ты есть. За этой энергией действия и инициативы скрывается внутренний мир Рака-Луны: чувствительный, памятливый, глубоко привязанный. Эта эмоциональная глубина — то, что придаёт человеческую субстанцию твоему огненному порыву. Без неё действие было бы сухим. С ней оно несётся чем-то реальным.",
      "Вызов этой полярности: не позволяй чувствительности Рака сдерживать порыв Овна, и не позволяй действию Овна анестезировать глубину Рака. Оба необходимы. Оба — это ты.",
    ]},
    { icon:"✦", title:"Что Д10 Овен говорит в резюме", content:[
      "Твоё призвание первопроходческое. Оно выражается на переднем плане — не в тени. Оно несётся прямым интеллектом (Меркурий) и идентичностью, строящей себя через действие (Солнце). Оно питается глубоким философским убеждением (Марс Д9).",
      "То, что ты строишь в видимом мире, резонирует с тем, кто ты есть на самом деле — существо Рака-Луны, глубокое, интуитивное, восприимчивое. Эта глубина — твоё невидимое топливо. Действие Овна — его видимое выражение.",
      "Траектория, которую предлагает эта карта: будь первым голосом в направлении, которое важно для тебя. Не самым громким. Первым.",
    ]},
  ],
};
