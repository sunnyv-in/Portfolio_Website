import {
  useEffect,
  useRef,
  useState,
} from "react";
import { gsap } from "gsap";
import "./bubble-menu.css";

type BubbleMenuItem = {
  label: string;
  href: string;
  ariaLabel: string;
};

type BubbleMenuProps = {
  logo?: React.ReactNode;
  menuAriaLabel?: string;
};

const DEFAULT_ITEMS: BubbleMenuItem[] = [
  {
    label: "Work",
    href: "#work",
    ariaLabel: "Work",
  },
  {
    label: "Skills",
    href: "#skills",
    ariaLabel: "Skills",
  },
  {
    label: "About",
    href: "#about",
    ariaLabel: "About",
  },
  {
    label: "Achievements",
    href: "#achievements",
    ariaLabel: "Achievements",
  },
  {
    label: "Contact",
    href: "#contact",
    ariaLabel: "Contact",
  },
];

export default function BubbleMenu({
  logo,
  menuAriaLabel = "Toggle navigation",
}: BubbleMenuProps) {
  const [isMenuOpen, setIsMenuOpen] =
    useState(false);

  const overlayRef =
    useRef<HTMLDivElement | null>(null);

  const bubblesRef =
    useRef<HTMLAnchorElement[]>([]);

  const labelsRef =
    useRef<HTMLSpanElement[]>([]);

  const items = DEFAULT_ITEMS;

  const handleToggle = () => {
    setIsMenuOpen((current) => !current);
  };

  /*
   * ------------------------------------------------------
   * OPEN / CLOSE ANIMATION
   * ------------------------------------------------------
   */

  useEffect(() => {
    const overlay = overlayRef.current;

    const bubbles =
      bubblesRef.current.filter(Boolean);

    const labels =
      labelsRef.current.filter(Boolean);

    if (!overlay || !bubbles.length) return;

    if (isMenuOpen) {
      gsap.set(overlay, {
        display: "flex",
        autoAlpha: 1,
      });

      gsap.killTweensOf([
        ...bubbles,
        ...labels,
      ]);

      gsap.set(bubbles, {
        scale: 0,
        opacity: 0,
        transformOrigin: "50% 50%",
      });

      gsap.set(labels, {
        y: 20,
        autoAlpha: 0,
      });

      bubbles.forEach((bubble, index) => {
        const delay = index * 0.08;

        const tl = gsap.timeline({
          delay,
        });

        tl.to(bubble, {
          scale: 1,
          opacity: 1,
          duration: 0.5,
          ease: "back.out(1.5)",
        });

        if (labels[index]) {
          tl.to(
            labels[index],
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.35,
              ease: "power3.out",
            },
            "-=0.35"
          );
        }
      });
    } else {
      gsap.killTweensOf([
        ...bubbles,
        ...labels,
      ]);

      gsap.to(labels, {
        y: 20,
        autoAlpha: 0,
        duration: 0.18,
        ease: "power3.in",
      });

      gsap.to(bubbles, {
        scale: 0,
        opacity: 0,
        duration: 0.22,
        ease: "power3.in",
        stagger: 0.025,
        onComplete: () => {
          gsap.set(overlay, {
            display: "none",
          });
        },
      });
    }
  }, [isMenuOpen]);

  /*
   * ------------------------------------------------------
   * CLOSE WHEN CLICKING A LINK
   * ------------------------------------------------------
   */

  const handleLinkClick = () => {
    setIsMenuOpen(false);
  };

  /*
   * ------------------------------------------------------
   * ESCAPE KEY
   * ------------------------------------------------------
   */

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.key === "Escape" &&
        isMenuOpen
      ) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [isMenuOpen]);

  /*
   * ------------------------------------------------------
   * PREVENT BODY SCROLL WHILE MENU IS OPEN
   * ------------------------------------------------------
   */

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  return (
    <>
      {/* ==================================================
          MOBILE HEADER
      ================================================== */}

      <nav
        className="bubble-menu"
        aria-label="Mobile navigation"
      >
        {/* LOGO */}

        <a
          href="#top"
          className="bubble-logo-button"
          aria-label="Sunny Verma home"
        >
          {logo ?? (
            <>
              SV
              <span>.</span>
            </>
          )}
        </a>

        {/* MENU BUTTON */}

        <button
          type="button"
          className={`bubble-toggle ${
            isMenuOpen ? "open" : ""
          }`}
          onClick={handleToggle}
          aria-label={menuAriaLabel}
          aria-expanded={isMenuOpen}
        >
          <span />
          <span />
        </button>
      </nav>

      {/* ==================================================
          MOBILE MENU
      ================================================== */}

      <div
        ref={overlayRef}
        className="bubble-menu-overlay"
        aria-hidden={!isMenuOpen}
      >
        <div className="bubble-menu-backdrop" />

        <ul className="bubble-menu-list">
          {items.map((item, index) => (
            <li
              key={item.href}
              className="bubble-menu-item"
            >
              <a
                href={item.href}
                className="bubble-menu-link"
                aria-label={item.ariaLabel}
                onClick={handleLinkClick}
                ref={(element) => {
                  if (element) {
                    bubblesRef.current[index] =
                      element;
                  }
                }}
              >
                <span
                  ref={(element) => {
                    if (element) {
                      labelsRef.current[index] =
                        element;
                    }
                  }}
                >
                  {item.label}
                </span>

                <small>
                  {String(index + 1).padStart(
                    2,
                    "0"
                  )}
                </small>
              </a>
            </li>
          ))}
        </ul>

        <div className="bubble-menu-footer">
          <span>Sunny Verma</span>

          <span>
            AI / ML · Developer
          </span>
        </div>
      </div>
    </>
  );
}