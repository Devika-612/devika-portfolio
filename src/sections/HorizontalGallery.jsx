import { useRef, useState, useLayoutEffect } from "react";
import {
  motion,
  useScroll,
  useTransform,
} from "motion/react";
import { ArrowDown } from "lucide-react";

const galleryItems = [
  {
    image: "/images/gallery/gallery-01.jpg",
    category: "THE JOURNEY",
    title: "Moments that matter",
    description: "Every experience adds a new chapter to the journey.",
  },
  {
    image: "/images/gallery/gallery-02.jpg",
    category: "CAMPUS LIFE",
    title: "Beyond the classroom",
    description: "Some of the best lessons happen outside the classroom.",
  },
  {
    image: "/images/gallery/gallery-03.jpg",
    category: "COMMUNITY",
    title: "Building together",
    description: "Surrounded by people who inspire, support and grow.",
  },
  {
    image: "/images/gallery/gallery-04.jpg",
    category: "EVENTS",
    title: "Ideas into action",
    description: "Turning creative ideas into memorable experiences.",
  },
  {
    image: "/images/gallery/gallery-05.jpg",
    category: "COLLABORATION",
    title: "Better together",
    description: "Learning that meaningful things happen when we collaborate.",
  },
  {
    image: "/images/gallery/gallery-06.jpg",
    category: "EXPLORATION",
    title: "Learning by doing",
    description: "Exploring new possibilities and discovering along the way.",
  },
  {
    image: "/images/gallery/gallery-07.jpg",
    category: "MEMORIES",
    title: "Little moments, big memories",
    description: "The little moments that make every experience special.",
  },
  {
    image: "/images/gallery/gallery-08.jpg",
    category: "CREATIVITY",
    title: "A space to create",
    description: "Finding inspiration in the things I create and experience.",
  },
  {
    image: "/images/gallery/gallery-09.jpg",
    category: "LEARNING",
    title: "Always discovering",
    description: "Staying curious, exploring ideas and learning something new.",
  },
  {
    image: "/images/gallery/gallery-10.jpg",
    category: "TEAMWORK",
    title: "Growing together",
    description: "Every shared experience brings a new perspective.",
  },
  {
    image: "/images/gallery/gallery-11.jpg",
    category: "EXPERIENCES",
    title: "Unforgettable days",
    description: "Collecting experiences that stay long after the moment.",
  },
  {
    image: "/images/gallery/gallery-12.jpg",
    category: "CELEBRATIONS",
    title: "Making memories",
    description: "Celebrating the people, moments and milestones along the way.",
  },
  {
    image: "/images/gallery/gallery-13.jpg",
    category: "INSPIRATION",
    title: "Finding new perspectives",
    description: "Seeing things differently and finding inspiration everywhere.",
  },
  {
    image: "/images/gallery/gallery-14.jpg",
    category: "ADVENTURES",
    title: "Every moment counts",
    description: "Making room for new experiences and unexpected adventures.",
  },
  {
    image: "/images/gallery/gallery-15.jpg",
    category: "THE STORY CONTINUES",
    title: "More to come",
    description: "Still learning, creating and collecting moments along the way.",
  },
];

function GalleryCard({ item, index, progress, focusAt }) {
  const isEven = index % 2 === 0;

  const start = Math.max(0, focusAt - 0.035);
  const end = Math.min(1, focusAt + 0.035);

  const y = useTransform(
    progress,
    [start, end],
    [isEven ? -85 : 85, 0]
  );

  const opacity = useTransform(
    progress,
    [start, end],
    [0.4, 1]
  );

  const scale = useTransform(
    progress,
    [start, end],
    [0.96, 1]
  );

  const filter = useTransform(
  progress,
  [start, end],
  index === 0
    ? [
        "blur(0px) grayscale(0%)",
        "blur(0px) grayscale(0%)",
      ]
    : [
        "blur(12px) grayscale(100%)",
        "blur(0px) grayscale(0%)",
      ]
);

  return (
    <motion.article
      style={{ y, opacity, scale }}
      className="group w-[280px] shrink-0 sm:w-[380px] lg:w-[460px]"
    >
      {/* Photograph */}
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#B9A0F5]/20 bg-[#15111F]">

        <motion.img
          src={item.image}
          alt={item.title}
          style={{ filter }}
          className="h-full w-full object-contain transition-opacity duration-500 group-hover:opacity-90"
          loading="eager"
        />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0B14]/70 via-transparent to-transparent" />

        <span className="absolute bottom-5 left-5 text-xs tracking-[0.25em] text-[#D9C9FF]">
          {item.category}
        </span>
      </div>

      {/* Photo description */}
      <div className="mt-5">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-lg font-light text-[#F7F4FF] sm:text-xl">
            {item.title}
          </h3>

          <span className="shrink-0 text-sm text-[#8B6ED5]">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <p className="mt-2 max-w-sm text-xs leading-6 text-[#A8A1B5] sm:text-sm">
          {item.description}
        </p>

        <div className="mt-4 h-px w-12 bg-[#B9A0F5]/40 transition-all duration-500 group-hover:w-24" />
      </div>
    </motion.article>
  );
}

