import { createFileRoute } from "@tanstack/react-router";
import { SmallProjectPage, smallProjectHead } from "@/components/portfolio/seo-pages";

export const Route = createFileRoute("/projects/hero-diary")({
  head: () => smallProjectHead("hero-diary"),
  component: () => <SmallProjectPage id="hero-diary" />,
});
