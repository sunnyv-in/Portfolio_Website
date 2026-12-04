import { createFileRoute } from "@tanstack/react-router";
import { ProjectReadingPage, pageHead } from "@/components/portfolio/seo-pages";
export const Route = createFileRoute("/projects/best-control")({
  head: () => pageHead("/projects/best-control", "BEST CONTROL – CMS Project | Sunny Verma", "Explore Sunny Verma’s BEST CONTROL CMS and business website project using React, TypeScript, Supabase and Tailwind CSS."),
  component: () => <ProjectReadingPage id="best-control" />,
});