export default function HorizontalGallery() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  const [scrollBounds, setScrollBounds] = useState({
    startX: 0,
    endX: 0,
    distance: 0,
  });

  const [focusPoints, setFocusPoints] = useState([]);

  useLayoutEffect(() => {
    const updateDimensions = () => {
      if (!trackRef.current) return;

      const track = trackRef.current;
      const cards = Array.from(track.children);

      if (!cards.length) return;

      const viewportWidth = window.innerWidth;
      const viewportCenter = viewportWidth / 2;

      const firstCenter =
        cards[0].offsetLeft + cards[0].offsetWidth / 2;

      const lastCenter =
        cards[cards.length - 1].offsetLeft +
        cards[cards.length - 1].offsetWidth / 2;

      const distance = Math.max(
        0,
        lastCenter - firstCenter
      );

      // Centre the first and last photographs.
      const startX = viewportCenter - firstCenter;
      const endX = viewportCenter - lastCenter;

      setScrollBounds({
        startX,
        endX,
        distance,
      });

      // Calculate when each photograph reaches the centre.
      const points = cards.map((card) => {
        const center =
          card.offsetLeft + card.offsetWidth / 2;

        return distance > 0
          ? Math.max(
              0,
              Math.min(1, (center - firstCenter) / distance)
            )
          : 0;
      });

      setFocusPoints(points);
    };

    updateDimensions();

    const observer = new ResizeObserver(updateDimensions);

    if (trackRef.current) {
      observer.observe(trackRef.current);
    }

    window.addEventListener("resize", updateDimensions);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateDimensions);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(
    scrollYProgress,
    [0, 1],
    [scrollBounds.startX, scrollBounds.endX]
  );

  return (
    <section
      ref={sectionRef}
      style={{
        height: `calc(100vh + ${scrollBounds.distance * 1.8}px)`,
      }}
      className="relative bg-transparent text-[#F7F4FF]"
    >
      <div className="sticky top-0 h-screen overflow-hidden">

        {/* Section heading */}
        <div className="absolute left-8 top-20 z-20 sm:left-14 lg:left-24">

          <p className="mb-3 text-xs tracking-[0.35em] text-[#B9A0F5]">
            A LITTLE PIECE OF MY WORLD
          </p>

          <h2 className="text-3xl font-light tracking-tight sm:text-5xl">
            Life beyond the{" "}
            <span className="text-[#B9A0F5]">screen.</span>
          </h2>

          <p className="mt-3 max-w-sm text-sm leading-6 text-[#A8A1B5]">
            Experiences, people and moments that make the journey meaningful.
          </p>

        </div>

        {/* Horizontal photo gallery */}
        <motion.div
          ref={trackRef}
          style={{ x }}
          className="absolute left-0 top-[38%] flex w-max items-start gap-6 px-8 sm:gap-10 sm:px-14 lg:px-24"
        >
          {galleryItems.map((item, index) => (
            <GalleryCard
              key={item.image}
              item={item}
              index={index}
              progress={scrollYProgress}
              focusAt={focusPoints[index] ?? 0}
            />
          ))}
        </motion.div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 right-8 z-20 flex items-center gap-3 text-xs tracking-[0.2em] text-[#A8A1B5] sm:right-14 lg:right-24">

          SCROLL TO EXPLORE

          <ArrowDown
            size={15}
            className="animate-bounce text-[#B9A0F5]"
          />

        </div>

        {/* Decorative line */}
        <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#B9A0F5]/30 to-transparent" />

      </div>
    </section>
  );
}