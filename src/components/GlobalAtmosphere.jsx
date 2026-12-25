import { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useScroll,
  useTransform,
} from "motion/react";

import "./GlobalAtmosphere.css";

const constellationPaths = [
  "40,80 110,145 190,95 270,170 350,110 430,180",
  "500,70 570,150 650,95 740,165 820,100",
  "900,160 985,90 1070,155 1150,85 1240,155 1340,95 1410,165",
  "20,330 105,270 190,350 280,285 360,365",
  "450,300 540,370 640,295 730,365 820,290",
  "900,390 990,315 1080,380 1180,300 1280,375 1390,310",
  "50,560 140,490 230,575 320,500 410,580",
  "500,510 590,590 680,510 780,585 870,510",
  "950,600 1040,520 1130,600 1220,520 1320,600 1420,525",
  "40,790 130,720 220,800 310,725 400,805",
  "520,760 610,835 700,755 790,835 880,750",
  "950,800 1040,725 1130,805 1220,725 1320,810",
];

const stars = [
  [40, 80], [110, 145], [190, 95], [270, 170],
  [350, 110], [430, 180], [500, 70], [570, 150],
  [650, 95], [740, 165], [820, 100], [900, 160],
  [985, 90], [1070, 155], [1150, 85], [1240, 155],
  [1340, 95], [1410, 165],

  [20, 330], [105, 270], [190, 350], [280, 285],
  [360, 365], [450, 300], [540, 370], [640, 295],
  [730, 365], [820, 290], [900, 390], [990, 315],
  [1080, 380], [1180, 300], [1280, 375], [1390, 310],

  [50, 560], [140, 490], [230, 575], [320, 500],
  [410, 580], [500, 510], [590, 590], [680, 510],
  [780, 585], [870, 510], [950, 600], [1040, 520],
  [1130, 600], [1220, 520], [1320, 600], [1420, 525],

  [40, 790], [130, 720], [220, 800], [310, 725],
  [400, 805], [520, 760], [610, 835], [700, 755],
  [790, 835], [880, 750], [950, 800], [1040, 725],
  [1130, 805], [1220, 725], [1320, 810],
];

const shootingStarPatterns = [
  [
    { top: 12, left: 4, dx: 480, dy: 190, angle: 22 },
    { top: 35, left: 38, dx: 420, dy: 170, angle: 24 },
    { top: 65, left: 8, dx: 500, dy: 210, angle: 18 },
  ],
  [
    { top: 18, left: 25, dx: 430, dy: 190, angle: 27 },
    { top: 46, left: 48, dx: 460, dy: 160, angle: 20 },
    { top: 72, left: 12, dx: 520, dy: 180, angle: 25 },
  ],
  [
    { top: 8, left: 42, dx: 400, dy: 180, angle: 23 },
    { top: 38, left: 10, dx: 530, dy: 220, angle: 28 },
    { top: 60, left: 35, dx: 450, dy: 190, angle: 21 },
  ],
];

export default function GlobalAtmosphere() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, {
    stiffness: 35,
    damping: 22,
  });

  const smoothY = useSpring(mouseY, {
    stiffness: 35,
    damping: 22,
  });

  // Parallax movement while scrolling
  const { scrollY } = useScroll();

  const scrollOffset = useTransform(
    scrollY,
    (value) => Math.min(value * 0.025, 120)
  );

  const backgroundY = useTransform(
    [smoothY, scrollOffset],
    ([pointer, scroll]) => pointer + scroll
  );

  const [shootingStars, setShootingStars] = useState([]);
  const [sequence, setSequence] = useState(0);

  // Mouse movement
  useEffect(() => {
    const handleMouseMove = (event) => {
      const x =
        (event.clientX / window.innerWidth - 0.5) * -24;

      const y =
        (event.clientY / window.innerHeight - 0.5) * -20;

      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener("pointermove", handleMouseMove, {
      passive: true,
    });

    return () => {
      window.removeEventListener("pointermove", handleMouseMove);
    };
  }, [mouseX, mouseY]);

  // Three shooting stars immediately, then every 10 seconds
  useEffect(() => {
    let patternIndex = 0;
    let removalTimer;

    const launchSequence = () => {
      const pattern =
        shootingStarPatterns[
          patternIndex % shootingStarPatterns.length
        ];

      setSequence((previous) => previous + 1);

      const batch = pattern.map((star, index) => ({
        ...star,
        id: `${patternIndex}-${index}-${Date.now()}`,
        delay: index * 0.35,
      }));

      setShootingStars(batch);

      patternIndex++;

      window.clearTimeout(removalTimer);

      removalTimer = window.setTimeout(() => {
        setShootingStars([]);
      }, 3500);
    };

    // First sequence appears shortly after mounting
    const initialTimer = window.setTimeout(
      launchSequence,
      1200
    );

    const interval = window.setInterval(
      launchSequence,
      10000
    );

    return () => {
      window.clearTimeout(initialTimer);
      window.clearTimeout(removalTimer);
      window.clearInterval(interval);
    };
  }, []);

  return (
    <div className="global-atmosphere" aria-hidden="true">

      {/* Global constellation network */}
      <motion.div
        className="global-constellation-layer"
        style={{
          x: smoothX,
          y: backgroundY,
        }}
      >
        <svg
          className="global-constellation-svg"
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
        >
          <defs>
            <radialGradient id="globalStarGlow">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop
                offset="100%"
                stopColor="#B9A0F5"
                stopOpacity="0"
              />
            </radialGradient>
          </defs>

          <g className="global-constellation-lines">
            {constellationPaths.map((path, index) => (
              <polyline
                key={index}
                points={path}
                style={{
                  animationDelay: `${index * 0.5}s`,
                }}
              />
            ))}
          </g>

          <g>
            {stars.map(([cx, cy], index) => (
              <circle
                key={index}
                cx={cx}
                cy={cy}
                r={index % 5 === 0 ? 3 : 1.8}
                className="global-star"
                style={{
                  animationDelay: `${(index % 9) * 0.4}s`,
                }}
              />
            ))}
          </g>

          <g>
            <circle
              cx="190"
              cy="95"
              r="24"
              fill="url(#globalStarGlow)"
            />
            <circle
              cx="650"
              cy="95"
              r="24"
              fill="url(#globalStarGlow)"
            />
            <circle
              cx="1080"
              cy="380"
              r="24"
              fill="url(#globalStarGlow)"
            />
            <circle
              cx="700"
              cy="755"
              r="26"
              fill="url(#globalStarGlow)"
            />
          </g>
        </svg>
      </motion.div>

      {/* Shooting stars */}
      {shootingStars.map((star) => (
        <motion.div
          key={`${sequence}-${star.id}`}
          className="global-shooting-star"
          style={{
            top: `${star.top}%`,
            left: `${star.left}%`,
          }}
          initial={{
            opacity: 0,
            x: 0,
            y: 0,
            rotate: star.angle,
            scale: 0.7,
          }}
          animate={{
            opacity: [0, 1, 1, 0],
            x: Math.min(star.dx, window.innerWidth * 0.55),
            y: star.dy,
            scale: [0.7, 1, 0.8],
          }}
          transition={{
            duration: 2.2,
            delay: star.delay,
            ease: "easeOut",
          }}
        >
          <span />
        </motion.div>
      ))}

    </div>
  );
}