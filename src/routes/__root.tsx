import { QueryClient } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, useLayoutEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { CustomCursor } from "@/components/portfolio/custom-cursor";
import { ScrollToTop } from "@/components/portfolio/scroll-to-top";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>

        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>

        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>

        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);

  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>

        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>

          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      {
        charSet: "utf-8",
      },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },

      // Browser tab title
      {
        title: "Sunny Verma — AI/ML Developer",
      },

      // Search engine description
      {
        name: "description",
        content:
          "Sunny Verma — AI/ML Developer building intelligent software, AI applications, and creative digital experiences.",
      },

      // Author
      {
        name: "author",
        content: "Sunny Verma",
      },

      // Open Graph
      {
        property: "og:title",
        content: "Sunny Verma — AI/ML Developer",
      },
      {
        property: "og:description",
        content:
          "Portfolio of Sunny Verma — AI/ML Developer building intelligent software, AI applications, and creative digital experiences.",
      },
      {
        property: "og:type",
        content: "website",
      },

      // Twitter / X
      {
        name: "twitter:card",
        content: "summary_large_image",
      },
    ],

    links: [
      // Main stylesheet
      {
        rel: "stylesheet",
        href: appCss,
      },

      // Google Fonts
      {
        rel: "preconnect",
        href: "https://fonts.googleapis.com",
      },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap",
      },

      // Sunny Verma custom favicon
      {
        rel: "icon",
        href: "/sunny-favicon.png",
        type: "image/png",
      },
    ],
  }),

  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />

        <script
          dangerouslySetInnerHTML={{
            __html: `
      (function () {
        if ("scrollRestoration" in history) {
          history.scrollRestoration = "manual";
        }

        function forceTop() {
          window.scrollTo(0, 0);
          document.documentElement.scrollTop = 0;

          if (document.body) {
            document.body.scrollTop = 0;
          }
        }

        function resetAfterLoad() {
          forceTop();

          setTimeout(forceTop, 0);
          setTimeout(forceTop, 50);
          setTimeout(forceTop, 150);
          setTimeout(forceTop, 300);
          setTimeout(forceTop, 500);
        }

        if (document.readyState === "loading") {
          document.addEventListener("DOMContentLoaded", resetAfterLoad);
        } else {
          resetAfterLoad();
        }

        window.addEventListener("load", resetAfterLoad);
        window.addEventListener("pageshow", resetAfterLoad);
      })();
    `,
          }}
        />
      </head>

      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <>
      <CustomCursor />
      <ScrollToTop />

      <Outlet />
    </>
  );
}
