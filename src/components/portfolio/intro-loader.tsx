import { useEffect, useRef, useState } from "react";

type Particle = {
  x: number;
  y: number;

  startX: number;
  startY: number;

  angle: number;
  distance: number;

  size: number;
  alpha: number;
  color: string;

  driftSpeed: number;
  driftAngle: number;

  // Individual collapse behaviour
  pullDelay: number;
  pullStrength: number;
  pullSpiral: number;

  // Individual explosion behaviour
  burstAngle: number;
  burstSpeed: number;
  burstDelay: number;
  burstCurve: number;
  burstJitter: number;

  isWhite: boolean;
  isFast: boolean;
};

type IntroLoaderProps = {
  onReveal?: () => void;
  onComplete?: () => void;
};

/*
 * ============================================================
 * INTRO TIMING
 * ============================================================
 *
 * TOTAL INTRO = EXACTLY 3000ms
 *
 * 0ms      -> particles already begin moving inward
 * 0-1200   -> individual gravitational collapse
 * 1200-1550 -> extreme compression
 * 1550-1750 -> energy blast
 * 1750-3000 -> particles explode outward + website appears
 *
 * There is NO DEAD TIME.
 * ============================================================
 */

const INTRO_DURATION = 3000;

const COLLAPSE_START = 0;
const COLLAPSE_END = 1200;

const COMPRESSION_START = 1200;
const COMPRESSION_END = 1550;

const BLAST_START = 1550;
const BLAST_END = 1750;

const EXPLOSION_START = 1650;
const EXPLOSION_END = 3000;

/*
 * Website starts appearing after the blast.
 */
const REVEAL_TIME = 1750;

/*
 * Hide the loader UI shortly after the website begins appearing.
 */
const UI_FADE_START = 1700;
const UI_FADE_END = 2350;

/*
 * Entire loader fades away after the website has appeared.
 */
const LOADER_FADE_START = 1900;
const LOADER_FADE_END = 2750;

