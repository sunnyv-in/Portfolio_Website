import { useEffect, useRef, useState } from "react";

type Direction = "idle" | "left" | "right";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement | null>(null);

  const mouse = useRef({
    targetX: 0,
    targetY: 0,
    currentX: 0,
    currentY: 0,
    previousX: 0,
  });

  const idleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Current visual direction
  const [direction, setDirection] = useState<Direction>("idle");

  // Remember the last direction even after movement stops
  const lastDirection = useRef<"left" | "right">("right");

  useEffect(() => {
    const isTouchDevice = "ontouchstart" in window || navigator.maxTouchPoints > 0;

    if (isTouchDevice) return;

    const startX = window.innerWidth / 2;
    const startY = window.innerHeight / 2;

    mouse.current.targetX = startX;
    mouse.current.targetY = startY;
    mouse.current.currentX = startX;
    mouse.current.currentY = startY;
    mouse.current.previousX = startX;

    document.body.classList.add("dragon-cursor-active");

    const handleMouseMove = (event: MouseEvent) => {
      const { clientX, clientY } = event;

      const deltaX = clientX - mouse.current.previousX;

      mouse.current.targetX = clientX;
      mouse.current.targetY = clientY;

      if (Math.abs(deltaX) > 2) {
        const newDirection: "left" | "right" = deltaX > 0 ? "right" : "left";

        setDirection(newDirection);
        lastDirection.current = newDirection;
      }

      mouse.current.previousX = clientX;

      if (idleTimer.current) {
        clearTimeout(idleTimer.current);
      }

      idleTimer.current = setTimeout(() => {
        setDirection("idle");
      }, 220);
    };

    let animationFrame = 0;

    const animate = () => {
      const cursor = mouse.current;

      cursor.currentX += (cursor.targetX - cursor.currentX) * 0.18;

      cursor.currentY += (cursor.targetY - cursor.currentY) * 0.18;

      if (cursorRef.current) {
        cursorRef.current.style.left = `${cursor.currentX}px`;
        cursorRef.current.style.top = `${cursor.currentY}px`;
      }

      animationFrame = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", handleMouseMove);

    animationFrame = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);

      cancelAnimationFrame(animationFrame);

      if (idleTimer.current) {
        clearTimeout(idleTimer.current);
      }

      document.body.classList.remove("dragon-cursor-active");
    };
  }, []);

  return (
    <div ref={cursorRef} className={`dragon-cursor dragon-${direction}`} aria-hidden="true">
      {/* Front-facing dragon */}
      <img
        src="/dragon-idle.png"
        alt=""
        className="dragon-image dragon-image-idle"
        draggable={false}
      />

      {/* Side-facing dragon */}
      <img
        src="/dragon-right-fire.png"
        alt=""
        className="dragon-image dragon-image-side"
        draggable={false}
      />
    </div>
  );
}
