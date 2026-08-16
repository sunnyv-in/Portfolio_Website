import { useEffect, useRef, useState, useLayoutEffect,} from "react";
import { createPortal } from "react-dom";
import "./recognition.css";
import ProjectGallery from "@/components/portfolio/project-gallery";
import { SkillsShowcase } from "@/components/portfolio/skills-showcase";
import "./contact-showcase.css";
import { ContactShowcase } from "./contact-showcase";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import {
  profile,
  projects,
  skillGroups,
  marqueeItems,
  certifications,
  timeline,
  services,
  interests,
  workEyebrow,
  methodHeading,
  method,
  stackIntro,
  aboutText,
  projectDetails,
} from "@/data/portfolio";

/* =========================================================
   NAVIGATION
========================================================= */

const nav = [
  { label: "Work", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "About", href: "#about" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

/* =========================================================
   SITE HEADER
========================================================= */

export function SiteHeader() {
  const [isVisible, setIsVisible] = useState(true);

  const lastScrollY = useRef(0);
  const ticking = useRef(false);

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const handleScroll = () => {
      if (ticking.current) return;

      ticking.current = true;

      window.requestAnimationFrame(() => {
        const currentScrollY = window.scrollY;
        const previousScrollY = lastScrollY.current;

        if (currentScrollY <= 10) {
          setIsVisible(true);
        } else if (currentScrollY > previousScrollY) {
          setIsVisible(false);
        } else if (currentScrollY < previousScrollY) {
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

  const header = (
    <header
      aria-label="Main navigation"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 99999,
        transform: isVisible
          ? "translate3d(0, 0, 0)"
          : "translate3d(0, -120%, 0)",
        transition:
          "transform 450ms cubic-bezier(0.16, 1, 0.3, 1)",
        willChange: "transform",
        pointerEvents: isVisible ? "auto" : "none",
      }}
    >
      <div
        className="
          mx-auto
          flex
          h-[76px]
          w-full
          items-center
          justify-between
          px-8

          md:px-12

          lg:px-14
        "
      >

        {/* =========================
            LEFT — LOGO
        ========================== */}

        <a
          href="#top"
          aria-label="Sunny Verma home"
          className="
            shrink-0
            text-[28px]
            font-normal
            leading-none
            tracking-[-0.04em]
            text-foreground
            transition-opacity
            duration-300
            hover:opacity-70
          "
          style={{
            fontFamily:
              '"Instrument Serif", Georgia, serif',
          }}
        >
          SV<span className="text-signal">.</span>
        </a>


        {/* =========================
            CENTER — NAV PILL
        ========================== */}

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
              border-white/[0.10]
              bg-black/[0.45]
              p-1
              backdrop-blur-xl
            "
          >
            <ul className="flex items-center">

              {nav.map((item, index) => (
                <li key={item.href}>

                  <a
                    href={item.href}
                    className={`
                      block
                      rounded-full
                      px-5
                      py-2.5
                      text-[11px]
                      font-semibold
                      uppercase
                      tracking-[0.14em]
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
                            hover:bg-white/[0.06]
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


        {/* =========================
            RIGHT — RESUME + STATUS
        ========================== */}

        <div className="flex items-center gap-5">

          <a
            href="/resume/Sunny-Verma-Resume.pdf"
            download
            className="
              hidden
              items-center
              gap-2
              rounded-full
              border
              border-white/[0.12]
              px-5
              py-2.5
              text-[10px]
              font-semibold
              uppercase
              tracking-[0.13em]
              text-foreground
              transition-all
              duration-300
              hover:border-signal
              hover:bg-signal
              hover:text-signal-foreground

              sm:inline-flex
            "
          >
            Resume
            <span aria-hidden>↓</span>
          </a>

          <a
            href="#contact"
            className="
              flex
              items-center
              gap-2
              text-[11px]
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
                h-2
                w-2
                rounded-full
                bg-signal
                shadow-[0_0_12px_var(--signal)]
              "
            />

            <span className="hidden sm:inline">
              Available
            </span>
          </a>

        </div>

      </div>
    </header>
  );

  if (typeof document === "undefined") {
    return null;
  }

  return createPortal(header, document.body);
}

/* =========================================================
   HERO
========================================================= */

export function Hero() {
  return (
    <section
      id="top"
      className="
        relative
        flex
        min-h-[640px]
        flex-col
        justify-center
        overflow-hidden
        pt-24
        pb-8

        md:min-h-[700px]
        md:pt-28
      "
    >
      <div className="wrap relative z-10">

        {/* TAGLINE */}

        <p className="eyebrow rise">
          {profile.tagline}
        </p>

        {/* NAME */}

        <h1
  className="
    rise
    mt-3
    whitespace-nowrap
    font-serif
    text-[11vw]
    font-normal
    uppercase
    leading-[0.88]
    tracking-[-0.065em]

    md:text-[8vw]
    lg:text-[7.6vw]
  "
  style={{
    fontFamily: '"Instrument Serif", Georgia, serif',
  }}
>
  {profile.name}
</h1>

        {/* DIVIDER */}

        <div
          className="
            mt-4
            h-px
            w-full
            bg-white/[0.10]

            md:mt-5
          "
        />

        {/* LOWER HERO */}

        <div
          className="
            mt-5
            grid
            gap-5

            md:grid-cols-[1fr_auto]
            md:items-end
            md:gap-7
          "
        >

          {/* DESCRIPTION */}

          <div className="max-w-[680px]">
            <h2
              className="
                text-xl
                font-semibold
                tracking-tight
                text-foreground

                sm:text-2xl
                md:text-3xl
              "
            >
              AI/ML Developer
              <span className="text-signal">
                {" • "}
              </span>
              Problem Solver
              <span className="text-signal">
                {" • "}
              </span>
              Tech Enthusiast
            </h2>

            <p
              className="
                mt-2
                max-w-[650px]
                text-sm
                leading-relaxed
                text-muted-foreground

                sm:text-base
                md:text-lg
              "
            >
              {profile.intro}
            </p>
          </div>

          {/* ACTION BUTTONS */}

          <div
            className="
              flex
              flex-wrap
              gap-2

              md:max-w-[620px]
              md:justify-end
            "
          >

            {/* VIEW MY WORK */}

            <a
              href="#work"
              className="
                inline-flex
                items-center
                justify-center
                gap-2.5
                rounded-full
                border
                border-signal
                bg-signal
                px-5
                py-3
                text-[10px]
                font-bold
                uppercase
                tracking-[0.13em]
                text-signal-foreground
                transition-all
                duration-300

                hover:scale-[1.02]
                hover:shadow-[0_0_30px_rgba(184,255,0,0.20)]

                sm:px-6
                sm:py-3.5
                sm:text-[11px]
              "
            >
              View My Work
              <span aria-hidden>→</span>
            </a>

            {/* DOWNLOAD RESUME */}

            <a
              href="/resume/Sunny-Verma-Resume.pdf"
              download
              className="
                inline-flex
                items-center
                justify-center
                gap-2.5
                rounded-full
                border
                border-white/[0.14]
                bg-black/[0.20]
                px-5
                py-3
                text-[10px]
                font-bold
                uppercase
                tracking-[0.13em]
                text-foreground
                backdrop-blur-md
                transition-all
                duration-300

                hover:border-signal
                hover:bg-white/[0.05]

                sm:px-6
                sm:py-3.5
                sm:text-[11px]
              "
            >
              Download Resume
              <span aria-hidden>↓</span>
            </a>

            {/* GET IN TOUCH */}

            <a
              href="#contact"
              className="
                inline-flex
                items-center
                justify-center
                gap-2.5
                rounded-full
                border
                border-white/[0.14]
                bg-black/[0.20]
                px-5
                py-3
                text-[10px]
                font-bold
                uppercase
                tracking-[0.13em]
                text-foreground
                backdrop-blur-md
                transition-all
                duration-300

                hover:border-signal
                hover:bg-white/[0.05]

                sm:px-6
                sm:py-3.5
                sm:text-[11px]
              "
            >
              Get In Touch
              <span aria-hidden>↗</span>
            </a>

          </div>
        </div>

        {/* DYNAMIC STATS */}

        <Stats />

      </div>
    </section>
  );
}

/* =========================================================
   DYNAMIC STATS
========================================================= */

export function Stats() {
  const projectCount = projects.length;
  const certificationCount = certifications.length;

  const stats = [
    {
      value: String(projectCount).padStart(2, "0"),
      label: "Projects Built",
      detail: "AI, web and systems",
    },
    {
      value: String(certificationCount).padStart(2, "0"),
      label: "Certifications",
      detail: "Courses & credentials",
    },
  ];

  return (
    <div
      className="
        mt-8
        grid
        grid-cols-1
        overflow-hidden
        rounded-[22px]
        border
        border-white/[0.10]
        bg-white/[0.025]
        backdrop-blur-md

        sm:grid-cols-2

        md:mt-10
      "
    >
      {stats.map((stat, index) => (
        <div
          key={stat.label}
          className={`
            min-h-[118px]
            p-5

            md:min-h-[125px]
            md:p-6

            ${
              index !== 0
                ? "border-t border-white/[0.08] sm:border-l sm:border-t-0"
                : ""
            }
          `}
        >
          <div
            className="
              text-4xl
              font-semibold
              tracking-[-0.04em]
              text-signal

              md:text-5xl
            "
          >
            {stat.value}
          </div>

          <p
            className="
              mt-1.5
              text-sm
              font-medium
              text-foreground
            "
          >
            {stat.label}
          </p>

          <p
            className="
              mt-1
              text-xs
              text-muted-foreground
            "
          >
            {stat.detail}
          </p>
        </div>
      ))}
    </div>
  );
}

/* =========================================================
   METHOD
========================================================= */

export function Method() {
  return (
    <section
      id="method"
      className="wrap py-24"
    >
      <p className="eyebrow">
        How I build
      </p>

      <h2
        className="
          mt-4
          max-w-3xl
          text-3xl
          font-medium
          leading-snug
          tracking-tight

          md:text-5xl
        "
      >
        {methodHeading}
      </h2>

      <ol
        className="
          mt-14
          grid
          gap-px
          overflow-hidden
          rounded-[24px]
          bg-border

          sm:grid-cols-2
          lg:grid-cols-5
        "
      >
        {method.map((m) => (
          <li
            key={m.step}
            className="
              bg-background
              p-6
            "
          >
            <span
              className="
                text-[13px]
                tracking-[0.2em]
                text-signal
              "
            >
              {m.step}
            </span>

            <h3
              className="
                mt-4
                text-lg
                font-medium
              "
            >
              {m.title}
            </h3>

            <p
              className="
                mt-2
                text-sm
                leading-relaxed
                text-muted-foreground
              "
            >
              {m.detail}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* =========================================================
   WORK
========================================================= */

export function Work() {
  return (
    <section
      id="work"
      className="wrap py-24"
    >
      <div
        className="
          flex
          items-baseline
          justify-between
          gap-6
          border-b
          border-border
          pb-6
        "
      >
        <h2
          className="
            text-3xl
            font-medium
            tracking-tight

            md:text-5xl
          "
        >
          The work
        </h2>

        <p className="eyebrow">
          {projects.length} projects · AI, web and C
        </p>
      </div>

      <div className="mt-10">
        <ProjectGallery projects={projects} />
      </div>

      {projectDetails.length > 0 && (
        <div
          className="
            mt-16
            grid
            gap-px
            overflow-hidden
            rounded-[24px]
            bg-border

            md:grid-cols-2
          "
        >
          {projectDetails.map((d) => (
            <div
              key={d.name}
              className="
                bg-background
                p-7
              "
            >
              <h3
                className="
                  text-lg
                  font-medium
                "
              >
                {d.name}
              </h3>

              <ul
                className="
                  mt-5
                  space-y-3
                "
              >
                {d.points.map((pt) => (
                  <li
                    key={pt}
                    className="
                      flex
                      gap-3
                      text-sm
                      leading-relaxed
                      text-muted-foreground
                    "
                  >
                    <span className="text-signal">
                      —
                    </span>

                    <span>
                      {pt}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

/* =========================================================
   MARQUEE
========================================================= */

export function Marquee() {
  const items = [
    ...marqueeItems,
    ...marqueeItems,
    ...marqueeItems,
    ...marqueeItems,
  ];

  return (
    <div
      className="
        overflow-hidden
        border-y
        border-border
        py-5
      "
    >
      <div className="marquee-track">
        {items.map((text, index) => (
          <span
            key={`${text}-${index}`}
            className="
              text-[13px]
              font-medium
              uppercase
              tracking-[0.2em]
              text-muted-foreground
            "
          >
            {text}

            <span className="text-signal">
              {" · "}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   SKILLS
========================================================= */

export function Skills() {
  return <SkillsShowcase />;
}

/* =========================================================
   RECOGNITION / ACHIEVEMENTS
========================================================= */

gsap.registerPlugin(ScrollTrigger);

const RECOGNITION_DESKTOP_QUERY = "(min-width: 641px)";
const RECOGNITION_MOBILE_QUERY = "(max-width: 640px)";

export function Recognition() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const cardStageRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const cardStage = cardStageRef.current;

    if (!section || !cardStage) return;

    const rows = gsap.utils.toArray<HTMLElement>(
      ".recognition-row",
      cardStage
    );

    if (!rows.length) return;

    const mm = gsap.matchMedia();

    /* ======================================================
       DESKTOP / TABLET
       Pinned stacked-card animation.
    ====================================================== */

    mm.add(RECOGNITION_DESKTOP_QUERY, () => {
      /*
       * Keep the first row visible immediately.
       * Other rows start hidden.
       */

      rows.forEach((row, index) => {
        const details = row.querySelectorAll<HTMLElement>(
          ".recognition-card-content, .recognition-year"
        );

        if (index === 0) {
          gsap.set(row, {
            y: 0,
            opacity: 1,
            scale: 1,
            filter: "blur(0px)",
          });

          gsap.set(details, {
            opacity: 1,
          });
        } else {
          gsap.set(row, {
            y: 70,
            opacity: 0,
            scale: 0.97,
            filter: "blur(14px)",
          });

          gsap.set(details, {
            opacity: 1,
          });
        }
      });

      const revealDistance =
        Math.max(rows.length - 1, 1) *
        window.innerHeight *
        1.05;

      const tl = gsap.timeline({
        defaults: {
          ease: "power2.out",
        },

        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${revealDistance}`,

          /*
           * Keep the existing flow:
           * the whole achievements section is pinned.
           */
          pin: true,
          pinSpacing: true,

          scrub: 0.35,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      rows.forEach((row, index) => {
        if (index === 0) return;

        const position =
          index === 1
            ? 0
            : "+=0.05";

        /*
         * Only the currently active row should show its
         * certificate text.
         *
         * When the next row enters, the previous row keeps
         * its number visible but its title/provider/covered
         * text and year disappear.
         */
        const previousRow = rows[index - 1];

        if (!previousRow) return;

        const previousDetails =
          previousRow.querySelectorAll<HTMLElement>(
            ".recognition-card-content, .recognition-year"
          );

        const currentDetails =
          row.querySelectorAll<HTMLElement>(
            ".recognition-card-content, .recognition-year"
          );

        /*
         * Hide previous row's text while the next row enters.
         */
        tl.to(
          previousDetails,
          {
            opacity: 0,
            duration: 0.35,
            ease: "power2.out",
          },
          position
        );

        /*
         * Reveal the next row.
         *
         * Larger offset leaves a clean strip where only the
         * milestone number of the previous row remains visible.
         */
        tl.to(
          row,
          {
            y: index * 54,
            opacity: 1,
            scale: 1,
            filter: "blur(0px)",
            duration: 1,
            ease: "power2.out",
          },
          position
        );

        /*
         * Make sure the newly active row's text is visible.
         */
        tl.to(
          currentDetails,
          {
            opacity: 1,
            duration: 0.25,
            ease: "power2.out",
          },
          position
        );
      });

      return () => {
        rows.forEach((row) => {
          gsap.set(row, {
            clearProps: "all",
          });

          const details = row.querySelectorAll<HTMLElement>(
            ".recognition-card-content, .recognition-year"
          );

          gsap.set(details, {
            clearProps: "all",
          });
        });
      };
    });

    /* ======================================================
       MOBILE
       Normal document flow — no pinning.
    ====================================================== */

    mm.add(RECOGNITION_MOBILE_QUERY, () => {
      rows.forEach((row) => {
        gsap.fromTo(
          row,
          {
            opacity: 0,
            y: 24,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power2.out",

            scrollTrigger: {
              trigger: row,
              start: "top 90%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      return () => {
        rows.forEach((row) => {
          gsap.set(row, {
            clearProps: "all",
          });
        });
      };
    });

    /*
     * Recalculate after fonts/layout settle.
     */
    const refresh = () => {
      ScrollTrigger.refresh();
    };

    let fontsCancelled = false;

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!fontsCancelled) {
          refresh();
        }
      });
    }

    window.addEventListener("load", refresh);

    /*
     * Preserve the direct #achievements navigation fix.
     */
    if (window.location.hash === "#achievements") {
      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
        section.scrollIntoView({
          block: "start",
        });
      });
    } else {
      requestAnimationFrame(refresh);
    }

    return () => {
      fontsCancelled = true;
      window.removeEventListener("load", refresh);
      mm.revert();
    };
  }, []);

  /*
   * Split certifications into groups of three.
   */
  const rows: typeof certifications[] = [];

  for (
    let i = 0;
    i < certifications.length;
    i += 3
  ) {
    rows.push(
      certifications.slice(i, i + 3)
    );
  }

  return (
    <section
      ref={sectionRef}
      id="achievements"
      className="recognition-section"
    >
      <div className="recognition-stage">

        {/* ==================================================
            HEADING
        ================================================== */}

        <div className="recognition-heading wrap">
          <p className="eyebrow">
            ACHIEVEMENTS & CERTIFICATIONS
          </p>

          <h2>
            Milestones that matter.
          </h2>
        </div>

        {/* ==================================================
            CARD STACKING AREA
        ================================================== */}

        <div
          ref={cardStageRef}
          className="recognition-card-stage"
        >
          {rows.map((row, rowIndex) => (
            <div
              key={`recognition-row-${rowIndex}`}
              className={
                rowIndex === 0
                  ? "recognition-row recognition-row--first"
                  : "recognition-row"
              }
              style={{
                zIndex: 20 + rowIndex,
              }}
            >
              <div className="recognition-grid">
                {row.map((cert, cardIndex) => {
                  const number =
                    rowIndex * 3 +
                    cardIndex +
                    1;

                  return (
                    <article
                      key={`${cert.event}-${number}`}
                      className="recognition-card"
                    >
                      <span
                        className="
                          recognition-corner
                          recognition-corner-top
                        "
                      />

                      <span
                        className="
                          recognition-corner
                          recognition-corner-bottom
                        "
                      />

                      <span className="recognition-glow" />

                      <div className="recognition-card-inner">

                        <div className="recognition-card-top">
                          <span className="recognition-number">
                            {String(number).padStart(
                              2,
                              "0"
                            )}
                          </span>

                          <span className="recognition-year">
                            {cert.date}
                          </span>
                        </div>

                        <div className="recognition-card-content">
                          <h3>
                            {cert.event}
                          </h3>

                          <p className="recognition-provider">
                            {cert.where}
                          </p>

                          <p className="recognition-covered">
                            <span>
                              Covered:
                            </span>{" "}
                            {cert.built}
                          </p>
                        </div>

                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   ABOUT
========================================================= */

/* =========================================================
   ABOUT
========================================================= */

export function About() {
  return (
    <section
      id="about"
      className="
        relative
        overflow-hidden
        border-t
        border-border
        py-24
        md:py-32
      "
    >
      <div className="wrap">

        {/* =================================================
            HEADER
        ================================================= */}

        <div
          className="
            grid
            gap-8
            lg:grid-cols-[0.8fr_2fr]
            lg:items-end
          "
        >
          <div>
            <p className="eyebrow">
              About Me
            </p>
          </div>

          <div>
            <h2
              className="
                max-w-5xl
                text-4xl
                font-medium
                leading-[0.95]
                tracking-[-0.04em]

                sm:text-5xl
                md:text-6xl
                lg:text-7xl
              "
              style={{
                fontFamily:
                  '"Instrument Serif", Georgia, serif',
              }}
            >
              The person behind
              <span className="text-signal">
                {" "}
                the projects.
              </span>
            </h2>
          </div>
        </div>

        {/* =================================================
            INTRO
        ================================================= */}

        <div
          className="
            mt-16
            grid
            gap-12

            lg:grid-cols-[1.2fr_0.8fr]
            lg:gap-20
          "
        >
          <div>
            <p
              className="
                max-w-3xl
                text-xl
                leading-relaxed
                text-foreground

                md:text-2xl
              "
            >
              I'm Sunny Verma, a B.Tech CS-AIML student
              from Delhi who enjoys building things that
              I can call my own.
            </p>

            <p
              className="
                mt-6
                max-w-2xl
                text-base
                leading-8
                text-muted-foreground

                md:text-lg
              "
            >
              I'm still figuring out exactly where
              technology will take me, but I know that
              I enjoy turning an idea into something real
              and learning through the process of making it.
            </p>
          </div>

          {/* PERSONAL SIDE */}

          <div
            className="
              rounded-[24px]
              border
              border-white/[0.10]
              bg-white/[0.025]
              p-6
              backdrop-blur-md

              md:p-8
            "
          >
            <p className="eyebrow">
              Beyond Technology
            </p>

            <p
              className="
                mt-5
                text-sm
                leading-7
                text-muted-foreground

                md:text-base
              "
            >
              When I'm away from code, I enjoy going
              out, playing games, watching anime, reading
              manga and listening to music.
            </p>

            <div
              className="
                mt-7
                flex
                flex-wrap
                gap-2
              "
            >
              {[
                "🎮 Games",
                "🎌 Anime",
                "📖 Manga",
                "🎵 Music",
                "🌆 Outing",
              ].map((interest) => (
                <span
                  key={interest}
                  className="
                    rounded-full
                    border
                    border-white/[0.10]
                    bg-black/[0.20]
                    px-4
                    py-2
                    text-xs
                    text-muted-foreground
                    transition-all
                    duration-300

                    hover:border-signal
                    hover:text-foreground
                  "
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* =================================================
            HOW I LEARN
        ================================================= */}

        <div
          className="
            mt-24
            grid
            gap-10

            lg:grid-cols-[0.7fr_1.3fr]
            lg:gap-20
          "
        >
          <div>
            <p className="eyebrow">
              How I Learn
            </p>

            <h3
              className="
                mt-4
                text-3xl
                font-medium
                tracking-tight

                md:text-4xl
              "
            >
              I learn best by building.
            </h3>
          </div>

          <div>
            <p
              className="
                max-w-3xl
                text-lg
                leading-8
                text-foreground

                md:text-xl
              "
            >
              Every project brings a different challenge,
              and those challenges are where I learn the
              most.
            </p>

            <p
              className="
                mt-5
                max-w-3xl
                text-base
                leading-8
                text-muted-foreground

                md:text-lg
              "
            >
              Whether something works on the first attempt
              or completely breaks, I enjoy figuring out
              why, learning from the problem and making it
              work.
            </p>

            <div
              className="
                mt-8
                flex
                flex-wrap
                gap-3
              "
            >
              {[
                "Learn",
                "Build",
                "Break",
                "Understand",
                "Improve",
              ].map((step, index) => (
                <div
                  key={step}
                  className="
                    flex
                    items-center
                    gap-3
                  "
                >
                  <span
                    className="
                      flex
                      h-9
                      w-9
                      items-center
                      justify-center
                      rounded-full
                      border
                      border-signal/40
                      text-xs
                      font-semibold
                      text-signal
                    "
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span
                    className="
                      text-sm
                      text-muted-foreground
                    "
                  >
                    {step}
                  </span>

                  {index < 4 && (
                    <span
                      className="
                        hidden
                        text-signal/50
                        sm:inline
                      "
                    >
                      →
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* =================================================
            WHY AI / ML
        ================================================= */}

        <div
          className="
            mt-24
            overflow-hidden
            rounded-[28px]
            border
            border-white/[0.10]
            bg-white/[0.025]
          "
        >
          <div
            className="
              grid

              lg:grid-cols-[1fr_1.2fr]
            "
          >
            <div
              className="
                border-b
                border-white/[0.08]
                p-7

                md:p-10

                lg:border-b-0
                lg:border-r
              "
            >
              <p className="eyebrow">
                Why CS + AI/ML?
              </p>

              <h3
                className="
                  mt-5
                  text-3xl
                  font-medium
                  leading-tight
                  tracking-tight

                  md:text-4xl
                "
              >
                Technology with
                <span className="text-signal">
                  {" "}
                  real-world reach.
                </span>
              </h3>
            </div>

            <div className="p-7 md:p-10">
              <p
                className="
                  text-base
                  leading-8
                  text-foreground

                  md:text-lg
                "
              >
                I chose Computer Science with Artificial
                Intelligence and Machine Learning because
                I see AI as a future-oriented technology
                with applications far beyond software.
              </p>

              <p
                className="
                  mt-5
                  text-base
                  leading-8
                  text-muted-foreground

                  md:text-lg
                "
              >
                From agriculture and manufacturing to
                healthcare and other industries, intelligent
                systems can change how real-world problems
                are approached and solved.
              </p>

              <div
                className="
                  mt-8
                  grid
                  grid-cols-2
                  gap-px
                  overflow-hidden
                  rounded-2xl
                  border
                  border-white/[0.08]
                  bg-white/[0.08]

                  sm:grid-cols-4
                "
              >
                {[
                  "Agriculture",
                  "Healthcare",
                  "Manufacturing",
                  "Technology",
                ].map((field) => (
                  <div
                    key={field}
                    className="
                      bg-background
                      px-4
                      py-5
                      text-center
                      text-xs
                      font-medium
                      text-muted-foreground
                    "
                  >
                    {field}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* =================================================
            WHAT I'M BUILDING
        ================================================= */}

        <div
          className="
            mt-24
            grid
            gap-10

            lg:grid-cols-[1fr_1.5fr]
            lg:items-center
          "
        >
          <div>
            <p className="eyebrow">
              What I'm Building
            </p>

            <h3
              className="
                mt-4
                text-3xl
                font-medium
                leading-tight
                tracking-tight

                md:text-5xl
              "
            >
              Ideas are more
              interesting when
              they become real.
            </h3>
          </div>

          <div>
            <p
              className="
                max-w-3xl
                text-lg
                leading-8
                text-foreground

                md:text-xl
              "
            >
              My projects are where I put my learning
              into practice.
            </p>

            <p
              className="
                mt-5
                max-w-3xl
                text-base
                leading-8
                text-muted-foreground

                md:text-lg
              "
            >
              I like taking an idea, learning whatever I
              need, dealing with the problems along the way
              and eventually having something I can look at
              and say:
            </p>

            <div
              className="
                mt-8
                border-l-2
                border-signal
                pl-6
              "
            >
              <p
                className="
                  text-2xl
                  font-medium
                  tracking-tight
                  text-foreground

                  md:text-3xl
                "
              >
                "I built this."
              </p>
            </div>
          </div>
        </div>

        {/* =================================================
            WHERE I'M GOING
        ================================================= */}

        <div
          className="
            mt-24
            border-t
            border-border
            pt-16
          "
        >
          <div
            className="
              grid
              gap-10

              lg:grid-cols-[0.7fr_1.3fr]
              lg:gap-20
            "
          >
            <div>
              <p className="eyebrow">
                Where I'm Going
              </p>

              <h3
                className="
                  mt-4
                  text-3xl
                  font-medium
                  tracking-tight

                  md:text-5xl
                "
              >
                Still learning.
                <br />
                Still building.
              </h3>
            </div>

            <div>
              <p
                className="
                  max-w-3xl
                  text-lg
                  leading-8
                  text-foreground

                  md:text-xl
                "
              >
                Over the next few years, I want to grow
                into an AI/ML engineer capable of using
                technology to solve meaningful real-world
                problems.
              </p>

              <div
                className="
                  mt-10
                  flex
                  flex-wrap
                  gap-3
                "
              >
                {[
                  "AI / ML Engineer",
                  "Real-world Problems",
                  "Useful Technology",
                ].map((goal) => (
                  <span
                    key={goal}
                    className="
                      rounded-full
                      border
                      border-signal/30
                      bg-signal/[0.04]
                      px-5
                      py-2.5
                      text-xs
                      font-medium
                      text-foreground
                    "
                  >
                    {goal}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* =================================================
            EXISTING EDUCATION TIMELINE
        ================================================= */}

        <div className="mt-24">
          <div
            className="
              mb-8
              flex
              items-baseline
              justify-between
              gap-6
              border-b
              border-border
              pb-5
            "
          >
            <p className="eyebrow">
              Education
            </p>

            <span
              className="
                text-xs
                uppercase
                tracking-[0.16em]
                text-muted-foreground
              "
            >
              My path so far
            </span>
          </div>

          <ul>
            {timeline.map((item, index) => (
              <li
                key={item.title}
                className="
                  grid
                  gap-4
                  border-b
                  border-border
                  py-6

                  md:grid-cols-[80px_1fr_auto]
                  md:items-center
                "
              >
                <span
                  className="
                    text-sm
                    font-medium
                    text-signal
                  "
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div>
                  <h3
                    className="
                      text-base
                      font-medium

                      md:text-lg
                    "
                  >
                    {item.title}
                  </h3>

                  <p
                    className="
                      mt-1
                      text-sm
                      text-muted-foreground
                    "
                  >
                    {item.meta}
                  </p>
                </div>

                <span
                  className="
                    text-xs
                    uppercase
                    tracking-[0.16em]
                    text-muted-foreground
                  "
                >
                  {item.when}
                </span>
              </li>
            ))}
          </ul>
        </div>

      </div>
    </section>
  );
}


/* =========================================================
   CONTACT
========================================================= */

export function Contact() {
  return <ContactShowcase />;
}

/* =========================================================
   FOOTER
========================================================= */

export function SiteFooter() {
  return (
    <footer
      className="
        border-t
        border-border
        py-8
      "
    >
      <div
        className="
          wrap
          flex
          flex-wrap
          items-center
          justify-between
          gap-4
          text-xs
          uppercase
          tracking-[0.16em]
          text-muted-foreground
        "
      >
        <span>
          {profile.name}
        </span>

        <span>
          © {new Date().getFullYear()} · {profile.location}
        </span>
      </div>
    </footer>
  );
}
