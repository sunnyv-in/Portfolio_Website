import { createFileRoute } from "@tanstack/react-router";
import { SmallProjectPage, smallProjectHead } from "@/components/portfolio/seo-pages";

export const Route = createFileRoute("/projects/battle-cards")({
  head: () => smallProjectHead("battle-cards"),
  component: () => <SmallProjectPage id="battle-cards" />,
});
