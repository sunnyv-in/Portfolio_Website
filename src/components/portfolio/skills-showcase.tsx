import React, { useState } from "react";
import "./skills-showcase.css";

type Skill = {
  name: string;
  logo: string;
};

type SkillCategory = {
  id: string;
  number: string;
  title: string;
  description: string;
  skills: Skill[];
};

const DEVICON =
  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";

const categories: SkillCategory[] = [
  {
    id: "languages",
    number: "01",
    title: "Languages",
    description: "Languages I use to build and understand software.",
    skills: [
      {
        name: "Python",
        logo: `${DEVICON}/python/python-original.svg`,
      },
      {
        name: "C",
        logo: `${DEVICON}/c/c-original.svg`,
      },
      {
        name: "JavaScript",
        logo: `${DEVICON}/javascript/javascript-plain.svg`,
      },
      {
        name: "HTML",
        logo: `${DEVICON}/html5/html5-plain.svg`,
      },
      {
        name: "CSS",
        logo: `${DEVICON}/css3/css3-plain.svg`,
      },
    ],
  },

  {
    id: "libraries",
    number: "02",
    title: "Libraries",
    description: "Libraries I use across my projects.",
    skills: [
      {
        name: "NumPy",
        logo: `${DEVICON}/numpy/numpy-original.svg`,
      },
      {
        name: "Pandas",
        logo: `${DEVICON}/pandas/pandas-original.svg`,
      },
      {
        name: "Matplotlib",
        logo: `${DEVICON}/matplotlib/matplotlib-plain.svg`,
      },
      {
        name: "EasyOCR",
        logo: `${DEVICON}/python/python-original.svg`,
      },
      {
        name: "OpenCV",
        logo: `${DEVICON}/opencv/opencv-original.svg`,
      },
    ],
  },

  {
    id: "tools",
    number: "03",
    title: "Tools",
    description: "Tools I use to build, design and collaborate.",
    skills: [
      {
        name: "Git",
        logo: `${DEVICON}/git/git-original.svg`,
      },
      {
        name: "GitHub",
        logo: `${DEVICON}/github/github-original.svg`,
      },
      {
        name: "VS Code",
        logo: `${DEVICON}/vscode/vscode-original.svg`,
      },
      {
        name: "Canva",
        logo: `${DEVICON}/canva/canva-original.svg`,
      },
      {
        name: "Figma",
        logo: `${DEVICON}/figma/figma-original.svg`,
      },
      {
        name: "Slack",
        logo: `${DEVICON}/slack/slack-original.svg`,
      },
    ],
  },
];

export function SkillsShowcase() {
  const [activeCategory, setActiveCategory] = useState("languages");

  const active =
    categories.find((category) => category.id === activeCategory) ??
    categories[0];

  return (
    <section id="skills" className="skills-showcase">
      <div className="skills-showcase__inner">

        {/* HEADER */}
        <div className="skills-showcase__header">
          <span className="skills-showcase__eyebrow">
            THE TOOLBOX
          </span>

          <h2>
            Skills that <span>build</span> things.
          </h2>

          <p>
            Hover over a category to release the technologies I
            use across my projects.
          </p>
        </div>

        {/* MAIN STAGE */}
        <div className="skills-showcase__stage">

          {/* CATEGORY LIST */}
          <div className="skills-showcase__categories">
            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                className={`skills-category ${
                  activeCategory === category.id
                    ? "skills-category--active"
                    : ""
                }`}
                onMouseEnter={() =>
                  setActiveCategory(category.id)
                }
                onFocus={() =>
                  setActiveCategory(category.id)
                }
                onClick={() =>
                  setActiveCategory(category.id)
                }
                aria-pressed={activeCategory === category.id}
              >
                <span className="skills-category__number">
                  {category.number}
                </span>

                <span className="skills-category__content">
                  <strong>{category.title}</strong>

                  <small>
                    {category.description}
                  </small>
                </span>

                <span className="skills-category__arrow">
                  ↗
                </span>
              </button>
            ))}
          </div>

          {/* CUBE FIELD */}
          <div
            className={`skills-cloud skills-cloud--${active.id}`}
            aria-live="polite"
          >
            {active.skills.map((skill, index) => (
              <div
                key={skill.name}
                className="skill-cube"
                style={
                  {
                    "--cube-index": index,
                  } as React.CSSProperties
                }
              >
                <div className="skill-cube__inner">

                  {/* FRONT */}
                  <div className="skill-cube__face skill-cube__face--front">
                    <img
                      src={skill.logo}
                      alt={`${skill.name} logo`}
                      draggable="false"
                    />
                  </div>

                  {/* BACK */}
                  <div className="skill-cube__face skill-cube__face--back">
                    <img
                      src={skill.logo}
                      alt=""
                      draggable="false"
                    />
                  </div>

                  {/* RIGHT */}
                  <div className="skill-cube__face skill-cube__face--right">
                    <img
                      src={skill.logo}
                      alt=""
                      draggable="false"
                    />
                  </div>

                  {/* LEFT */}
                  <div className="skill-cube__face skill-cube__face--left">
                    <img
                      src={skill.logo}
                      alt=""
                      draggable="false"
                    />
                  </div>

                  {/* TOP */}
                  <div className="skill-cube__face skill-cube__face--top">
                    <img
                      src={skill.logo}
                      alt=""
                      draggable="false"
                    />
                  </div>

                  {/* BOTTOM */}
                  <div className="skill-cube__face skill-cube__face--bottom">
                    <img
                      src={skill.logo}
                      alt=""
                      draggable="false"
                    />
                  </div>

                </div>

                <span className="skill-cube__label">
                  {skill.name}
                </span>
              </div>
            ))}

            {/* CENTRAL GLOW */}
            <div className="skills-cloud__orb" />
          </div>
        </div>

        {/* FOOTER */}
        <div className="skills-showcase__footer">
          <span>
            {active.number} /{" "}
            {String(categories.length).padStart(2, "0")}
          </span>

          <span className="skills-showcase__footer-line" />

          <span>MOVE BETWEEN CATEGORIES</span>
        </div>

      </div>
    </section>
  );
}