import { createFileRoute } from "@tanstack/react-router";
import { SmallProjectPage, smallProjectHead } from "@/components/portfolio/seo-pages";

export const Route = createFileRoute("/projects/student-grade-analyzer")({
  head: () => smallProjectHead("student-grade-analyzer"),
  component: () => <SmallProjectPage id="student-grade-analyzer" />,
});
