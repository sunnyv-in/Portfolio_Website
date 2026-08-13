import { useEffect, useRef } from "react";

type Star = {
  x: number;
  y: number;
  size: number;
  brightness: number;

  vx: number;
  vy: number;

  depth: number;

  twinkleSpeed: number;
  twinkleAmount: number;
  phase: number;

  driftX: number;
  driftY: number;

  isWhite: boolean;
  isSuperFast: boolean;
};

type ShootingStar = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  opacity: number;
  life: number;
};

export function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    let width = 0;
    let height = 0;
    let animationFrame = 0;

    const stars: Star[] = [];
    const shootingStars: ShootingStar[] = [];

    /*
     * Increase this for a denser galaxy.
     */
    const STAR_COUNT = 100;

    const createStar = (): Star => {
      /*
       * =========================================
       * GALAXY DISTRIBUTION
       * =========================================
       */

      const isGalaxyStar = Math.random() < 0.78;

      let x: number;
      let y: number;

      if (isGalaxyStar) {
        /*
         * Galaxy center.
         */
        const centerX = 0.52;
        const centerY = 0.4;

        /*
         * Distance from the center.
         *
         * Using sqrt gives us a much more
         * natural distribution across the disk.
         */
        const radius = Math.sqrt(Math.random()) * 0.48;

        /*
         * Four spiral arms.
         */
        const armCount = 4;

        const arm = Math.floor(Math.random() * armCount);

        /*
         * Strong spiral curve.
         */
        const spiralStrength = 5.8;

        /*
         * Each arm gets a little randomness,
         * but NOT enough to destroy the structure.
         */
        const armOffset = ((Math.PI * 2) / armCount) * arm;

        /*
         * Natural thickness of the spiral arm.
         */
        const armSpread = (Math.random() - 0.5) * (0.12 + radius * 0.1);

        const angle = radius * spiralStrength + armOffset + armSpread;

        /*
         * Make galaxy much wider than tall.
         */
        const galaxyWidth = 1.55;
        const galaxyHeight = 0.48;

        x = centerX + Math.cos(angle) * radius * galaxyWidth;

        y = centerY + Math.sin(angle) * radius * galaxyHeight;

        /*
         * Small natural noise.
         */
        x += (Math.random() - 0.5) * 0.012;

        y += (Math.random() - 0.5) * 0.012;
      } else {
        /*
         * =========================================
         * RANDOM DEEP-SPACE STARS
         * =========================================
         */

        x = Math.random();
        y = Math.random();
      }

      /*
       * =========================================
       * DEPTH
       * =========================================
       */

      const depth = Math.random();

      /*
       * =========================================
       * STAR SIZE
       * =========================================
       */

      let size: number;

      const sizeRoll = Math.random();

      if (sizeRoll < 0.58) {
        /*
         * Tiny distant stars.
         */
        size = Math.random() * 0.55 + 0.2;
      } else if (sizeRoll < 0.88) {
        /*
         * Normal stars.
         */
        size = Math.random() * 1.0 + 0.5;
      } else if (sizeRoll < 0.98) {
        /*
         * Large stars.
         */
        size = Math.random() * 1.5 + 1.0;
      } else {
        /*
         * Rare bright giant.
         */
        size = Math.random() * 2.2 + 1.5;
      }

      /*
       * =========================================
       * MOVEMENT
       * =========================================
       */

      /*
       * 10% of stars are SUPER FAST.
       */
      const isSuperFast = Math.random() < 0.1;

      /*
       * Every star gets its own completely random
       * movement direction.
       */
      const movementAngle = Math.random() * Math.PI * 2;

      let speed: number;

      if (isSuperFast) {
        /*
         * =========================================
         * SUPER FAST — 10%
         * =========================================
         *
         * These should visibly shoot through space.
         */
        speed = Math.random() * 0.00045 + 0.0003;
      } else {
        /*
         * =========================================
         * NORMAL STAR SPEED DISTRIBUTION
         * =========================================
         */

        const movementRoll = Math.random();

        if (movementRoll < 0.25) {
          // 25% extremely slow
          speed = Math.random() * 0.000012 + 0.000004;
        } else if (movementRoll < 0.5) {
          // 25% slow
          speed = Math.random() * 0.000035 + 0.00002;
        } else if (movementRoll < 0.78) {
          // 28% medium
          speed = Math.random() * 0.000085 + 0.000055;
        } else if (movementRoll < 0.92) {
          // 14% fast
          speed = Math.random() * 0.00016 + 0.0001;
        } else {
          // 8% very fast
          speed = Math.random() * 0.00024 + 0.00016;
        }
      }

      /*
       * Depth makes nearby stars move more.
       */
      speed *= 0.5 + depth * 1.4;

      const vx = Math.cos(movementAngle) * speed;
      const vy = Math.sin(movementAngle) * speed;

      /*
       * =========================================
       * TWINKLE
       * =========================================
       */

      const noticeableTwinkle = Math.random() < 0.22;

      return {
        x,
        y,

        size,

        brightness: Math.random() * 0.65 + 0.15,

        vx,
        vy,

        depth,

        twinkleSpeed: Math.random() * 0.0025 + 0.0004,

        twinkleAmount: noticeableTwinkle ? Math.random() * 0.45 + 0.15 : Math.random() * 0.05,

        phase: Math.random() * Math.PI * 2,

        driftX: (Math.random() - 0.5) * 0.00004,

        driftY: (Math.random() - 0.5) * 0.00004,

        /*
         * =========================================
         * STAR COLOR
         * =========================================
         *
         * 20% white
         * 80% lime
         */
        isWhite: Math.random() < 0.2,
        isSuperFast,
      };
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;

      canvas.width = Math.floor(rect.width * dpr);
      canvas.height = Math.floor(rect.height * dpr);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      width = rect.width;
      height = rect.height;

      while (stars.length < STAR_COUNT) {
        stars.push(createStar());
      }
    };

    /*
     * Rare shooting star.
     */
    const createShootingStar = () => {
      /*
       * Start from random side.
       */
      const fromLeft = Math.random() > 0.5;

      const startX = fromLeft ? -80 : width + 80;

      const startY = Math.random() * height * 0.55;

      const angle = fromLeft
        ? Math.random() * 0.35 - 0.12
        : Math.PI - (Math.random() * 0.35 - 0.12);

      const speed = Math.random() * 8 + 8;

      shootingStars.push({
        x: startX,
        y: startY,

        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,

        length: Math.random() * 100 + 70,

        opacity: Math.random() * 0.5 + 0.3,

        life: 1,
      });
    };

    const drawStar = (star: Star, time: number) => {
      /*
       * Individual movement.
       */
      star.x += star.vx;
      star.y += star.vy;

      star.x += star.driftX;
      star.y += star.driftY;

      /*
       * Wrap around edges.
       */
      if (star.x < -0.02) {
        star.x = 1.02;
      }

      if (star.x > 1.02) {
        star.x = -0.02;
      }

      if (star.y < -0.02) {
        star.y = 1.02;
      }

      if (star.y > 1.02) {
        star.y = -0.02;
      }

      const x = star.x * width;
      const y = star.y * height;

      /*
       * Subtle twinkle.
       */
      const twinkle = 1 + Math.sin(time * star.twinkleSpeed + star.phase) * star.twinkleAmount;

      const alpha = star.brightness * twinkle * 0.9;

      /*
       * Larger nearby stars get a tiny halo.
       */
      if (star.depth > 0.75 && star.size > 1.1) {
        const glowRadius = star.size * 5;

        const glow = ctx.createRadialGradient(x, y, 0, x, y, glowRadius);

        glow.addColorStop(0, `rgba(216, 255, 32, ${alpha * 0.3})`);

        glow.addColorStop(1, "rgba(216, 255, 32, 0)");

        ctx.fillStyle = glow;

        ctx.beginPath();

        ctx.arc(x, y, glowRadius, 0, Math.PI * 2);

        ctx.fill();
      }

      /*
       * =========================================
       * SUPER FAST STAR TRAIL
       * =========================================
       */

      if (star.isSuperFast) {
        const trailLength = 22;

        const tailX = x - star.vx * trailLength * width;

        const tailY = y - star.vy * trailLength * height;

        const starColor = star.isWhite ? "245,248,255" : "216,255,32";

        const trail = ctx.createLinearGradient(x, y, tailX, tailY);

        trail.addColorStop(0, `rgba(${starColor}, ${alpha * 0.75})`);

        trail.addColorStop(0.25, `rgba(${starColor}, ${alpha * 0.3})`);

        trail.addColorStop(1, `rgba(${starColor}, 0)`);

        ctx.strokeStyle = trail;

        ctx.lineWidth = Math.max(0.6, star.size * 0.7);

        ctx.beginPath();

        ctx.moveTo(x, y);
        ctx.lineTo(tailX, tailY);

        ctx.stroke();
      }
      /*
       * Star itself.
       */
      if (star.isWhite) {
        ctx.fillStyle = `rgba(
    245,
    248,
    255,
    ${alpha}
  )`;
      } else {
        ctx.fillStyle = `rgba(
    216,
    255,
    32,
    ${alpha}
  )`;
      }

      ctx.beginPath();

      ctx.arc(x, y, star.size, 0, Math.PI * 2);

      ctx.fill();
    };

    const drawShootingStar = (star: ShootingStar) => {
      const tailX = star.x - star.vx * (star.length / 8);

      const tailY = star.y - star.vy * (star.length / 8);

      const gradient = ctx.createLinearGradient(star.x, star.y, tailX, tailY);

      gradient.addColorStop(0, `rgba(245,255,160,${star.opacity})`);

      gradient.addColorStop(0.2, `rgba(216,255,32,${star.opacity * 0.7})`);

      gradient.addColorStop(1, "rgba(216,255,32,0)");

      ctx.strokeStyle = gradient;

      ctx.lineWidth = 1.2;

      ctx.beginPath();

      ctx.moveTo(star.x, star.y);

      ctx.lineTo(tailX, tailY);

      ctx.stroke();

      /*
       * Bright head.
       */
      ctx.fillStyle = `rgba(
        245,
        255,
        160,
        ${star.opacity}
      )`;

      ctx.beginPath();

      ctx.arc(star.x, star.y, 1.5, 0, Math.PI * 2);

      ctx.fill();

      /*
       * Move shooting star.
       */
      star.x += star.vx;
      star.y += star.vy;

      /*
       * Fade.
       */
      star.life -= 0.012;

      star.opacity *= 0.992;

      if (
        star.life <= 0 ||
        star.x < -150 ||
        star.x > width + 150 ||
        star.y < -150 ||
        star.y > height + 150
      ) {
        star.life = 0;
      }
    };

    const animate = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      /*
       * Very subtle space atmosphere.
       */
      const atmosphere = ctx.createRadialGradient(
        width * 0.5,
        height * 0.35,
        0,
        width * 0.5,
        height * 0.35,
        Math.max(width, height) * 0.75,
      );

      atmosphere.addColorStop(0, "rgba(120,150,20,0.025)");

      atmosphere.addColorStop(0.5, "rgba(50,70,10,0.012)");

      atmosphere.addColorStop(1, "rgba(0,0,0,0)");

      ctx.fillStyle = atmosphere;

      ctx.fillRect(0, 0, width, height);

      /*
       * =========================================
       * SUBTLE GALAXY ATMOSPHERE
       * =========================================
       */

      const galaxyGlow = ctx.createRadialGradient(
        width * 0.5,
        height * 0.42,
        0,

        width * 0.5,
        height * 0.42,
        width * 0.55,
      );

      galaxyGlow.addColorStop(0, "rgba(180, 220, 35, 0.035)");

      galaxyGlow.addColorStop(0.35, "rgba(100, 130, 20, 0.018)");

      galaxyGlow.addColorStop(0.7, "rgba(40, 60, 10, 0.008)");

      galaxyGlow.addColorStop(1, "rgba(0, 0, 0, 0)");

      ctx.fillStyle = galaxyGlow;

      ctx.fillRect(0, 0, width, height);

      /*
       * Draw all stars.
       */
      stars.forEach((star) => {
        drawStar(star, time);
      });

      /*
       * Draw shooting stars.
       */
      shootingStars.forEach(drawShootingStar);

      /*
       * Remove dead shooting stars.
       */
      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const shootingStar = shootingStars[i];

        if ((shootingStar?.life ?? 0) <= 0) {
          shootingStars.splice(i, 1);
        }
      }

      animationFrame = requestAnimationFrame(animate);
    };

    /*
     * Shooting stars are intentionally rare.
     */
    const shootingStarTimer = window.setInterval(() => {
      if (Math.random() < 0.22) {
        createShootingStar();
      }
    }, 2800);

    resize();

    window.addEventListener("resize", resize);

    animationFrame = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("resize", resize);

      window.clearInterval(shootingStarTimer);

      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="particle-background" />;
}
