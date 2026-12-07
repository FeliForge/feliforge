import data from "./data.json";
import brandMark from "../assets/feliforge-logo.jpg";
import forgyNeutral from "../assets/forgy-neutral.png";
import forgyThinking from "../assets/Mascote Forja Pensativa com Martelo F.png";
import forgyLike from "../assets/forgy-like.png";
const pix1 = "https://media.base44.com/images/public/6b10866cba07e465e0cc283f/7dae881d09c1b5c885c729c4a7eb6ab8_pix-1.jpeg";
const pix2 = "https://media.base44.com/images/public/6b10866cba07e465e0cc283f/344de68b54f68fbf491a2c09af51a994_pix-2.jpeg";
const pix3 = "https://media.base44.com/images/public/6b10866cba07e465e0cc283f/ba8ebb0422b084d263e8ad357f7ab8bd_pix-3.jpeg";
const pix4 = "https://media.base44.com/images/public/6b10866cba07e465e0cc283f/0477f1a41dd4e5a5df7deff273773e5a_pix-4.jpeg";

export type Lang = "es" | "pt" | "en";
export type L10n = Record<Lang, string>;

export type Game = {
  id: string;
  name: L10n;
  url: string;
  genre: string;
  tags: string[];
  description: L10n;
  difficulty: number;
  date: string;
  updated: boolean;
  featured: boolean;
};

export type Project = {
  kind: "game" | "site";
  url: string;
  host: string;
  tags: string[];
  name: L10n;
  blurb: L10n;
};

export type Skill = { mod: string; level: number; comment: L10n };
type Story = {
  about: string[];
  quote: string;
  roadmap: { stage: string; title: string; body: string; active?: boolean }[];
};

const typed = data as unknown as {
  GAMES: Game[];
  PROJECTS: Project[];
  SKILLS: Skill[];
  COPY: Record<Lang, Story>;
};

export const GAMES = typed.GAMES;
export const PROJECTS = typed.PROJECTS;
export const SKILLS = typed.SKILLS;
export const STORY = typed.COPY;
export const PIX_KEY = "018.249.148-06";

// Vite fingerprints and bundles these files into each deployment.
export const images = {
  mark: brandMark,
  forgyNeutral,
  forgyThinking,
  forgyLike,
};

export const PIX_OPTIONS = [
  { label: "R$5", src: pix1 },
  { label: "R$10", src: pix2 },
  { label: "R$15", src: pix3 },
  { label: "R$20", src: pix4 },
];

