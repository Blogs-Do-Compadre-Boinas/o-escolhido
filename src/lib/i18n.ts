export const LANGS = ['pt', 'en', 'de', 'nl', 'es'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'pt';

export const LANG_META: Record<Lang, { label: string; short: string; htmlLang: string; locale: string }> = {
  pt: { label: 'Português', short: 'PT', htmlLang: 'pt-PT', locale: 'pt-PT' },
  en: { label: 'English', short: 'EN', htmlLang: 'en', locale: 'en-GB' },
  de: { label: 'Deutsch', short: 'DE', htmlLang: 'de', locale: 'de-DE' },
  nl: { label: 'Nederlands', short: 'NL', htmlLang: 'nl', locale: 'nl-NL' },
  es: { label: 'Español', short: 'ES', htmlLang: 'es', locale: 'es-ES' },
};

export interface Strings {
  home: string;
  articles: string;
  about: string;
  tagline: string;
  latest: string;
  allArticles: string;
  readArticle: string;
  explore: string;
  minutes: string;
  published: string;
  sources: string;
  related: string;
  backToArticles: string;
  language: string;
  featured: string;
  archiveKicker: string;
  archiveTitle: string;
  archiveIntro: string;
  noPosts: string;
  translationNote: string;
  aboutKicker: string;
  aboutTitle: string;
  aboutLead: string;
  aboutBody1: string;
  aboutBody2: string;
  valuesTitle: string;
  value1Title: string;
  value1Text: string;
  value2Title: string;
  value2Text: string;
  value3Title: string;
  value3Text: string;
  heroKicker: string;
  heroTitle: string;
  heroLead: string;
  manifestoQuote: string;
  manifestoBy: string;
  contact: string;
  brandNote: string;
  skip: string;
}

export const UI: Record<Lang, Strings> = {
  pt: {
    home: 'Início',
    articles: 'Ensaios',
    about: 'Sobre',
    tagline: 'Um blog sobre o mundo e o espírito.',
    latest: 'Últimas entradas',
    allArticles: 'Todas as entradas',
    readArticle: 'Ler entrada',
    explore: 'Entrar no arquivo',
    minutes: 'min de leitura',
    published: 'Publicado a',
    sources: 'Fontes e notas',
    related: 'Continue a ler',
    backToArticles: 'Voltar às análises',
    language: 'Idioma',
    featured: 'Em destaque',
    archiveKicker: 'Arquivo',
    archiveTitle: 'Todas as entradas',
    archiveIntro: 'Mundo, espírito e as imagens com que tentamos dizer o que não se mede.',
    noPosts: 'Ainda não há entradas neste idioma.',
    translationNote: 'Esta entrada também existe em',
    aboutKicker: 'O que é isto',
    aboutTitle: 'O mundo também se lê por dentro.',
    aboutLead:
      'O Escolhido é um blog sobre o mundo e o espírito: aquilo que se vê e aquilo que se pressente.',
    aboutBody1:
      'Aqui cabem a matéria e o símbolo. Um chip e um selo, uma notícia e um ritual, a técnica que promete explicar tudo e as perguntas que ficam de fora. Publicamos ensaios longos, com fontes, para quem não quer escolher entre a razão e o mistério.',
    aboutBody2:
      'Não vendemos certezas espirituais nem pregamos. Lemos textos, imagens e tradições com o mesmo rigor com que lemos um relatório, e dizemos sempre o que é facto, o que é interpretação e o que é apenas uma hipótese.',
    valuesTitle: 'Como lemos',
    value1Title: 'Com fontes',
    value1Text: 'Uma intuição vale mais quando se sabe de onde vem.',
    value2Title: 'Sem seita',
    value2Text: 'O espírito não precisa de dono nem de intermediário.',
    value3Title: 'Sem medo',
    value3Text: 'O mistério não se resolve com alarme; lê-se com atenção.',
    heroKicker: 'Mundo e espírito',
    heroTitle: 'Há uma camada do mundo que não cabe num gráfico.',
    heroLead: 'Ensaios sobre matéria, símbolo e as perguntas que a técnica deixa em aberto.',
    manifestoQuote:
      'O visível e o invisível não são dois mundos. São duas leituras.',
    manifestoBy: 'Caderno do mundo e do espírito, O Escolhido',
    contact: 'Contacto',
    brandNote: 'Um portal editorial da Compadre Boinas.',
    skip: 'Saltar para o conteúdo',
  },
  en: {
    home: 'Home',
    articles: 'Analysis',
    about: 'About',
    tagline: 'A blog about the world and the spirit.',
    latest: 'Latest analysis',
    allArticles: 'All analysis',
    readArticle: 'Read analysis',
    explore: 'Browse the archive',
    minutes: 'min read',
    published: 'Published',
    sources: 'Sources and notes',
    related: 'Keep reading',
    backToArticles: 'Back to analysis',
    language: 'Language',
    featured: 'Featured',
    archiveKicker: 'Archive',
    archiveTitle: 'All analysis',
    archiveIntro: 'Technology, climate, health and work, with evidence and consequences.',
    noPosts: 'No analysis in this language yet.',
    translationNote: 'This analysis is also available in',
    aboutKicker: 'About us',
    aboutTitle: 'The world can also be read from within.',
    aboutLead:
      'O Escolhido is a blog about the world and the spirit: what is seen and what is sensed.',
    aboutBody1:
      'We publish texts that separate evidence from speculation, show what is at stake and name the consequences. We do not campaign for parties or turn uncertainty into a spectacle.',
    aboutBody2:
      'Every analysis is prepared with verifiable sources and written with care. When we do not know something, we say so.',
    valuesTitle: 'How we work',
    value1Title: 'With sources',
    value1Text: 'A claim without an origin is just a version.',
    value2Title: 'No propaganda',
    value2Text: 'There is no room for slogans disguised as analysis.',
    value3Title: 'With evidence',
    value3Text: 'A good forecast is one that survives scrutiny of the data.',
    heroKicker: 'World and spirit',
    heroTitle: 'There is a layer of the world that does not fit in a chart.',
    heroLead: 'Essays on matter, symbol and the questions technology leaves open.',
    manifestoQuote:
      'The visible and the invisible are not two worlds. They are two readings.',
    manifestoBy: 'Notebook of world and spirit, O Escolhido',
    contact: 'Contact',
    brandNote: 'An editorial portal by Compadre Boinas.',
    skip: 'Skip to content',
  },
  de: {
    home: 'Start',
    articles: 'Analysen',
    about: 'Über uns',
    tagline: 'Ein Blog über die Welt und den Geist.',
    latest: 'Neueste Analysen',
    allArticles: 'Alle Analysen',
    readArticle: 'Analyse lesen',
    explore: 'Zum Archiv',
    minutes: 'Min. Lesezeit',
    published: 'Veröffentlicht am',
    sources: 'Quellen und Notizen',
    related: 'Weiterlesen',
    backToArticles: 'Zurück zu den Analysen',
    language: 'Sprache',
    featured: 'Empfohlen',
    archiveKicker: 'Archiv',
    archiveTitle: 'Alle Analysen',
    archiveIntro: 'Technologie, Klima, Gesundheit und Arbeit, mit Belegen und Folgen.',
    noPosts: 'Noch keine Analysen in dieser Sprache.',
    translationNote: 'Diese Analyse ist auch verfügbar in',
    aboutKicker: 'Über uns',
    aboutTitle: 'Die Welt lässt sich auch von innen lesen.',
    aboutLead:
      'O Escolhido ist ein Blog über die Welt und den Geist: das Sichtbare und das Geahnte.',
    aboutBody1:
      'Wir veröffentlichen Texte, die Belege von Spekulation trennen, benennen, was auf dem Spiel steht, und die Folgen nennen. Wir machen keine Parteikampagne und verwandeln Unsicherheit nicht in ein Spektakel.',
    aboutBody2:
      'Jede Analyse wird mit überprüfbaren Quellen vorbereitet und sorgfältig geschrieben. Wenn wir etwas nicht wissen, sagen wir es.',
    valuesTitle: 'Wie wir arbeiten',
    value1Title: 'Mit Quellen',
    value1Text: 'Eine Behauptung ohne Herkunft ist nur eine Version.',
    value2Title: 'Keine Propaganda',
    value2Text: 'Parolen, die sich als Analyse verkleiden, haben hier keinen Platz.',
    value3Title: 'Mit Belegen',
    value3Text: 'Eine gute Prognose übersteht die Prüfung der Daten.',
    heroKicker: 'Welt und Geist',
    heroTitle: 'Es gibt eine Schicht der Welt, die in kein Diagramm passt.',
    heroLead: 'Essays über Materie, Symbol und die Fragen, die die Technik offen lässt.',
    manifestoQuote:
      'Das Sichtbare und das Unsichtbare sind nicht zwei Welten. Es sind zwei Lesarten.',
    manifestoBy: 'Buch von Welt und Geist, O Escolhido',
    contact: 'Kontakt',
    brandNote: 'Ein redaktionelles Portal von Compadre Boinas.',
    skip: 'Zum Inhalt springen',
  },
  nl: {
    home: 'Start',
    articles: 'Analyses',
    about: 'Over ons',
    tagline: 'Een blog over de wereld en de geest.',
    latest: 'Nieuwste analyses',
    allArticles: 'Alle analyses',
    readArticle: 'Lees analyse',
    explore: 'Naar het archief',
    minutes: 'min leestijd',
    published: 'Gepubliceerd op',
    sources: 'Bronnen en notities',
    related: 'Verder lezen',
    backToArticles: 'Terug naar analyses',
    language: 'Taal',
    featured: 'Uitgelicht',
    archiveKicker: 'Archief',
    archiveTitle: 'Alle analyses',
    archiveIntro: 'Technologie, klimaat, gezondheid en werk, met bewijs en gevolgen.',
    noPosts: 'Nog geen analyses in deze taal.',
    translationNote: 'Deze analyse is ook beschikbaar in',
    aboutKicker: 'Over ons',
    aboutTitle: 'De wereld laat zich ook van binnenuit lezen.',
    aboutLead:
      'O Escolhido is een blog over de wereld en de geest: wat je ziet en wat je aanvoelt.',
    aboutBody1:
      'We publiceren teksten die bewijs van speculatie scheiden, benoemen wat op het spel staat en de gevolgen noemen. We voeren geen partijcampagne en maken van onzekerheid geen spektakel.',
    aboutBody2:
      'Elke analyse wordt met controleerbare bronnen voorbereid en zorgvuldig geschreven. Als we iets niet weten, zeggen we dat.',
    valuesTitle: 'Hoe we werken',
    value1Title: 'Met bronnen',
    value1Text: 'Een bewering zonder herkomst is alleen een versie.',
    value2Title: 'Geen propaganda',
    value2Text: 'Er is geen plaats voor leuzen vermomd als analyse.',
    value3Title: 'Met bewijs',
    value3Text: 'Een goede voorspelling overleeft de toets van de data.',
    heroKicker: 'Wereld en geest',
    heroTitle: 'Er is een laag van de wereld die niet in een grafiek past.',
    heroLead: 'Essays over materie, symbool en de vragen die techniek openlaat.',
    manifestoQuote:
      'Het zichtbare en het onzichtbare zijn geen twee werelden. Het zijn twee lezingen.',
    manifestoBy: 'Boek van wereld en geest, O Escolhido',
    contact: 'Contact',
    brandNote: 'Een redactioneel portaal van Compadre Boinas.',
    skip: 'Naar de inhoud',
  },
  es: {
    home: 'Inicio',
    articles: 'Análisis',
    about: 'Sobre nosotros',
    tagline: 'Un blog sobre el mundo y el espíritu.',
    latest: 'Últimos análisis',
    allArticles: 'Todos los análisis',
    readArticle: 'Leer análisis',
    explore: 'Explorar el archivo',
    minutes: 'min de lectura',
    published: 'Publicado el',
    sources: 'Fuentes y notas',
    related: 'Seguir leyendo',
    backToArticles: 'Volver a los análisis',
    language: 'Idioma',
    featured: 'Destacado',
    archiveKicker: 'Archivo',
    archiveTitle: 'Todos los análisis',
    archiveIntro: 'Tecnología, clima, salud y trabajo, con evidencia y consecuencias.',
    noPosts: 'Todavía no hay análisis en este idioma.',
    translationNote: 'Este análisis también está disponible en',
    aboutKicker: 'Quiénes somos',
    aboutTitle: 'El mundo también se lee por dentro.',
    aboutLead:
      'O Escolhido es un blog sobre el mundo y el espíritu: lo que se ve y lo que se intuye.',
    aboutBody1:
      'Publicamos textos que distinguen evidencia de especulación, muestran lo que está en juego y nombran las consecuencias. No hacemos campaña por partidos ni convertimos la incertidumbre en espectáculo.',
    aboutBody2:
      'Cada análisis se prepara con fuentes verificables y se escribe con cuidado. Cuando no sabemos algo, lo decimos.',
    valuesTitle: 'Cómo trabajamos',
    value1Title: 'Con fuentes',
    value1Text: 'Una afirmación sin origen es solo una versión.',
    value2Title: 'Sin propaganda',
    value2Text: 'No hay lugar para consignas disfrazadas de análisis.',
    value3Title: 'Con evidencia',
    value3Text: 'Una buena previsión es la que sobrevive al escrutinio de los datos.',
    heroKicker: 'Mundo y espíritu',
    heroTitle: 'Hay una capa del mundo que no cabe en un gráfico.',
    heroLead: 'Ensayos sobre materia, símbolo y las preguntas que la técnica deja abiertas.',
    manifestoQuote:
      'Lo visible y lo invisible no son dos mundos. Son dos lecturas.',
    manifestoBy: 'Cuaderno del mundo y del espíritu, O Escolhido',
    contact: 'Contacto',
    brandNote: 'Un portal editorial de Compadre Boinas.',
    skip: 'Saltar al contenido',
  },
};

export function t(lang: Lang): Strings {
  return UI[lang] || UI.pt;
}

export function homePath(lang: Lang): string {
  return lang === DEFAULT_LANG ? '/' : `/${lang}/`;
}

export function articlesPath(lang: Lang): string {
  return lang === DEFAULT_LANG ? '/artigos/' : `/${lang}/artigos/`;
}

export function aboutPath(lang: Lang): string {
  return lang === DEFAULT_LANG ? '/sobre/' : `/${lang}/sobre/`;
}

export function articlePath(lang: Lang, slug: string): string {
  return lang === DEFAULT_LANG ? `/artigos/${slug}/` : `/${lang}/artigos/${slug}/`;
}