export function IntroLoader({ onReveal, onComplete }: IntroLoaderProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const revealedRef = useRef(false);
  const completedRef = useRef(false);

  const revealCallbackRef = useRef(onReveal);
  const completeCallbackRef = useRef(onComplete);

  const lastProgressRef = useRef(-1);
  const lastCountdownRef = useRef(-1);

  const [progress, setProgress] = useState(0);
  const [countdown, setCountdown] = useState(3);
  const [loaderOpacity, setLoaderOpacity] = useState(1);

  /*
   * Keep callbacks current without restarting
   * the canvas animation.
   */
  useEffect(() => {
    revealCallbackRef.current = onReveal;
  }, [onReveal]);

  useEffect(() => {
    completeCallbackRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) {
      return;
    }

    const ctx = canvas.getContext("2d", {
      alpha: true,
    });

    if (!ctx) {
      return;
    }

    let animationFrame = 0;
    let destroyed = false;

    const startTime = performance.now();

    const particles: Particle[] = [];

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    /*
     * ============================================================
     * CANVAS
     * ============================================================
     */

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;

      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);

      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    window.addEventListener("resize", resize);

    /*
     * ============================================================
     * HELPERS
     * ============================================================
     */

    const random = (min: number, max: number) => {
      return Math.random() * (max - min) + min;
    };

    const clamp = (value: number, min: number, max: number) => {
      return Math.max(min, Math.min(max, value));
    };

    const easeOutCubic = (value: number) => {
      return 1 - Math.pow(1 - value, 3);
    };

    const easeInCubic = (value: number) => {
      return value * value * value;
    };

    const easeInOutCubic = (value: number) => {
      return value < 0.5 ? 4 * value * value * value : 1 - Math.pow(-2 * value + 2, 3) / 2;
    };

    const easeOutQuint = (value: number) => {
      return 1 - Math.pow(1 - value, 5);
    };

    const centerX = () => width / 2;
    const centerY = () => height / 2;

    /*
     * ============================================================
     * CREATE PARTICLES
     * ============================================================
     */

    const particleCount = width < 768 ? 420 : 900;

    for (let i = 0; i < particleCount; i++) {
      /*
       * ============================================================
       * UNIFORM FULL-VIEWPORT DISTRIBUTION
       * ============================================================
       *
       * IMPORTANT:
       * Do NOT generate a central galaxy here.
       *
       * Every particle starts independently across the
       * entire visible website area.
       *
       * This is what prevents the "particle box" effect.
       * ============================================================
       */

      let x = random(-60, width + 60);
      let y = random(-60, height + 60);

      /*
       * Very subtle density variation.
       *
       * This is NOT a central cluster.
       * It only prevents the distribution from looking
       * mathematically perfect.
       */
      if (Math.random() < 0.12) {
        x += random(-120, 120);
        y += random(-120, 120);
      }

      /*
       * Keep particles within the extended viewport.
       */
      x = clamp(x, -100, width + 100);
      y = clamp(y, -100, height + 100);

      const dx = x - centerX();
      const dy = y - centerY();

      const distance = Math.sqrt(dx * dx + dy * dy);

      const angle = Math.atan2(dy, dx);

      /*
       * ============================================================
       * PARTICLE CHARACTER
       * ============================================================
       */

      const isWhite = Math.random() < 0.18;

      const isFast = Math.random() < 0.13;

      /*
       * Particle size.
       */
      const sizeRoll = Math.random();

      let size: number;

      if (sizeRoll < 0.76) {
        size = random(0.3, 1.15);
      } else if (sizeRoll < 0.95) {
        size = random(1.0, 2.3);
      } else {
        size = random(2.2, 4.8);
      }

      /*
       * Individual free movement direction.
       */
      const driftAngle = random(0, Math.PI * 2);

      /*
       * Slight natural movement.
       */
      const driftSpeed = isFast ? random(1.2, 3.8) : random(0.08, 0.75);

      particles.push({
        x,
        y,

        startX: x,
        startY: y,

        angle,
        distance,

        size,

        alpha: random(0.35, 0.95),

        color: isWhite ? "#ffffff" : "#d8ff20",

        /*
         * ========================================================
         * COLLAPSE
         * ========================================================
         */

        /*
         * Small individual timing differences.
         *
         * Keep this LOW so particles don't wait around.
         */
        pullDelay: random(0, 0.08),

        /*
         * Individual gravity.
         */
        pullStrength: random(0.8, 1.2),

        /*
         * Individual spiral.
         */
        pullSpiral: random(-0.65, 0.65),

        /*
         * ========================================================
         * EXPLOSION
         * ========================================================
         */

        /*
         * Every particle gets its own
         * completely independent direction.
         */
        burstAngle: random(0, Math.PI * 2),

        /*
         * Extremely fast outward particles.
         */
        burstSpeed: isFast ? random(4.5, 7.0) : random(1.5, 3.0),

        /*
         * Tiny individual launch difference.
         */
        burstDelay: random(0, 0.08),

        /*
         * Individual curved path.
         */
        burstCurve: random(-1, 1),

        /*
         * Individual trajectory noise.
         */
        burstJitter: random(-1, 1),

        driftSpeed,
        driftAngle,

        isWhite,
        isFast,
      });
    }

    /*
     * ============================================================
     * GLOW
     * ============================================================
     */

    const drawGlow = (x: number, y: number, radius: number, alpha: number) => {
      if (radius <= 0 || alpha <= 0) {
        return;
      }

      const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);

      gradient.addColorStop(0, `rgba(245,255,120,${alpha})`);

      gradient.addColorStop(0.12, `rgba(216,255,32,${alpha * 0.75})`);

      gradient.addColorStop(0.35, `rgba(216,255,32,${alpha * 0.28})`);

      gradient.addColorStop(1, "rgba(216,255,32,0)");

      ctx.save();

      ctx.fillStyle = gradient;

      ctx.beginPath();

      ctx.arc(x, y, radius, 0, Math.PI * 2);

      ctx.fill();

      ctx.restore();
    };

    /*
     * ============================================================
     * DRAW PARTICLE
     * ============================================================
     */

    const drawParticle = (particle: Particle, previousX?: number, previousY?: number) => {
      if (particle.alpha <= 0) {
        return;
      }

      /*
       * Motion trail.
       */
      if (previousX !== undefined && previousY !== undefined) {
        ctx.save();

        ctx.globalAlpha = particle.alpha * (particle.isFast ? 0.7 : 0.28);

        ctx.strokeStyle = particle.color;

        ctx.lineWidth = Math.max(0.5, particle.size * (particle.isFast ? 1.4 : 0.65));

        ctx.beginPath();

        ctx.moveTo(previousX, previousY);

        ctx.lineTo(particle.x, particle.y);

        ctx.stroke();

        ctx.restore();
      }

      /*
       * Large particle glow.
       */
      if (particle.size > 1.7) {
        ctx.save();

        ctx.globalAlpha = particle.alpha * (particle.isWhite ? 0.55 : 0.35);

        ctx.shadowBlur = particle.isFast ? 28 : 16;

        ctx.shadowColor = particle.color;

        ctx.fillStyle = particle.color;

        ctx.beginPath();

        ctx.arc(
          particle.x,
          particle.y,
          particle.size * (particle.isFast ? 2.5 : 2),
          0,
          Math.PI * 2,
        );

        ctx.fill();

        ctx.restore();
      }

      /*
       * Actual particle.
       */
      ctx.save();

      ctx.globalAlpha = particle.alpha;

      ctx.fillStyle = particle.color;

      ctx.beginPath();

      ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);

      ctx.fill();

      ctx.restore();
    };

    /*
     * ============================================================
     * CORE
     * ============================================================
     */

    const drawCore = (intensity: number, radius: number) => {
      if (intensity <= 0) {
        return;
      }

      const x = centerX();
      const y = centerY();

      drawGlow(x, y, radius * 5, intensity * 0.45);

      drawGlow(x, y, radius * 2, intensity * 0.9);

      ctx.save();

      ctx.globalAlpha = intensity;

      ctx.fillStyle = "#ffffff";

      ctx.shadowBlur = 30 + intensity * 100;

      ctx.shadowColor = "#d8ff20";

      ctx.beginPath();

      ctx.arc(x, y, radius, 0, Math.PI * 2);

      ctx.fill();

      ctx.restore();
    };

    /*
     * ============================================================
     * ANIMATION
     * ============================================================
     */

    const animate = (currentTime: number) => {
      if (destroyed) {
        return;
      }

      const elapsed = currentTime - startTime;

      const overallProgress = clamp(elapsed / INTRO_DURATION, 0, 1);

      /*
       * COUNTDOWN
       *
       * 03 → 0-1000ms
       * 02 → 1000-1500ms
       * 01 → 1500-1750ms
       *
       * After the blast, hide the countdown.
       */

      let nextCountdown: number | null;

      if (elapsed < 1000) {
        nextCountdown = 3;
      } else if (elapsed < 1500) {
        nextCountdown = 2;
      } else if (elapsed < 1750) {
        nextCountdown = 1;
      } else {
        nextCountdown = null;
      }

      if (nextCountdown !== lastCountdownRef.current) {
        lastCountdownRef.current = nextCountdown ?? -1;

        setCountdown(nextCountdown ?? -1);
      }

      /*
       * ----------------------------------------------------------
       * PROGRESS
       * ----------------------------------------------------------
       */

      const nextProgress = Math.round(overallProgress * 100);

      if (nextProgress !== lastProgressRef.current) {
        lastProgressRef.current = nextProgress;

        setProgress(nextProgress);
      }

      /*
       * ----------------------------------------------------------
       * LOADER FADE
       * ----------------------------------------------------------
       *
       * Website is already being revealed underneath.
       * Loader smoothly fades away instead of disappearing.
       * ----------------------------------------------------------
       */

      const fadeProgress = clamp(
        (elapsed - LOADER_FADE_START) / (LOADER_FADE_END - LOADER_FADE_START),
        0,
        1,
      );

      const opacity = elapsed < LOADER_FADE_START ? 1 : 1 - easeInOutCubic(fadeProgress);

      setLoaderOpacity(opacity);

      /*
       * Clear canvas.
       */
      ctx.clearRect(0, 0, width, height);

      /*
       * ==========================================================
       * PHASE 1 — IMMEDIATE INDIVIDUAL COLLAPSE
       *
       * 0 → 1200ms
       *
       * IMPORTANT:
       * There is NO WAITING PERIOD.
       *
       * Particles begin moving toward the center
       * immediately when the website loads.
       * ==========================================================
       */

      if (elapsed < COLLAPSE_END) {
        const raw = clamp(elapsed / COLLAPSE_END, 0, 1);

        /*
         * Smooth acceleration.
         *
         * Early:
         * particles gently begin moving.
         *
         * Middle:
         * movement becomes obvious.
         *
         * End:
         * particles accelerate aggressively.
         */
        const globalAcceleration = 0.0015 + Math.pow(raw, 2.4) * 0.025;

        particles.forEach((particle) => {
          /*
           * Individual start delay.
           */
          const local = clamp((raw - particle.pullDelay) / (1 - particle.pullDelay), 0, 1);

          /*
           * Smooth individual acceleration.
           */
          const eased = easeInOutCubic(local);

          /*
           * Current vector to core.
           */
          const dx = centerX() - particle.x;

          const dy = centerY() - particle.y;

          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance > 1) {
            /*
             * Normalize direction.
             */
            const nx = dx / distance;

            const ny = dy / distance;

            /*
             * Perpendicular direction.
             *
             * This creates a very subtle
             * individual spiral instead of
             * every particle travelling
             * in a perfectly straight line.
             */
            const px = -ny;
            const py = nx;

            /*
             * Individual spiral amount.
             */
            const spiral = particle.pullSpiral * eased * Math.min(distance * 0.004, 2.5);

            /*
             * Actual particle movement.
             */
            const speed = (0.8 + eased * 8) * particle.pullStrength * globalAcceleration;

            particle.x += nx * speed + px * spiral;

            particle.y += ny * speed + py * spiral;
          }

          /*
           * Brightness increases as the
           * particle gets closer to the core.
           */
          const proximity = clamp(1 - distance / Math.max(width, height), 0, 1);

          particle.alpha = 0.35 + proximity * 0.5 + eased * 0.15;

          drawParticle(particle);
        });

        /*
         * Very subtle energy forming
         * at the center.
         *
         * NOT a giant circle.
         */
        const core = Math.pow(raw, 3);

        drawGlow(centerX(), centerY(), 20 + core * 100, 0.025 + core * 0.2);

        drawCore(core, 1.5 + core * 6);
      }

      /*
       * ==========================================================
       * PHASE 2 — EXTREME COMPRESSION
       *
       * 1200 → 1550ms
       *
       * Every particle is compressed from its CURRENT
       * position, so it does not suddenly form a box.
       * ==========================================================
       */
      else if (elapsed < COMPRESSION_END) {
        const raw = clamp(
          (elapsed - COMPRESSION_START) / (COMPRESSION_END - COMPRESSION_START),
          0,
          1,
        );

        const eased = easeInCubic(raw);

        particles.forEach((particle) => {
          const dx = particle.x - centerX();

          const dy = particle.y - centerY();

          /*
           * Almost everything reaches the
           * same tiny core.
           */
          const compression = 1 - eased * 0.995;

          particle.x = centerX() + dx * compression;

          particle.y = centerY() + dy * compression;

          particle.alpha = 1;

          drawParticle(particle);
        });

        /*
         * Core becomes extremely bright.
         */
        drawGlow(centerX(), centerY(), 90 + eased * 180, 0.35 + eased * 0.65);

        drawCore(0.75 + eased * 0.25, 6 + eased * 22);
      }

      /*
       * ==========================================================
       * PHASE 3 — ENERGY BLAST
       *
       * 1550 → 1750ms
       *
       * Very short.
       * Very bright.
       * This is the actual "BOOM".
       * ==========================================================
       */
      else if (elapsed < BLAST_END) {
        const raw = clamp((elapsed - BLAST_START) / (BLAST_END - BLAST_START), 0, 1);

        /*
         * Extremely bright flash at the beginning.
         */
        const flash = raw < 0.28 ? Math.pow(1 - raw / 0.28, 2) : 0;

        if (flash > 0) {
          ctx.save();

          ctx.globalAlpha = flash * 0.75;

          ctx.fillStyle = "#ffffff";

          ctx.fillRect(0, 0, width, height);

          ctx.restore();
        }

        /*
         * Huge central energy.
         */
        const blast = 1 - easeOutCubic(raw);

        drawGlow(centerX(), centerY(), Math.max(width, height) * (0.08 + raw * 0.65), blast * 1.2);

        drawCore(blast, 12 + blast * 42);
      }

      /*
       * ==========================================================
       * PHASE 4 — PARTICLES FIRE OUT
       *
       * 1650 → 3000ms
       *
       * EVERY PARTICLE HAS:
       * - own angle
       * - own delay
       * - own speed
       * - own curve
       * - own jitter
       *
       * This should feel like an actual explosion rather
       * than a single expanding circle.
       * ==========================================================
       */
      else if (elapsed < EXPLOSION_END) {
        const raw = clamp((elapsed - EXPLOSION_START) / (EXPLOSION_END - EXPLOSION_START), 0, 1);

        particles.forEach((particle) => {
          /*
           * Individual launch delay.
           */
          const local = clamp((raw - particle.burstDelay) / (1 - particle.burstDelay), 0, 1);

          /*
           * If this particle has not fired yet,
           * keep it inside the core.
           */
          if (local <= 0) {
            particle.x = centerX();

            particle.y = centerY();

            particle.alpha = 1;

            drawParticle(particle);

            return;
          }

          /*
           * Very aggressive acceleration.
           *
           * Fast particles leave almost instantly.
           */
          const speedCurve = Math.pow(local, particle.isFast ? 0.14 : 0.22);

          /*
           * Individual maximum distance.
           */
          const maxDistance = Math.max(width, height) * particle.burstSpeed;

          const distance = speedCurve * maxDistance;

          const angle = particle.burstAngle;

          /*
           * Organic curved trajectory.
           */
          const curve =
            Math.sin(local * Math.PI) * particle.burstCurve * Math.max(width, height) * 0.08;

          /*
           * Additional random movement.
           */
          const jitter =
            Math.sin(local * Math.PI * 3 + particle.burstJitter * 10) * particle.burstJitter * 65;

          const perpendicularX = Math.cos(angle + Math.PI / 2);

          const perpendicularY = Math.sin(angle + Math.PI / 2);

          const previousX = particle.x;

          const previousY = particle.y;

          particle.x = centerX() + Math.cos(angle) * distance + perpendicularX * (curve + jitter);

          particle.y = centerY() + Math.sin(angle) * distance + perpendicularY * (curve + jitter);

          /*
           * Keep particles bright for most
           * of their journey.
           */
          const fadeStart = particle.isFast ? 0.7 : 0.78;

          if (local < fadeStart) {
            particle.alpha = 1;
          } else {
            particle.alpha = 1 - (local - fadeStart) / (1 - fadeStart);
          }

          /*
           * Extremely fast particles
           * get longer trails.
           */
          drawParticle(particle, previousX, previousY);
        });

        /*
         * Residual glow directly behind
         * the explosion.
         */
        const remaining = 1 - raw;

        drawGlow(centerX(), centerY(), 260 * remaining, 0.18 * remaining);

        /*
         * ========================================================
         * WEBSITE REVEAL
         * ========================================================
         *
         * Website begins appearing while particles are
         * still travelling outward.
         *
         * This is what creates the feeling that the website
         * is emerging FROM the blast.
         * ========================================================
         */

        if (!revealedRef.current && elapsed >= REVEAL_TIME) {
          revealedRef.current = true;

          document.body.classList.add("intro-revealing");

          revealCallbackRef.current?.();
        }
      }

      /*
       * ==========================================================
       * FINISH
       * ==========================================================
       */
      else {
        if (!completedRef.current) {
          completedRef.current = true;

          document.body.classList.remove("intro-active");

          document.body.classList.remove("intro-revealing");

          completeCallbackRef.current?.();
        }

        cancelAnimationFrame(animationFrame);

        return;
      }

      animationFrame = requestAnimationFrame(animate);
    };

    /*
     * Start immediately.
     */
    animationFrame = requestAnimationFrame(animate);

    /*
     * ============================================================
     * CLEANUP
     * ============================================================
     */

    return () => {
      destroyed = true;

      cancelAnimationFrame(animationFrame);

      window.removeEventListener("resize", resize);

      document.body.classList.remove("intro-active");

      document.body.classList.remove("intro-revealing");
    };
  }, []);

  /*
   * ============================================================
   * BODY STATE
   * ============================================================
   */

  useEffect(() => {
    document.body.classList.add("intro-active");

    return () => {
      document.body.classList.remove("intro-active");

      document.body.classList.remove("intro-revealing");
    };
  }, []);

  /*
   * ============================================================
   * STATUS TEXT
   * ============================================================
   */

  const status =
    countdown === 3
      ? "CALIBRATING STARFIELD"
      : countdown === 2
        ? "COLLAPSING ENERGY"
        : countdown === 1
          ? "CORE IGNITION"
          : "";

  /*
   * ============================================================
   * RENDER
   * ============================================================
   */

  return (
    <div
      className="intro-loader"
      aria-hidden="true"
      style={{
        opacity: loaderOpacity,
        pointerEvents: loaderOpacity > 0.01 ? "auto" : "none",
      }}
    >
      <canvas ref={canvasRef} className="intro-loader-canvas" />

      <div
        className="intro-loader-ui"
        style={{
          opacity: countdown === -1 ? 0 : 1,
        }}
      >
        <div className="intro-loader-status">{status}</div>

        <div className="intro-loader-count">
          <span>{String(Math.max(0, countdown)).padStart(2, "0")}</span>
        </div>

        <div className="intro-loader-progress">
          <div
            style={{
              width: `${progress}%`,
            }}
          />
        </div>

        <div className="intro-loader-percent">
          {progress < 20 && "MAPPING GALAXY"}

          {progress >= 20 && progress < 42 && "ACQUIRING PARTICLES"}

          {progress >= 42 && progress < 55 && "COLLAPSING ENERGY"}

          {progress >= 55 && progress < 65 && "COMPRESSING CORE"}

          {progress >= 65 && progress < 78 && "ENERGY CHARGED"}

          {progress >= 78 && progress < 96 && "RELEASING ENERGY"}

          {progress >= 96 && "SYSTEM ONLINE"}
        </div>
      </div>
    </div>
  );
}
