import { createFileRoute } from "@tanstack/react-router";
import { SmallProjectPage, smallProjectHead } from "@/components/portfolio/seo-pages";

export const Route = createFileRoute("/projects/scientific-calculator")({
  head: () => smallProjectHead("scientific-calculator"),
  component: () => <SmallProjectPage id="scientific-calculator" />,
});
