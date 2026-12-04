import { createFileRoute } from "@tanstack/react-router";
import { ProjectReadingPage, pageHead } from "@/components/portfolio/seo-pages";
export const Route = createFileRoute("/projects/medilens")({
  head: () => pageHead("/projects/medilens", "MediLens – AI Medicine Analysis | Sunny Verma", "MediLens is Sunny Verma’s AI medicine analysis project integrating Python, Flask, OpenCV, EasyOCR and Gemini AI for structured medicine information."),
  component: () => <ProjectReadingPage id="medilens" />,
});
