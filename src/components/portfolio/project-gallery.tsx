"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
  type PointerEvent,
  type WheelEvent,
} from "react";

export type Project = {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
  year: string;
  role: string;
  tech: string[];
  projectUrl?: string;
  githubUrl?: string;
};

type ProjectGalleryProps = {
  projects: Project[];
};

type CardStyle = CSSProperties & {
  "--card-x"?: string;
  "--card-y"?: string;
  "--card-z"?: string;
  "--card-scale"?: string;
  "--card-rotate"?: string;
  "--card-opacity"?: string;
};

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

const mod = (value: number, length: number) =>
  ((value % length) + length) % length;

/**
 * Converts project image values into URLs that work
 * with files stored inside /public/projects.
 *
 * Examples:
 * "medilens.png"           -> "/projects/medilens.png"
 * "/projects/medilens.png" -> "/projects/medilens.png"
 * "public/projects/x.png"  -> "/projects/x.png"
 * "https://..."             -> unchanged
 */
const getProjectImage = (image: string) => {
  if (!image) {
    return "";
  }

  if (image.startsWith("http://") || image.startsWith("https://")) {
    return image;
  }

  let path = image.replace(/^\/+/, "");

  path = path.replace(/^public\//, "");

  if (path.startsWith("projects/")) {
    return `/${path}`;
  }

  return `/projects/${path}`;
};

export default function ProjectGallery({
  projects,
}: ProjectGalleryProps) {
  const [offset, setOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const currentOffset = useRef(0);
  const targetOffset = useRef(0);

  const lastPointerX = useRef(0);
  const pointerDistance = useRef(0);

  const animationFrame = useRef<number | null>(null);
  const wheelTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const total = projects.length;

  /*
   * -------------------------------------------------------
   * CONTINUOUS CAROUSEL ANIMATION
   * -------------------------------------------------------
   */

  useEffect(() => {
    if (total === 0) {
      return;
    }

    const animate = () => {
      const current = currentOffset.current;
      const target = targetOffset.current;

      const difference = target - current;

      if (Math.abs(difference) > 0.0001) {
        currentOffset.current =
          current + difference * 0.16;
      } else {
        currentOffset.current = target;
      }

      setOffset(currentOffset.current);

      animationFrame.current =
        requestAnimationFrame(animate);
    };

    animationFrame.current =
      requestAnimationFrame(animate);

    return () => {
      if (animationFrame.current !== null) {
        cancelAnimationFrame(animationFrame.current);
      }
    };
  }, [total]);

  /*
   * -------------------------------------------------------
   * SNAP TO NEAREST PROJECT
   * -------------------------------------------------------
   */

  const snapToNearest = useCallback(() => {
    if (total === 0) {
      return;
    }

    targetOffset.current =
      Math.round(targetOffset.current);
  }, [total]);

  /*
   * -------------------------------------------------------
   * ACTIVE PROJECT
   * -------------------------------------------------------
   */

  const activeIndex =
    total > 0
      ? mod(Math.round(offset), total)
      : 0;

  const activeProject = projects[activeIndex];

  /*
   * -------------------------------------------------------
   * NEXT / PREVIOUS
   * -------------------------------------------------------
   */

  const next = useCallback(() => {
    targetOffset.current += 1;
  }, []);

  const previous = useCallback(() => {
    targetOffset.current -= 1;
  }, []);

  /*
   * -------------------------------------------------------
   * MOUSE WHEEL
   * -------------------------------------------------------
   */

  const handleWheel = useCallback(
    (event: WheelEvent<HTMLDivElement>) => {
      event.preventDefault();

      if (
        Math.abs(event.deltaY) < 1 &&
        Math.abs(event.deltaX) < 1
      ) {
        return;
      }

      const delta =
        event.deltaY || event.deltaX;

      targetOffset.current += clamp(
        delta * 0.0035,
        -0.75,
        0.75,
      );

      if (wheelTimeout.current) {
        clearTimeout(wheelTimeout.current);
      }

      wheelTimeout.current = setTimeout(() => {
        snapToNearest();
      }, 100);
    },
    [snapToNearest],
  );

  /*
   * -------------------------------------------------------
   * KEYBOARD
   * -------------------------------------------------------
   */

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        next();
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        previous();
      }
    };

    window.addEventListener(
      "keydown",
      handleKeyDown,
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown,
      );
    };
  }, [next, previous]);

  /*
   * -------------------------------------------------------
   * POINTER DOWN
   * -------------------------------------------------------
   */

  const handlePointerDown = (
    event: PointerEvent<HTMLDivElement>,
  ) => {
    if (
      event.pointerType === "mouse" &&
      event.button !== 0
    ) {
      return;
    }

    setIsDragging(true);

    lastPointerX.current = event.clientX;
    pointerDistance.current = 0;

    event.currentTarget.setPointerCapture(
      event.pointerId,
    );
  };

  /*
   * -------------------------------------------------------
   * POINTER MOVE
   *
   * Drag LEFT  -> forward
   * Drag RIGHT -> backward
   * -------------------------------------------------------
   */

  const handlePointerMove = (
    event: PointerEvent<HTMLDivElement>,
  ) => {
    if (!isDragging) {
      return;
    }

    const movement =
      event.clientX - lastPointerX.current;

    pointerDistance.current +=
      Math.abs(movement);

    lastPointerX.current =
      event.clientX;

    /*
     * Higher divisor = slower movement.
     * 180 keeps the carousel controlled.
     */
    targetOffset.current +=
      -movement / 180;

    /*
     * Keep cards visually close to cursor
     * while dragging.
     */
    currentOffset.current +=
      (targetOffset.current -
        currentOffset.current) *
      0.65;

    setOffset(currentOffset.current);
  };

  /*
   * -------------------------------------------------------
   * POINTER UP
   * -------------------------------------------------------
   */

  const handlePointerUp = (
    event: PointerEvent<HTMLDivElement>,
  ) => {
    if (!isDragging) {
      return;
    }

    setIsDragging(false);

    try {
      event.currentTarget.releasePointerCapture(
        event.pointerId,
      );
    } catch {
      // Pointer capture may already be released.
    }

    snapToNearest();
  };

  /*
   * -------------------------------------------------------
   * CARD CLICK
   *
   * Clicking a side card moves it to center.
   *
   * IMPORTANT:
   * There is NO flip anymore.
   * -------------------------------------------------------
   */

  const handleCardClick = (
    event: MouseEvent<HTMLButtonElement>,
    index: number,
  ) => {
    /*
     * If this was actually a drag,
     * don't treat it as a click.
     */
    if (pointerDistance.current > 10) {
      event.preventDefault();
      return;
    }

    const roundedOffset =
      Math.round(targetOffset.current);

    const currentIndex =
      mod(roundedOffset, total);

    let difference =
      index - currentIndex;

    if (difference > total / 2) {
      difference -= total;
    }

    if (difference < -total / 2) {
      difference += total;
    }

    /*
     * Move clicked card to center.
     */
    if (difference !== 0) {
      targetOffset.current +=
        difference;
    }
  };

  /*
   * -------------------------------------------------------
   * CARD POSITION
   * -------------------------------------------------------
   */

  const getCardStyle = (
    index: number,
  ): CardStyle => {
    if (total === 0) {
      return {};
    }

    let relative =
      index - offset;

    /*
     * Circular wrapping.
     */
    while (relative > total / 2) {
      relative -= total;
    }

    while (relative < -total / 2) {
      relative += total;
    }

    const abs =
      Math.abs(relative);

    /*
     * Cards farther than this are still
     * technically present but visually faded.
     */
    const visibleDistance =
      Math.min(abs, 4);

    /*
     * Circular path.
     *
     * Smaller radiusX keeps cards
     * closer to the center.
     */
    const angleStep =
  Math.PI / 6;

const angle =
  relative * angleStep;

const radiusX = 520;
const radiusY = 55;

    const x =
      Math.sin(angle) * radiusX;

    const y =
      (1 - Math.cos(angle)) *
      radiusY;

    /*
     * Depth.
     */
    const z =
      Math.cos(angle) * 160 -
      abs * 18;

    /*
     * Center card is largest.
     *
     * Side cards remain clearly visible
     * without becoming huge.
     */
    const scale =
      abs < 0.05
        ? 1
        : clamp(
            0.78 -
              abs * 0.075,
            0.54,
            0.78,
          );

    /*
     * Rotate cards toward the curve.
     */
    const rotate =
      -Math.sin(angle) * 22;

    /*
     * Fade only the farthest cards.
     */
    const opacity =
      abs <= 1
        ? 1
        : clamp(
            1 -
              (abs - 1) * 0.22,
            0.3,
            1,
          );

    return {
      "--card-x": `${x}px`,
      "--card-y": `${y}px`,
      "--card-z": `${z}px`,
      "--card-scale": `${scale}`,
      "--card-rotate": `${rotate}deg`,
      "--card-opacity": `${opacity}`,
      zIndex: Math.round(
        100 -
          visibleDistance * 10,
      ),
    };
  };

  /*
   * -------------------------------------------------------
   * EMPTY STATE
   * -------------------------------------------------------
   */

  if (!projects.length) {
    return null;
  }

  /*
   * -------------------------------------------------------
   * RENDER
   * -------------------------------------------------------
   */

  return (
    <section
      data-project-gallery
      className={`project-gallery ${
        isDragging
          ? "is-dragging"
          : ""
      }`}
    >
      {/* HEADING */}

      <div className="project-gallery-heading">
        <p className="project-gallery-eyebrow">
          <span className="project-gallery-dot" />
          MY WORK
          <span className="project-gallery-dot" />
        </p>

        <h2>
          Featured{" "}
          <span>Projects</span>
        </h2>

        <p className="project-gallery-subtitle">
          A selection of projects that
          reflect my passion for building
          intelligent, practical and
          impactful solutions.
        </p>
      </div>

      {/* CAROUSEL */}

      <div
        className="project-gallery-stage"
        onWheel={handleWheel}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <div className="project-gallery-floor" />

        <div className="project-gallery-cards">
          {projects.map(
            (project, index) => {
              let relative =
                index - offset;

              while (
                relative >
                total / 2
              ) {
                relative -= total;
              }

              while (
                relative <
                -total / 2
              ) {
                relative += total;
              }

              const isCenter =
                Math.abs(relative) <
                0.5;

              return (
                <button
                  key={project.id}
                  type="button"
                  className={`project-card ${
                    isCenter
                      ? "is-active"
                      : ""
                  }`}
                  style={getCardStyle(
                    index,
                  )}
                  onClick={(event) =>
                    handleCardClick(
                      event,
                      index,
                    )
                  }
                  aria-label={`View ${project.name}`}
                >
                  <span className="project-card-image">
                    <img
                      src={getProjectImage(
                        project.image,
                      )}
                      alt={`${project.name} project preview`}
                      draggable={false}
                    />
                  </span>
                </button>
              );
            },
          )}
        </div>
      </div>

      {/* CONTROLS */}

      <div className="project-gallery-controls">
        <button
          type="button"
          className="project-gallery-arrow"
          onClick={previous}
          aria-label="Previous project"
        >
          ←
        </button>

        <div
          className="project-gallery-counter"
          aria-live="polite"
        >
          <strong>
            {String(
              activeIndex + 1,
            ).padStart(2, "0")}
          </strong>

          <span>/</span>

          <span>
            {String(total).padStart(
              2,
              "0",
            )}
          </span>
        </div>

        <button
          type="button"
          className="project-gallery-arrow"
          onClick={next}
          aria-label="Next project"
        >
          →
        </button>
      </div>

      {/* DRAG HINT */}

      <p className="project-gallery-hint">
        <span className="project-gallery-mouse">
          <span />
        </span>

        HOLD &amp; DRAG TO EXPLORE
      </p>

      {/* DOTS */}

      <div className="project-gallery-dots">
        {projects.map(
          (project, index) => {
            const isActive =
              index === activeIndex;

            return (
              <button
                key={project.id}
                type="button"
                className={
                  isActive
                    ? "is-active"
                    : ""
                }
                onClick={() => {
                  let difference =
                    index -
                    activeIndex;

                  if (
                    difference >
                    total / 2
                  ) {
                    difference -=
                      total;
                  }

                  if (
                    difference <
                    -total / 2
                  ) {
                    difference +=
                      total;
                  }

                  targetOffset.current +=
                    difference;
                }}
                aria-label={`Go to ${project.name}`}
              />
            );
          },
        )}
      </div>

      {/* SELECTED PROJECT INFORMATION */}

      {activeProject && (
        <div className="selected-project">
          {/* IMAGE */}

          <div className="selected-project-preview">
            <img
              src={getProjectImage(
                activeProject.image,
              )}
              alt={`${activeProject.name} preview`}
            />
          </div>

          {/* MAIN INFORMATION */}

          <div className="selected-project-main">
            <p className="selected-project-label">
              SELECTED PROJECT
            </p>

            <h3>
              {activeProject.name}
            </h3>

            <p className="selected-project-category">
              {activeProject.category}
            </p>

            <p className="selected-project-description">
              {activeProject.description}
            </p>
          </div>

          {/* TECH / META */}

          <div className="selected-project-meta">
            <p className="selected-project-label">
              TECH STACK
            </p>

            <div className="selected-project-tech">
              {activeProject.tech.map(
                (technology) => (
                  <span
                    key={technology}
                  >
                    {technology}
                  </span>
                ),
              )}
            </div>

            <div className="selected-project-info">
              <div>
                <span>
                  YEAR
                </span>

                <strong>
                  {activeProject.year}
                </strong>
              </div>

              <div>
                <span>
                  ROLE
                </span>

                <strong>
                  {activeProject.role}
                </strong>
              </div>
            </div>

            <div className="selected-project-links">
              {activeProject.projectUrl && (
                <a
                  href={
                    activeProject.projectUrl
                  }
                  target="_blank"
                  rel="noreferrer"
                  className="project-link project-link-primary"
                >
                  VIEW PROJECT
                  <span>↗</span>
                </a>
              )}

              {activeProject.githubUrl && (
                <a
                  href={
                    activeProject.githubUrl
                  }
                  target="_blank"
                  rel="noreferrer"
                  className="project-link"
                >
                  GITHUB
                  <span>↗</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}