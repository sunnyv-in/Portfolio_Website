import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import ProjectGallery from "@/components/portfolio/project-gallery";
import { SkillsShowcase } from "@/components/portfolio/skills-showcase";
import "./contact-showcase.css";
import { ContactShowcase } from "./contact-showcase";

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
          mt-3
          flex
          h-[64px]
          w-[calc(100%-24px)]
          items-center
          justify-between
          rounded-full
          border
          border-white/[0.10]
          bg-black/[0.60]
          px-4
          backdrop-blur-xl

          md:mt-4
          md:h-[68px]
          md:w-[calc(100%-40px)]
          md:px-5

          lg:w-[calc(100%-56px)]
        "
      >
        {/* LOGO */}

        <a
          href="#top"
          aria-label="Sunny Verma home"
          className="
            shrink-0
            text-[25px]
            font-normal
            leading-none
            tracking-[-0.04em]
            text-foreground
            transition-opacity
            duration-300
            hover:opacity-70
            md:text-[27px]
          "
          style={{
            fontFamily: '"Instrument Serif", Georgia, serif',
          }}
        >
          SV<span className="text-signal">.</span>
        </a>

        {/* NAVIGATION */}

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
              border-white/[0.08]
              bg-black/[0.35]
              px-1
              py-1
              backdrop-blur-xl
            "
          >
            <ul className="flex items-center gap-0">
              {nav.map((item, index) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={`
                      flex
                      items-center
                      justify-center
                      rounded-full
                      px-4
                      py-2.5
                      text-[10px]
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

                      md:px-5
                    `}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        {/* RIGHT SIDE */}

        <div className="flex items-center gap-2.5">
          {/* RESUME */}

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
              px-4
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

          {/* AVAILABLE */}

          <a
            href="#contact"
            className="
              flex
              items-center
              gap-2
              text-[10px]
              font-bold
              uppercase
              tracking-[0.12em]
              text-signal
              transition-opacity
              duration-300
              hover:opacity-70
            "
          >
            <span className="relative flex h-2.5 w-2.5 items-center justify-center">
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
                  h-1.5
                  w-1.5
                  rounded-full
                  bg-signal
                  shadow-[0_0_12px_var(--signal)]
                "
              />
            </span>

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
        min-h-[650px]
        flex-col
        justify-center
        overflow-hidden
        pt-[82px]
        pb-8

        md:min-h-[720px]
        md:pt-[88px]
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
            mt-2
            whitespace-nowrap
            font-serif
            text-[12vw]
            font-normal
            uppercase
            leading-[0.88]
            tracking-[-0.065em]

            sm:text-[11vw]

            md:mt-1
            md:text-[8.5vw]

            lg:text-[8vw]
          "
          style={{
            fontFamily:
              '"Instrument Serif", Georgia, serif',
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

export function Recognition() {
  return (
    <section
      id="achievements"
      className="wrap py-24"
    >
      <p className="eyebrow">
        Achievements & Certifications
      </p>

      <h2
        className="
          mt-4
          max-w-3xl
          text-3xl
          font-medium
          tracking-tight

          md:text-5xl
        "
      >
        Milestones that matter.
      </h2>

      {certifications.length > 0 ? (
        <ul
          className="
            mt-12
            grid
            gap-4

            md:grid-cols-2
            lg:grid-cols-3
          "
        >
          {certifications.map((certificate) => (
            <li
              key={certificate.event}
              className="
                rounded-[24px]
                border
                border-white/[0.10]
                bg-white/[0.025]
                p-7
                backdrop-blur-md
                transition-all
                duration-300
                hover:border-signal/40
                hover:bg-white/[0.04]
              "
            >
              <div
                className="
                  flex
                  items-baseline
                  justify-between
                "
              >
                <span
                  className="
                    text-3xl
                    font-semibold
                    text-signal
                  "
                >
                  {certificate.place}
                </span>

                <span
                  className="
                    text-xs
                    uppercase
                    tracking-[0.18em]
                    text-muted-foreground
                  "
                >
                  {certificate.date}
                </span>
              </div>

              <h3
                className="
                  mt-5
                  text-lg
                  font-medium
                "
              >
                {certificate.event}
              </h3>

              <p
                className="
                  mt-1
                  text-sm
                  text-muted-foreground
                "
              >
                {certificate.where}
              </p>

              <p className="mt-4 text-sm">
                <span className="text-muted-foreground">
                  Covered:{" "}
                </span>

                {certificate.built}
              </p>
            </li>
          ))}
        </ul>
      ) : (
        <div
          className="
            mt-12
            rounded-[24px]
            border
            border-white/[0.10]
            p-8
            text-sm
            text-muted-foreground
          "
        >
          Certifications will be added here.
        </div>
      )}
    </section>
  );
}

/* =========================================================
   ABOUT
========================================================= */

export function About() {
  return (
    <section
      id="about"
      className="
        wrap
        grid
        gap-14
        py-24

        lg:grid-cols-[1fr_1fr]
      "
    >
      <div>
        <p className="eyebrow">
          About
        </p>

        <h2
          className="
            mt-4
            text-3xl
            font-medium
            leading-snug
            tracking-tight

            md:text-4xl
          "
        >
          {aboutText}
        </h2>

        {/* SERVICES */}

        <div className="mt-10">
          <p className="eyebrow">
            What I take on
          </p>

          <ul
            className="
              mt-4
              flex
              flex-wrap
              gap-2
            "
          >
            {services.map((service) => (
              <li
                key={service}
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
                {service}
              </li>
            ))}
          </ul>
        </div>

        {/* INTERESTS */}

        <div className="mt-10">
          <p className="eyebrow">
            Interests
          </p>

          <ul
            className="
              mt-4
              flex
              flex-wrap
              gap-x-5
              gap-y-2
            "
          >
            {interests.map((interest) => (
              <li
                key={interest}
                className="
                  text-sm
                  text-muted-foreground
                "
              >
                {interest}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* TIMELINE */}

      <ul className="self-end">
        {timeline.map((item) => (
          <li
            key={item.title}
            className="
              flex
              items-baseline
              justify-between
              gap-6
              border-t
              border-border
              py-5
            "
          >
            <div>
              <h3 className="font-medium">
                {item.title}
              </h3>

              <p className="text-sm text-muted-foreground">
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