// Bundle game SVGs with Vite instead of relying on manually typed public URLs.
const bundledGameArt = import.meta.glob("../assets/games/*.svg", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

export function gameArt(id: string): string {
  return (
    bundledGameArt[`../assets/games/${id}.svg`] ??
    `/assets/game-previews/${encodeURIComponent(id)}.svg`
  );
}

export const featuredGame = (): Game => GAMES.find((g) => g.featured) ?? GAMES[0]!;
export const updatedGames = (limit = 6): Game[] => GAMES.filter((g) => g.updated).slice(0, limit);

export const UI = {
  es: {
    nav: { home: "Inicio", games: "Juegos", studio: "Estudio", skills: "Habilidades", support: "Apoyar" },
    play: "Jugar ahora",
    playShort: "Jugar",
    eyebrow: "Estudio independiente de juegos web",
    heroA: "Juegos web",
    heroB: "forjados",
    heroC: "a mano.",
    heroText:
      "Tengo 14 años y aprendo a programar sitios y juegos web con HTML, JavaScript, Three.js y Vite. Mi meta es construir proyectos sin anuncios que se sostengan solos y, con el tiempo, convertirme en un desarrollador de apps reconocido.",
    meetStudio: "Conocer el estudio",
    stats: ["juegos publicados", "anuncios, por elección", "idiomas"],
    mascot: "Forgy · mascota oficial",
    online: "En línea",
    ticker: ["HTML", "JavaScript", "Three.js", "Vite", "Canvas", "CSS", "Sin anuncios", "Hecho a mano"],
    featuredEyebrow: "02 — Destacado",
    featuredTitle: "El último que salió de la forja.",
    featuredBadge: "Destacado",
    featuredLabel: "Juego destacado",
    difficulty: "Dificultad",
    seeCatalog: "Ver el catálogo",
    catalogEyebrow: "01 — Catálogo",
    catalogTitle: "Los juegos",
    catalogText: "Arcade, carreras, tower defense y experimentos raros. Todo corre en el navegador: sin descargas y sin anuncios.",
    seeAll: (n: number) => `Ver los ${n} juegos`,
    updated: "Actualizado",
    studioEyebrow: "03 — El estudio",
    studioTitle: "Un taller chico con ideas grandes.",
    thinking: "Forgy, pensando la próxima idea.",
    quoteLead: "console.log(objetivo);",
    founder: "Felipe · fundador",
    skillsEyebrow: "04 — Banco de trabajo",
    skillsTitle: "Lo que hay sobre la mesa.",
    skillsText: "Niveles honestos, sin inflar el currículum.",
    level: "Nivel",
    roadEyebrow: "05 — Camino",
    roadTitle: "Hacia dónde va la forja.",
    indexEyebrow: "06 — Índice",
    indexTitle: "Todos los proyectos.",
    indexText: "Juegos, sitios y experimentos. Los mismos enlaces de siempre, ahora ordenados.",
    filters: { all: "Todos", game: "Juegos", site: "Sitios" },
    supportEyebrow: "07 — Apoyo",
    supportTitle: "Sin anuncios, gracias a vos.",
    supportText: "El sitio se mantiene con donaciones. Elegí un monto, escaneá el QR o copiá la clave PIX.",
    thanks: "Gracias por bancar el proyecto.",
    approves: "Forgy aprueba esta decisión.",
    clean: "Cada aporte mantiene las páginas limpias: nada de banners.",
    amount: "Monto",
    pixKey: "Clave PIX",
    copyPix: "Copiar clave PIX",
    copied: "¡Copiada!",
    footBlurb: "Juegos y sitios web hechos a mano, sin anuncios.",
    status: "Estado: en línea",
    navigate: "Navegar",
    projects: "Proyectos",
    adFree: "Sin anuncios, por elección.",
    madeBy: "Hecho por Felipe.",
    rights: "Todos los derechos reservados.",
    backTop: "Volver arriba",
    gamesPageTitle: "Todos los juegos.",
    gamesPageText: "Trece juegos que corren en el navegador. Filtrá por género y jugá sin descargas ni anuncios.",
    allGenres: "Todos",
    back: "Volver al inicio",
  },
  pt: {
    nav: { home: "Início", games: "Jogos", studio: "Estúdio", skills: "Habilidades", support: "Apoiar" },
    play: "Jogar agora",
    playShort: "Jogar",
    eyebrow: "Estúdio independente de jogos web",
    heroA: "Jogos web",
    heroB: "forjados",
    heroC: "à mão.",
    heroText:
      "Tenho 14 anos e aprendo a programar sites e jogos web com HTML, JavaScript, Three.js e Vite. Minha meta é construir projetos sem anúncios que se sustentem sozinhos e, com o tempo, virar um desenvolvedor de apps reconhecido.",
    meetStudio: "Conhecer o estúdio",
    stats: ["jogos publicados", "anúncios, por escolha", "idiomas"],
    mascot: "Forgy · mascote oficial",
    online: "Online",
    ticker: ["HTML", "JavaScript", "Three.js", "Vite", "Canvas", "CSS", "Sem anúncios", "Feito à mão"],
    featuredEyebrow: "02 — Destaque",
    featuredTitle: "O último que saiu da forja.",
    featuredBadge: "Destaque",
    featuredLabel: "Jogo em destaque",
    difficulty: "Dificuldade",
    seeCatalog: "Ver o catálogo",
    catalogEyebrow: "01 — Catálogo",
    catalogTitle: "Os jogos",
    catalogText: "Arcade, corridas, tower defense e experimentos estranhos. Tudo roda no navegador: sem downloads e sem anúncios.",
    seeAll: (n: number) => `Ver os ${n} jogos`,
    updated: "Atualizado",
    studioEyebrow: "03 — O estúdio",
    studioTitle: "Uma oficina pequena com ideias grandes.",
    thinking: "Forgy, pensando na próxima ideia.",
    quoteLead: "console.log(objetivo);",
    founder: "Felipe · fundador",
    skillsEyebrow: "04 — Bancada",
    skillsTitle: "O que está na mesa.",
    skillsText: "Níveis honestos, sem inflar o currículo.",
    level: "Nível",
    roadEyebrow: "05 — Caminho",
    roadTitle: "Para onde vai a forja.",
    indexEyebrow: "06 — Índice",
    indexTitle: "Todos os projetos.",
    indexText: "Jogos, sites e experimentos. Os mesmos links de sempre, agora organizados.",
    filters: { all: "Todos", game: "Jogos", site: "Sites" },
    supportEyebrow: "07 — Apoio",
    supportTitle: "Sem anúncios, graças a você.",
    supportText: "O site se mantém com doações. Escolha um valor, escaneie o QR ou copie a chave PIX.",
    thanks: "Obrigado por apoiar o projeto.",
    approves: "Forgy aprova esta decisão.",
    clean: "Cada apoio mantém as páginas limpas: nada de banners.",
    amount: "Valor",
    pixKey: "Chave PIX",
    copyPix: "Copiar chave PIX",
    copied: "Copiada!",
    footBlurb: "Jogos e sites feitos à mão, sem anúncios.",
    status: "Status: online",
    navigate: "Navegar",
    projects: "Projetos",
    adFree: "Sem anúncios, por escolha.",
    madeBy: "Feito por Felipe.",
    rights: "Todos os direitos reservados.",
    backTop: "Voltar ao topo",
    gamesPageTitle: "Todos os jogos.",
    gamesPageText: "Treze jogos que rodam no navegador. Filtre por gênero e jogue sem downloads nem anúncios.",
    allGenres: "Todos",
    back: "Voltar ao início",
  },
  en: {
    nav: { home: "Home", games: "Games", studio: "Studio", skills: "Skills", support: "Support" },
    play: "Play now",
    playShort: "Play",
    eyebrow: "Independent web game studio",
    heroA: "Web games",
    heroB: "forged",
    heroC: "by hand.",
    heroText:
      "I'm 14 and learning to build websites and games with HTML, JavaScript, Three.js and Vite. My goal is to ship ad-free projects that sustain themselves and, over time, become a recognized app developer.",
    meetStudio: "Meet the studio",
    stats: ["games published", "ads, on purpose", "languages"],
    mascot: "Forgy · official mascot",
    online: "Online",
    ticker: ["HTML", "JavaScript", "Three.js", "Vite", "Canvas", "CSS", "Ad-free", "Handmade"],
    featuredEyebrow: "02 — Featured",
    featuredTitle: "Fresh out of the forge.",
    featuredBadge: "Featured",
    featuredLabel: "Featured game",
    difficulty: "Difficulty",
    seeCatalog: "See the catalog",
    catalogEyebrow: "01 — Catalog",
    catalogTitle: "The games",
    catalogText: "Arcade, racing, tower defense and weird experiments. Everything runs in the browser: no downloads, no ads.",
    seeAll: (n: number) => `See all ${n} games`,
    updated: "Updated",
    studioEyebrow: "03 — The studio",
    studioTitle: "A small workshop with big ideas.",
    thinking: "Forgy, thinking up the next idea.",
    quoteLead: "console.log(goal);",
    founder: "Felipe · founder",
    skillsEyebrow: "04 — Workbench",
    skillsTitle: "What's on the table.",
    skillsText: "Honest levels, no padded résumé.",
    level: "Level",
    roadEyebrow: "05 — Path",
    roadTitle: "Where the forge is headed.",
    indexEyebrow: "06 — Index",
    indexTitle: "Every project.",
    indexText: "Games, sites and experiments. The same links as always, now organized.",
    filters: { all: "All", game: "Games", site: "Sites" },
    supportEyebrow: "07 — Support",
    supportTitle: "Ad-free, thanks to you.",
    supportText: "The site runs on donations. Pick an amount, scan the QR or copy the PIX key.",
    thanks: "Thanks for backing the project.",
    approves: "Forgy approves this decision.",
    clean: "Every contribution keeps the pages clean: no banners.",
    amount: "Amount",
    pixKey: "PIX key",
    copyPix: "Copy PIX key",
    copied: "Copied!",
    footBlurb: "Handmade web games and sites, without ads.",
    status: "Status: online",
    navigate: "Navigate",
    projects: "Projects",
    adFree: "Ad-free, on purpose.",
    madeBy: "Made by Felipe.",
    rights: "All rights reserved.",
    backTop: "Back to top",
    gamesPageTitle: "All the games.",
    gamesPageText: "Thirteen games that run in your browser. Filter by genre and play with no downloads or ads.",
    allGenres: "All",
    back: "Back home",
  },
} as const;

export type UIStrings = (typeof UI)[Lang];
