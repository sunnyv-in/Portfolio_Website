import { useEffect, useRef, useState, useLayoutEffect } from "react";
import { createPortal } from "react-dom";
import "./recognition.css";
import ProjectGallery from "@/components/portfolio/project-gallery";
import { SkillsShowcase } from "@/components/portfolio/skills-showcase";
import "./contact-showcase.css";
import { ContactShowcase } from "./contact-showcase";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import BubbleMenu from "@/components/portfolio/bubble-menu";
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
      className="desktop-site-header"
      aria-label="Main navigation"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 99999,
        transform: isVisible ? "translate3d(0, 0, 0)" : "translate3d(0, -120%, 0)",
        transition: "transform 450ms cubic-bezier(0.16, 1, 0.3, 1)",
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
            fontFamily: '"Instrument Serif", Georgia, serif',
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

            <span className="hidden sm:inline">Available</span>
          </a>
        </div>
      </div>
    </header>
  );

  if (typeof document === "undefined") {
    return null;
  }

  return createPortal(
    <>
      {header}

      <BubbleMenu
        logo={
          <span
            style={{
              fontFamily: '"Instrument Serif", Georgia, serif',
              fontSize: "28px",
              lineHeight: 1,
              color: "#f5f5f0",
              letterSpacing: "-0.04em",
            }}
          >
            SV<span style={{ color: "var(--signal)" }}>.</span>
          </span>
        }
        menuAriaLabel="Toggle navigation"
      />
    </>,
    document.body,
  );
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

        <p className="eyebrow rise">{profile.tagline}</p>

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
              <span className="text-signal">{" • "}</span>
              Problem Solver
              <span className="text-signal">{" • "}</span>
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

            ${index !== 0 ? "border-t border-white/[0.08] sm:border-l sm:border-t-0" : ""}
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
    <section id="method" className="wrap py-24">
      <p className="eyebrow">How I build</p>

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
    <section id="work" className="wrap py-24">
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

        <p className="eyebrow">{projects.length} projects · AI, web and C</p>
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
                    <span className="text-signal">—</span>

                    <span>{pt}</span>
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
  const items = [...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems];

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

            <span className="text-signal">{" · "}</span>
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
  const desktopStageRef = useRef<HTMLDivElement | null>(null);
  const mobileStageRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const desktopStage = desktopStageRef.current;
    const mobileStage = mobileStageRef.current;

    if (!section || !desktopStage || !mobileStage) return;

    const mm = gsap.matchMedia();

    /* ======================================================
       DESKTOP / TABLET
       Keep the existing 3-column row architecture.
    ====================================================== */

    mm.add(RECOGNITION_DESKTOP_QUERY, () => {
      const rows = gsap.utils.toArray<HTMLElement>(
        ".recognition-row",
        desktopStage,
      );

      if (!rows.length) return;

      rows.forEach((row, index) => {
        const details = row.querySelectorAll<HTMLElement>(
          ".recognition-card-content, .recognition-year",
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

      const timeline = gsap.timeline({
        defaults: {
          ease: "power2.out",
        },

        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${revealDistance}`,
          pin: true,
          pinSpacing: true,
          scrub: 0.35,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      rows.forEach((row, index) => {
        if (index === 0) return;

        const previousRow = rows[index - 1];

        if (!previousRow) return;

        const position = index === 1 ? 0 : "+=0.05";

        const previousDetails =
          previousRow.querySelectorAll<HTMLElement>(
            ".recognition-card-content, .recognition-year",
          );

        const currentDetails =
          row.querySelectorAll<HTMLElement>(
            ".recognition-card-content, .recognition-year",
          );

        timeline.to(
          previousDetails,
          {
            opacity: 0,
            duration: 0.35,
            ease: "power2.out",
          },
          position,
        );

        timeline.to(
          row,
          {
            y: index * 54,
            opacity: 1,
            scale: 1,
            filter: "blur(0px)",
            duration: 1,
            ease: "power2.out",
          },
          position,
        );

        timeline.to(
          currentDetails,
          {
            opacity: 1,
            duration: 0.25,
            ease: "power2.out",
          },
          position,
        );
      });

      return () => {
        rows.forEach((row) => {
          gsap.set(row, {
            clearProps: "all",
          });

          const details =
            row.querySelectorAll<HTMLElement>(
              ".recognition-card-content, .recognition-year",
            );

          gsap.set(details, {
            clearProps: "all",
          });
        });

        timeline.kill();
      };
    });

    /* ======================================================
       MOBILE
       Flat list of all 7 individual certificates.
       No rows. No display: contents.
    ====================================================== */

    mm.add(RECOGNITION_MOBILE_QUERY, () => {
      const cards = gsap.utils.toArray<HTMLElement>(
        ".recognition-mobile-card",
        mobileStage,
      );

      if (!cards.length) return;

      const cardDetails = cards.map((card) =>
  Array.from(
    card.querySelectorAll<HTMLElement>(
      ".recognition-card-content, .recognition-year",
    ),
  ),
);

      /*
       * Every card occupies the same visual area.
       * The CSS already makes these cards absolute.
       */
      gsap.set(cards, {
        opacity: 0,
        y: 55,
        scale: 0.94,
        filter: "blur(10px)",
        transformOrigin: "center center",
        force3D: true,
      });

      /*
       * Stack order:
       * card 01 is initially on top.
       * As cards are revealed, the newer card receives
       * the highest z-index.
       */
      cards.forEach((card, index) => {
  const details = cardDetails[index];

  gsap.set(card, {
    zIndex: 20 + index,
  });

  if (details) {
    gsap.set(details, {
      opacity: 0,
    });
  }
});

/*
 * First certificate.
 */
const firstCard = cards[0];
const firstDetails = cardDetails[0];

if (!firstCard || !firstDetails) {
  return;
}

gsap.set(firstCard, {
  opacity: 1,
  y: 0,
  scale: 1,
  filter: "blur(0px)",
});

gsap.set(firstDetails, {
  opacity: 1,
});

      /*
       * One scroll step per certificate.
       *
       * Using labels keeps each certificate transition
       * independent instead of chaining the cards with
       * ambiguous ">" positions.
       */
      const timeline = gsap.timeline({
        defaults: {
          ease: "power2.out",
        },

        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () =>
            `+=${Math.max(cards.length - 1, 1) * window.innerHeight * 0.72}`,
          pin: true,
          pinSpacing: true,
          scrub: 0.45,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      for (let index = 1; index < cards.length; index++) {
        const previousCard = cards[index - 1];
        const currentCard = cards[index];

        const previousDetails = cardDetails[index - 1];
        const currentDetails = cardDetails[index];

        if (
          !previousCard ||
          !currentCard ||
          !previousDetails ||
          !currentDetails
        ) {
          continue;
        }

        const label = `certificate-${index}`;

        timeline.addLabel(label);

        /*
         * Previous card moves backward into the stack.
         * Its number remains visible, but its certificate
         * details disappear.
         */
        timeline.to(
          previousDetails,
          {
            opacity: 0,
            duration: 0.3,
          },
          label,
        );

        timeline.to(
          previousCard,
          {
            y: -22,
            scale: 0.92,
            opacity: 0.55,
            filter: "blur(4px)",
            duration: 0.75,
          },
          label,
        );

        /*
         * Current card comes forward.
         */
        timeline.to(
          currentCard,
          {
            opacity: 1,
            y: index * 10,
            scale: 1,
            filter: "blur(0px)",
            duration: 0.75,
          },
          label,
        );

        /*
         * Current certificate details appear slightly after
         * the card itself.
         */
        timeline.to(
          currentDetails,
          {
            opacity: 1,
            duration: 0.3,
          },
          `${label}+=0.42`,
        );
      }

      return () => {
        timeline.kill();

        cards.forEach((card) => {
          gsap.set(card, {
            clearProps: "all",
          });
        });

        cardDetails.forEach((details) => {
          gsap.set(details, {
            clearProps: "all",
          });
        });
      };
    });

    /* ======================================================
       REFRESH AFTER FONTS / PAGE LAYOUT
    ====================================================== */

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

    /* ======================================================
       DIRECT #achievements NAVIGATION FIX
    ====================================================== */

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
   * Desktop only:
   * Keep the existing 3-column grouping.
   */
  const rows: (typeof certifications)[] = [];

  for (let i = 0; i < certifications.length; i += 3) {
    rows.push(certifications.slice(i, i + 3));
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

          <h2>Milestones that matter.</h2>
        </div>

        {/* ==================================================
            DESKTOP
            3-column rows
        ================================================== */}

        <div
          ref={desktopStageRef}
          className="recognition-card-stage recognition-desktop-stage"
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
                    rowIndex * 3 + cardIndex + 1;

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
                            {String(number).padStart(2, "0")}
                          </span>

                          <span className="recognition-year">
                            {cert.date}
                          </span>
                        </div>

                        <div className="recognition-card-content">
                          <h3>{cert.event}</h3>

                          <p className="recognition-provider">
                            {cert.where}
                          </p>

                          <p className="recognition-covered">
                            <span>Covered:</span>{" "}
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

        {/* ==================================================
            MOBILE
            Flat list — ALL certificates individually
        ================================================== */}

        <div
          ref={mobileStageRef}
          className="recognition-mobile-stage"
        >
          {certifications.map((cert, index) => {
            const number = index + 1;

            return (
              <article
                key={`recognition-mobile-${cert.event}-${number}`}
                className="recognition-card recognition-mobile-card"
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
                      {String(number).padStart(2, "0")}
                    </span>

                    <span className="recognition-year">
                      {cert.date}
                    </span>
                  </div>

                  <div className="recognition-card-content">
                    <h3>{cert.event}</h3>

                    <p className="recognition-provider">
                      {cert.where}
                    </p>

                    <p className="recognition-covered">
                      <span>Covered:</span>{" "}
                      {cert.built}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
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

/* =========================================================
   ABOUT
========================================================= */

export function About() {
  return (
    <section
      id="about"
      className="
        wrap
        py-24
      "
    >
      {/* =====================================================
          INTRO
      ===================================================== */}

      <div
        className="
          grid
          gap-12

          lg:grid-cols-[1fr_1fr]
          lg:items-start
        "
      >
        {/* LEFT — INTRO */}

        <div>
          <p className="eyebrow">About Me</p>

          <h2
            className="
              mt-4
              max-w-3xl
              text-4xl
              font-medium
              leading-[1.05]
              tracking-tight

              md:text-5xl
              lg:text-6xl
            "
            style={{
              fontFamily: '"Instrument Serif", Georgia, serif',
            }}
          >
            The person behind the <span className="text-signal">projects.</span>
          </h2>
        </div>

        {/* RIGHT — PERSONAL INTRO */}

        <div
          className="
            lg:pt-12
          "
        >
          <p
            className="
              text-xl
              font-medium
              leading-relaxed
              text-foreground

              md:text-2xl
            "
          >
            I'm Sunny Verma, a B.Tech CS-AIML student from Delhi who enjoys building things I can
            call my own.
          </p>

          <p
            className="
              mt-6
              max-w-2xl
              text-base
              leading-relaxed
              text-muted-foreground

              md:text-lg
            "
          >
            I don't remember exactly when I became interested in programming. What I do know is that
            I enjoy taking an idea, figuring out what I need to learn, dealing with the problems
            along the way, and eventually turning it into something real.
          </p>
        </div>
      </div>

      {/* =====================================================
          BEYOND TECHNOLOGY
      ===================================================== */}

      <div
        className="
          mt-20
          grid
          gap-10

          lg:grid-cols-[1fr_1.5fr]
          lg:items-start
        "
      >
        <div>
          <p className="eyebrow">Beyond Technology</p>

          <h3
            className="
              mt-4
              text-3xl
              font-medium
              tracking-tight

              md:text-4xl
            "
          >
            There's more to me
            <br />
            than code.
          </h3>
        </div>

        <div>
          <p
            className="
              max-w-3xl
              text-lg
              leading-relaxed
              text-muted-foreground

              md:text-xl
            "
          >
            When I'm away from code, I enjoy going out, playing games, watching anime, reading manga
            and listening to music.
          </p>

          <div
            className="
              mt-7
              flex
              flex-wrap
              gap-2
            "
          >
            {["🎮 Games", "🎌 Anime", "📖 Manga", "🎵 Music", "🌆 Outing"].map((interest) => (
              <span
                key={interest}
                className="
                  rounded-full
                  border
                  border-border
                  px-4
                  py-2
                  text-sm
                  text-muted-foreground
                "
              >
                {interest}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* =====================================================
          HOW I LEARN
      ===================================================== */}

      <div
        className="
          mt-24
          grid
          gap-10

          lg:grid-cols-[1fr_1.5fr]
          lg:items-start
        "
      >
        {/* LEFT */}

        <div>
          <p className="eyebrow">How I Learn</p>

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
            I learn best
            <br />
            by building.
          </h3>
        </div>

        {/* RIGHT */}

        <div>
          <p
            className="
              text-xl
              font-medium
              leading-relaxed
              text-foreground

              md:text-2xl
            "
          >
            Every project brings a different challenge, and those challenges are where I learn the
            most.
          </p>

          <p
            className="
              mt-6
              max-w-3xl
              text-base
              leading-relaxed
              text-muted-foreground

              md:text-lg
            "
          >
            Whether something works on the first attempt or completely breaks, I enjoy figuring out
            why, learning from the problem and making it work.
          </p>

          {/* LEARNING PROCESS */}

          <div
            className="
              mt-8
              flex
              flex-wrap
              items-center
              gap-3
              text-sm
              text-muted-foreground
            "
          >
            {[
              ["01", "Learn"],
              ["02", "Build"],
              ["03", "Break"],
              ["04", "Understand"],
              ["05", "Improve"],
            ].map(([number, label], index, array) => (
              <div
                key={number}
                className="
                  flex
                  items-center
                  gap-3
                "
              >
                <span
                  className="
                    flex
                    h-10
                    w-10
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
                  {number}
                </span>

                <span>{label}</span>

                {index < array.length - 1 && <span className="text-signal">→</span>}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* =====================================================
          WHY CS + AI/ML
      ===================================================== */}

      <div
        className="
          mt-24
          overflow-hidden
          rounded-[24px]
          border
          border-border
          bg-white/[0.025]
        "
      >
        <div
          className="
            grid

            lg:grid-cols-[1fr_1.5fr]
          "
        >
          {/* LEFT */}

          <div
            className="
              border-b
              border-border
              p-7

              lg:border-b-0
              lg:border-r
              lg:p-10
            "
          >
            <p className="eyebrow">Why CS + AI/ML?</p>

            <h3
              className="
                mt-5
                max-w-lg
                text-3xl
                font-medium
                leading-tight
                tracking-tight

                md:text-4xl
              "
            >
              Technology with <span className="text-signal">real-world reach.</span>
            </h3>
          </div>

          {/* RIGHT */}

          <div className="p-7 lg:p-10">
            <p
              className="
                text-lg
                font-medium
                leading-relaxed
                text-foreground

                md:text-xl
              "
            >
              I chose Computer Science with AI & ML because I wanted to study a field that is still
              evolving and has the potential to solve problems far beyond traditional software.
            </p>

            <p
              className="
                mt-6
                text-base
                leading-relaxed
                text-muted-foreground

                md:text-lg
              "
            >
              From agriculture and manufacturing to healthcare, I like the idea that what I learn
              can eventually be applied to problems that actually exist outside a screen.
            </p>

            {/* AREAS */}

            <div
              className="
                mt-8
                grid
                overflow-hidden
                rounded-xl
                border
                border-border

                sm:grid-cols-2
                lg:grid-cols-4
              "
            >
              {["Agriculture", "Healthcare", "Manufacturing", "Technology"].map((area) => (
                <div
                  key={area}
                  className="
                    px-4
                    py-4
                    text-center
                    text-sm
                    text-muted-foreground

                    border-b
                    border-border
                    last:border-b-0

                    sm:[&:nth-child(odd)]:border-r
                    lg:border-b-0
                    lg:border-r
                    lg:last:border-r-0
                  "
                >
                  {area}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================
          WHAT I'M BUILDING
      ===================================================== */}

      <div
        className="
          mt-24
          grid
          gap-10

          lg:grid-cols-[1fr_1.5fr]
          lg:items-center
        "
      >
        {/* LEFT */}

        <div>
          <p className="eyebrow">What I'm Building</p>

          <h3
            className="
              mt-4
              max-w-xl
              text-4xl
              font-medium
              leading-tight
              tracking-tight

              md:text-5xl
            "
          >
            Ideas are more
            <br />
            interesting when
            <br />
            they become <span className="text-signal">real.</span>
          </h3>
        </div>

        {/* RIGHT */}

        <div>
          <p
            className="
              text-xl
              font-medium
              leading-relaxed
              text-foreground

              md:text-2xl
            "
          >
            My projects are where I put my learning into practice.
          </p>

          <p
            className="
              mt-6
              text-base
              leading-relaxed
              text-muted-foreground

              md:text-lg
            "
          >
            I like taking an idea, learning whatever I need, dealing with the problems along the way
            and eventually having something I can look at and say:
          </p>

          <div
            className="
              mt-7
              border-l
              border-signal
              pl-6
            "
          >
            <p
              className="
                text-2xl
                font-semibold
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

      {/* =====================================================
          WHERE I'M GOING
      ===================================================== */}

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

            lg:grid-cols-[1fr_1.5fr]
            lg:items-start
          "
        >
          {/* LEFT */}

          <div>
            <p className="eyebrow">Where I'm Going</p>

            <h3
              className="
                mt-4
                text-4xl
                font-medium
                leading-tight
                tracking-tight

                md:text-5xl
              "
            >
              Still learning.
              <br />
              Still building.
            </h3>
          </div>

          {/* RIGHT */}

          <div>
            <p
              className="
                text-xl
                font-medium
                leading-relaxed
                text-foreground

                md:text-2xl
              "
            >
              Over the next few years, I want to grow into an AI/ML engineer capable of using
              technology to solve meaningful real-world problems.
            </p>

            <div
              className="
                mt-8
                flex
                flex-wrap
                gap-2
              "
            >
              {["AI / ML Engineer", "Real-world Problems", "Useful Technology"].map((goal) => (
                <span
                  key={goal}
                  className="
                    rounded-full
                    border
                    border-signal/40
                    px-4
                    py-2
                    text-sm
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

      {/* =====================================================
          EDUCATION
      ===================================================== */}

      <div className="mt-24">
        <div
          className="
            flex
            items-baseline
            justify-between
            gap-6
            border-b
            border-border
            pb-5
          "
        >
          <p className="eyebrow">Education</p>

          <p className="eyebrow">My path so far</p>
        </div>

        <ul>
          {timeline.map((item, index) => (
            <li
              key={item.title}
              className="
                grid
                gap-5
                border-b
                border-border
                py-7

                md:grid-cols-[70px_1fr_auto]
                md:items-center
              "
            >
              {/* NUMBER */}

              <span
                className="
                  text-sm
                  font-semibold
                  text-signal
                "
              >
                {String(index + 1).padStart(2, "0")}
              </span>

              {/* DETAILS */}

              <div>
                <h3
                  className="
                    text-lg
                    font-medium

                    md:text-xl
                  "
                >
                  {item.title}
                </h3>

                <p
                  className="
                    mt-1
                    text-sm
                    text-muted-foreground

                    md:text-base
                  "
                >
                  {item.meta}
                </p>
              </div>

              {/* STATUS */}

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
        <span>{profile.name}</span>

        <span>
          © {new Date().getFullYear()} · {profile.location}
        </span>
      </div>
    </footer>
  );
}
