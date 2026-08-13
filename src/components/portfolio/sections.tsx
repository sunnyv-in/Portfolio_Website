import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import ProjectGallery from "@/components/portfolio/project-gallery";
import { SkillsShowcase } from "@/components/portfolio/skills-showcase";
import "./contact-showcase.css";
import { ContactShowcase } from "./contact-showcase";
import {
  profile,
  stats,
  method,
  projects,
  skillGroups,
  marqueeItems,
  certifications,
  timeline,
  services,
  interests,
  workEyebrow,
  methodHeading,
  stackIntro,
  aboutText,
  projectDetails,
} from "@/data/portfolio";

const nav = [
  { label: "Work", href: "#work" },
  { label: "Method", href: "#method" },
  { label: "Skills", href: "#skills" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function SiteHeader() {
  const [isVisible, setIsVisible] = useState(true);

  const lastScrollY = useRef(0);
  const ticking = useRef(false);

  useEffect(() => {
    // Make sure we start from the actual scroll position.
    lastScrollY.current = window.scrollY;

    const handleScroll = () => {
      if (ticking.current) return;

      ticking.current = true;

      window.requestAnimationFrame(() => {
        const currentScrollY = window.scrollY;
        const previousScrollY = lastScrollY.current;

        /*
         * Always show the navbar at the very top.
         */
        if (currentScrollY <= 10) {
          setIsVisible(true);
          lastScrollY.current = currentScrollY;
          ticking.current = false;
          return;
        }

        /*
         * Scrolling DOWN
         *
         * Hide immediately.
         */
        if (currentScrollY > previousScrollY) {
          setIsVisible(false);
        }

        /*
         * Scrolling UP
         *
         * Show immediately.
         */
        else if (currentScrollY < previousScrollY) {
          setIsVisible(true);
        }

        lastScrollY.current = currentScrollY;
        ticking.current = false;
      });
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  /*
   * Navbar JSX
   */
  const header = (
    <header
      aria-label="Main navigation"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,

        width: "100%",

        zIndex: 99999,

        /*
         * This is deliberately controlled with inline style
         * instead of relying on Tailwind transform classes.
         */
        transform: isVisible ? "translate3d(0, 0, 0)" : "translate3d(0, -120%, 0)",

        transition: "transform 450ms cubic-bezier(0.16, 1, 0.3, 1)",

        willChange: "transform",

        pointerEvents: isVisible ? "auto" : "none",
      }}
    >
      <div
        className="
          relative
          mx-auto
          flex
          h-[92px]
          w-full
          items-center
          justify-between
          px-8
          md:px-12
          lg:px-14
        "
      >
        {/* =====================================================
            SUNNY VERMA
        ====================================================== */}

        <a
          href="#top"
          className="
            relative
            z-10
            shrink-0
            text-[30px]
            font-normal
            leading-none
            tracking-[-0.035em]
            text-foreground
            transition-opacity
            duration-300
            hover:opacity-70
            md:text-[34px]
          "
          style={{
            fontFamily: '"Instrument Serif", Georgia, serif',
          }}
        >
          {profile.name}
        </a>

        {/* =====================================================
            CENTER NAVIGATION
        ====================================================== */}

        <nav
          aria-label="Site navigation"
          className="
            absolute
            left-1/2
            top-1/2
            hidden
            -translate-x-1/2
            -translate-y-1/2
            md:block
          "
        >
          <div
            className="
              rounded-full
              border
              border-white/[0.13]
              bg-black/[0.30]
              px-2
              py-2
              backdrop-blur-md
            "
          >
            <ul className="flex items-center gap-1">
              {nav.map((item, index) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={`
                      relative
                      flex
                      items-center
                      justify-center
                      rounded-full
                      px-6
                      py-3
                      text-[12px]
                      font-semibold
                      uppercase
                      tracking-[0.16em]
                      transition-all
                      duration-300

                      ${
                        index === 0
                          ? `
                            bg-white/[0.10]
                            text-foreground
                          `
                          : `
                            text-muted-foreground
                            hover:bg-white/[0.07]
                            hover:text-foreground
                          `
                      }
                    `}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        {/* =====================================================
            AVAILABLE
        ====================================================== */}

        <a
          href="#contact"
          className="
            relative
            z-10
            flex
            shrink-0
            items-center
            gap-2.5
            text-[13px]
            font-bold
            uppercase
            tracking-[0.12em]
            text-signal
            transition-opacity
            duration-300
            hover:opacity-70
          "
        >
          <span
            className="
              relative
              flex
              h-2.5
              w-2.5
              items-center
              justify-center
            "
          >
            <span
              className="
                absolute
                h-2.5
                w-2.5
                rounded-full
                bg-signal
                opacity-30
                blur-[4px]
                animate-pulse
              "
            />

            <span
              className="
                relative
                h-2
                w-2
                rounded-full
                bg-signal
                shadow-[0_0_12px_var(--signal)]
              "
            />
          </span>
          Available
        </a>
      </div>
    </header>
  );

  /*
   * IMPORTANT:
   *
   * Render the navbar directly into document.body.
   * This prevents parent layout/transform/overflow styles
   * from interfering with position: fixed.
   */
  if (typeof document === "undefined") {
    return null;
  }

  return createPortal(header, document.body);
}

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-[92vh] flex-col justify-end pb-16 pt-32">
      <div className="wrap">
        <p className="eyebrow rise">{profile.tagline}</p>
        <h1
          className="
    rise
    mt-6
    font-serif
    text-[15vw]
    font-normal
    uppercase
    leading-[0.78]
    tracking-[-0.055em]
    md:text-[10.5vw]
  "
        >
          {profile.name}
        </h1>
        <div className="mt-10 grid gap-8 border-t border-border pt-8 md:grid-cols-[1fr_auto] md:items-end">
          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
            <span className="text-foreground">{profile.role}.</span> {profile.intro}
          </p>
          <a
            href="#work"
            className="inline-flex w-fit items-center gap-3 border border-border px-6 py-3 text-[13px] font-medium uppercase tracking-[0.14em] transition-colors hover:bg-signal hover:text-signal-foreground"
          >
            See the work <span aria-hidden>↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export function Stats() {
  return (
    <section className="wrap grid gap-px border-y border-border bg-border sm:grid-cols-3">
      {stats.map((s) => (
        <div key={s.label} className="bg-background px-2 py-10">
          <div className="text-5xl font-semibold tracking-tight text-signal">{s.value}</div>
          <p className="mt-3 max-w-[16rem] text-sm text-muted-foreground">{s.label}</p>
        </div>
      ))}
    </section>
  );
}

export function Method() {
  return (
    <section id="method" className="wrap py-24">
      <p className="eyebrow">How I build</p>
      <h2 className="mt-4 max-w-3xl text-3xl font-medium leading-snug tracking-tight md:text-5xl">
        {methodHeading}
      </h2>
      <ol className="mt-14 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-5">
        {method.map((m) => (
          <li key={m.step} className="bg-background p-6">
            <span className="text-[13px] tracking-[0.2em] text-signal">{m.step}</span>
            <h3 className="mt-4 text-lg font-medium">{m.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{m.detail}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Work() {
  return (
    <section id="work" className="wrap py-24">
      <div className="flex items-baseline justify-between gap-6 border-b border-border pb-6">
        <h2 className="text-3xl font-medium tracking-tight md:text-5xl">The work</h2>

        <p className="eyebrow">{workEyebrow}</p>
      </div>

      <div className="mt-10">
        <ProjectGallery projects={projects} />
      </div>

      <div className="mt-16 grid gap-px bg-border md:grid-cols-2">
        {projectDetails.map((d) => (
          <div key={d.name} className="bg-background p-7">
            <h3 className="text-lg font-medium">{d.name}</h3>

            <ul className="mt-5 space-y-3">
              {d.points.map((pt) => (
                <li key={pt} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                  <span className="text-signal">—</span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Marquee() {
  const items = [...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems];
  return (
    <div className="overflow-hidden border-y border-border py-5">
      <div className="marquee-track">
        {items.map((t, i) => (
          <span
            key={i}
            className="text-[13px] font-medium uppercase tracking-[0.2em] text-muted-foreground"
          >
            {t} <span className="text-signal">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function Skills() {
  return <SkillsShowcase />;
}

export function Recognition() {
  return (
    <section className="wrap py-24">
      <p className="eyebrow">Certifications</p>
      <h2 className="mt-4 text-3xl font-medium tracking-tight md:text-5xl">
        Learning, on the record.
      </h2>
      <ul className="mt-12 grid gap-px bg-border md:grid-cols-2 lg:grid-cols-3">
        {certifications.map((a) => (
          <li key={a.event} className="bg-background p-7">
            <div className="flex items-baseline justify-between">
              <span className="text-3xl font-semibold text-signal">{a.place}</span>
              <span className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                {a.date}
              </span>
            </div>
            <h3 className="mt-5 text-lg font-medium">{a.event}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{a.where}</p>
            <p className="mt-4 text-sm">
              <span className="text-muted-foreground">Covered: </span>
              {a.built}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="wrap grid gap-14 py-24 lg:grid-cols-[1fr_1fr]">
      <div>
        <p className="eyebrow">About</p>
        <h2 className="mt-4 text-3xl font-medium leading-snug tracking-tight md:text-4xl">
          {aboutText}
        </h2>
        <div className="mt-10">
          <p className="eyebrow">What I take on</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {services.map((s) => (
              <li key={s} className="border border-border px-4 py-2 text-sm text-muted-foreground">
                {s}
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-10">
          <p className="eyebrow">Interests</p>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
            {interests.map((i) => (
              <li key={i} className="text-sm text-muted-foreground">
                {i}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <ul className="self-end">
        {timeline.map((t) => (
          <li
            key={t.title}
            className="flex items-baseline justify-between gap-6 border-t border-border py-5"
          >
            <div>
              <h3 className="font-medium">{t.title}</h3>
              <p className="text-sm text-muted-foreground">{t.meta}</p>
            </div>
            <span className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
              {t.when}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Contact() {
  return <ContactShowcase />;
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border py-8">
      <div className="wrap flex flex-wrap items-center justify-between gap-4 text-xs uppercase tracking-[0.16em] text-muted-foreground">
        <span>{profile.name}</span>
        <span>
          © {new Date().getFullYear()} · {profile.location}
        </span>
      </div>
    </footer>
  );
}
