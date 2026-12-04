import { createFileRoute } from "@tanstack/react-router";
import { SmallProjectPage, smallProjectHead } from "@/components/portfolio/seo-pages";

export const Route = createFileRoute("/projects/user-login-system")({
  head: () => smallProjectHead("user-login-system"),
  component: () => <SmallProjectPage id="user-login-system" />,
});
