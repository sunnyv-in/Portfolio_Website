import { createFileRoute } from "@tanstack/react-router";
import { SmallProjectPage, smallProjectHead } from "@/components/portfolio/seo-pages";

export const Route = createFileRoute("/projects/number-guessing-game")({
  head: () => smallProjectHead("number-guessing-game"),
  component: () => <SmallProjectPage id="number-guessing-game" />,
});
