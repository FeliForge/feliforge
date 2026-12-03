import { createFileRoute } from "@tanstack/react-router";
import { Catalog, Featured, Hero, ProjectIndex, Roadmap, Skills, Studio, Support } from "@/components/site/HomeSections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "FeliForge Studios — Juegos web forjados a mano" },
      { name: "description", content: "Estudio independiente de juegos web: arcade, carreras y tower defense que corren en el navegador, sin anuncios." },
      { property: "og:title", content: "FeliForge Studios — Juegos web forjados a mano" },
      { property: "og:description", content: "Juegos web gratuitos, rápidos y sin anuncios, hechos por Felipe." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <Featured />
      <Catalog />
      <Studio />
      <Skills />
      <Roadmap />
      <ProjectIndex />
      <Support />
    </>
  );
}
