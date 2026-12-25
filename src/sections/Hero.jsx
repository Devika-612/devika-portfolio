import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { ArrowDown, ArrowUpRight, ArrowRight } from 'lucide-react'

function Hero() {
  const heroRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })

  // INTRODUCTION ANIMATION
  const textOpacity = useTransform(
    scrollYProgress,
    [0, 0.3, 0.55],
    [1, 1, 0]
  )

  const textY = useTransform(scrollYProgress, [0, 0.55], [0, -100])

  // DESKTOP PORTRAIT ANIMATION
  const portraitY = useTransform(
    scrollYProgress,
    [0, 0.7],
    [180, -70]
  )

  const portraitScale = useTransform(
    scrollYProgress,
    [0, 0.7],
    [0.85, 1.08]
  )

  // MOBILE PORTRAIT POSITION
  const mobilePortraitY = useTransform(
    scrollYProgress,
    [0, 0.7],
    [30, -15]
  )

  // DESKTOP PORTRAIT COLOUR
  const portraitFilter = useTransform(
    scrollYProgress,
    [0, 0.65],
    [
      'brightness(0.25) saturate(0.3)',
      'brightness(1) saturate(1)',
    ]
  )

  // MOBILE PORTRAIT COLOUR
  // Keeps the portrait muted throughout the mobile cards area.
  const mobilePortraitFilter = useTransform(
  scrollYProgress,
  [0, 0.5, 0.8, 1],
  [
    'brightness(0.7) saturate(0.85)',
    'brightness(0.9) saturate(0.9)',
    'brightness(0.9) saturate(0.9)',
    'brightness(0.9) saturate(0.9)',
  ]
)

  const portraitOpacity = useTransform(
    scrollYProgress,
    [0, 0.2, 0.65],
    [0.65, 0.85, 1]
  )

  // SIX FLOATING CARD ANIMATIONS
  const card1Opacity = useTransform(scrollYProgress, [0.05, 0.2, 0.65], [0, 1, 1])
  const card2Opacity = useTransform(scrollYProgress, [0.15, 0.3, 0.7], [0, 1, 1])
  const card3Opacity = useTransform(scrollYProgress, [0.25, 0.4, 0.75], [0, 1, 1])
  const card4Opacity = useTransform(scrollYProgress, [0.35, 0.5, 0.8], [0, 1, 1])
  const card5Opacity = useTransform(scrollYProgress, [0.45, 0.6, 0.85], [0, 1, 1])
  const card6Opacity = useTransform(scrollYProgress, [0.55, 0.7, 0.95], [0, 1, 1])

  const card1Y = useTransform(scrollYProgress, [0.05, 0.4], [40, 0])
  const card2Y = useTransform(scrollYProgress, [0.15, 0.45], [40, 0])
  const card3Y = useTransform(scrollYProgress, [0.25, 0.55], [40, 0])
  const card4Y = useTransform(scrollYProgress, [0.35, 0.65], [40, 0])
  const card5Y = useTransform(scrollYProgress, [0.45, 0.75], [40, 0])
  const card6Y = useTransform(scrollYProgress, [0.55, 0.85], [40, 0])

  const indicatorOpacity = useTransform(
    scrollYProgress,
    [0, 0.18],
    [1, 0]
  )

  // CARD INFORMATION
  const cards = [
    {
      number: '01',
      label: 'EDUCATION',
      title: 'Computer Science',
      description: 'B.Tech · ASIET',
      symbol: '✳',
      opacity: card1Opacity,
      y: card1Y,
      position: 'left-[4%] lg:left-[9%] top-[20%]',
    },
    {
      number: '02',
      label: 'EXPLORING',
      title: 'Data & Insights',
      description: 'Finding stories in data.',
      symbol: '◈',
      opacity: card2Opacity,
      y: card2Y,
      position: 'right-[4%] lg:right-[9%] top-[25%]',
    },
    {
      number: '03',
      label: 'BUILDING',
      title: 'Full-Stack Projects',
      description: 'Turning ideas into experiences.',
      symbol: '⌘',
      opacity: card3Opacity,
      y: card3Y,
      position: 'left-[5%] lg:left-[13%] top-[52%]',
    },
    {
      number: '04',
      label: 'COMMUNITY',
      title: 'GDG on Campus',
      description: 'Content · Collaboration · Leadership',
      symbol: '✧',
      opacity: card4Opacity,
      y: card4Y,
      position: 'right-[5%] lg:right-[13%] top-[56%]',
    },
    {
      number: '05',
      label: 'ALWAYS LEARNING',
      title: 'Curiosity First',
      description: 'Learning something new, every day.',
      symbol: '✦',
      opacity: card5Opacity,
      y: card5Y,
      position: 'left-[7%] lg:left-[18%] bottom-[8%]',
    },
    {
      number: '06',
      label: 'MY APPROACH',
      title: 'Create Together',
      description: 'Ideas grow through collaboration.',
      symbol: '♡',
      opacity: card6Opacity,
      y: card6Y,
      position: 'right-[7%] lg:right-[18%] bottom-[8%]',
    },
  ]

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen sm:h-[250vh] bg-transparent"
    >

      {/* HERO STAGE */}
      <div className="relative sm:sticky sm:top-0 h-screen min-h-[650px] overflow-hidden flex items-center justify-center">

        {/* BACKGROUND ATMOSPHERE */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[10%] right-[10%] w-96 h-96 rounded-full bg-[#8B6ED5]/10 blur-[150px]" />

          <div className="absolute bottom-[5%] left-[5%] w-96 h-96 rounded-full bg-[#B9A0F5]/10 blur-[150px]" />

          <div
            className="absolute inset-0 opacity-[0.025]"
            style={{
              backgroundImage: 'radial-gradient(#D9C9FF 1px, transparent 1px)',
              backgroundSize: '45px 45px',
            }}
          />
        </div>

        {/* CONSTELLATION BACKGROUND */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none opacity-40"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
        >
          <g
            fill="none"
            stroke="#B9A0F5"
            strokeWidth="0.8"
            opacity="0.45"
          >
            <path d="M100 180 L180 120 L250 210 L340 160" />
            <path d="M1080 150 L1160 220 L1260 130 L1350 200" />
            <path d="M80 650 L170 590 L260 680 L330 620" />
            <path d="M1080 680 L1170 610 L1270 700 L1370 640" />
          </g>

          <g fill="#D9C9FF">
            {[
              [100, 180], [180, 120], [250, 210], [340, 160],
              [1080, 150], [1160, 220], [1260, 130], [1350, 200],
              [80, 650], [170, 590], [260, 680], [330, 620],
              [1080, 680], [1170, 610], [1270, 700], [1370, 640],
            ].map(([cx, cy], index) => (
              <circle
                key={index}
                cx={cx}
                cy={cy}
                r={index % 3 === 0 ? 2.5 : 1.6}
                className="constellation-star"
              />
            ))}
          </g>
        </svg>

        {/* FLOATING STARS */}
        {[
          'top-[18%] left-[38%]',
          'top-[30%] right-[25%]',
          'bottom-[28%] left-[24%]',
          'bottom-[20%] right-[35%]',
          'top-[65%] right-[12%]',
          'top-[12%] left-[15%]',
        ].map((position, index) => (
          <motion.div
            key={index}
            className={`absolute ${position} w-1 h-1 rounded-full bg-[#D9C9FF]`}
            animate={{
              opacity: [0.2, 1, 0.2],
              scale: [0.8, 1.6, 0.8],
            }}
            transition={{
              duration: 2 + index * 0.5,
              repeat: Infinity,
              delay: index * 0.4,
            }}
          />
        ))}

        {/* MOBILE PORTRAIT */}
        <motion.div
          style={{
            y: mobilePortraitY,
            opacity: portraitOpacity,
            filter: mobilePortraitFilter,
          }}
          className="absolute z-10 bottom-0 left-1/2 -translate-x-1/2 w-[250px] max-w-[75vw] sm:hidden pointer-events-none"
        >
          <img
            src="/images/profile/profile-cutout.png"
            alt="Portrait of Devika P S"
            draggable="false"
            className="w-full h-auto object-contain"
            style={{
              filter: 'drop-shadow(0 0 35px rgba(185,160,245,0.22))',
            }}
          />
        </motion.div>

        {/* DESKTOP PORTRAIT */}
        <motion.div
          style={{
            y: portraitY,
            scale: portraitScale,
            opacity: portraitOpacity,
            filter: portraitFilter,
          }}
          className="absolute z-10 bottom-[-13%] left-1/2 -translate-x-1/2 w-[340px] md:w-[430px] lg:w-[500px] hidden sm:block pointer-events-none"
        >
          <img
            src="/images/profile/profile-cutout.png"
            alt="Portrait of Devika P S"
            draggable="false"
            className="w-full h-auto object-contain"
            style={{
              filter: 'drop-shadow(0 0 35px rgba(185,160,245,0.22))',
            }}
          />
        </motion.div>

        {/* MAIN INTRODUCTION */}
        <motion.div
          style={{
            opacity: textOpacity,
            y: textY,
          }}
          className="relative z-20 w-full px-6 sm:px-12 lg:px-20 flex flex-col items-center text-center"
        >
          <p className="text-xs sm:text-sm tracking-[0.3em] uppercase text-[#D9C9FF] mb-7">
            DATA · TECHNOLOGY · CREATIVITY
          </p>

          <h1
            className="text-[4.5rem] sm:text-[6.5rem] md:text-[8rem] lg:text-[10rem] leading-[1.05] text-[#D9C9FF]"
            style={{
              fontFamily: 'var(--font-script)',
              textShadow: '0 4px 35px rgba(13,11,20,0.8)',
            }}
          >
            Devika P S<span className="text-[#B9A0F5]">.</span>
          </h1>

          <p className="mt-5 text-xs sm:text-sm tracking-[0.2em] uppercase text-white">
            Data Analyst
            <span className="text-[#B9A0F5] mx-3">✦</span>
            Full-Stack Developer
          </p>

          <p className="text-[#E0DAEB] text-sm sm:text-base lg:text-lg leading-8 max-w-xl mt-7">
            Curious about data, passionate about technology,
            and always excited to turn ideas into something meaningful.
            Learning, creating and growing with every new experience.
          </p>

          {/* ACTION LINKS */}
          <div className="flex flex-wrap justify-center items-center gap-8 mt-9">
            <a
              href="/resume/Devika-Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 text-sm text-[#D9C9FF] border-b border-[#B9A0F5]/50 pb-2 hover:text-white hover:border-white transition-all"
            >
              Explore my resume

              <ArrowUpRight
                size={17}
                className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
              />
            </a>

            <a
              href="#contact"
              className="group flex items-center gap-2 text-sm text-white hover:text-[#D9C9FF] transition-colors"
            >
              Let's connect

              <ArrowRight
                size={16}
                className="group-hover:translate-x-1 transition-transform"
              />
            </a>
          </div>
        </motion.div>

        {/* DESKTOP FLOATING INFORMATION CARDS */}
        {cards.map((card) => (
          <motion.div
            key={card.number}
            style={{
              opacity: card.opacity,
              y: card.y,
            }}
            className={`absolute z-30 hidden sm:block ${card.position}`}
          >
            <div className="portfolio-float-card">
              <span className="card-label">
                {card.number} / {card.label}
              </span>

              <p className="card-title">
                {card.title}
              </p>

              <p className="card-description">
                {card.description}
              </p>

              <span className="card-symbol">
                {card.symbol}
              </span>
            </div>
          </motion.div>
        ))}

        {/* SCROLL INDICATOR */}
        <motion.div
          style={{ opacity: indicatorOpacity }}
          className="absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-[#A8A1B5] z-40"
        >
          <span className="text-[10px] tracking-[0.25em] uppercase">
            Scroll to discover
          </span>

          <motion.div
            animate={{ y: [0, 7, 0] }}
            transition={{
              duration: 1.6,
              repeat: Infinity,
            }}
          >
            <ArrowDown size={17} strokeWidth={1.2} />
          </motion.div>
        </motion.div>

      </div>

      {/* MOBILE INFORMATION CARDS */}
      <div className="sm:hidden relative z-30 w-full px-5 pt-12 pb-20">

        <div className="text-center mb-9">
          <p className="text-xs tracking-[0.3em] uppercase text-[#B9A0F5]">
            A LITTLE ABOUT MY JOURNEY
          </p>

          <h2 className="text-2xl text-[#D9C9FF] mt-3">
            What makes me, me.
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {cards.map((card, index) => (
            <motion.div
              key={card.number}
              initial={{
                opacity: 0,
                y: 30,
                filter: 'blur(8px)',
              }}
              whileInView={{
                opacity: 1,
                y: 0,
                filter: 'blur(0px)',
              }}
              viewport={{
                once: true,
                amount: 0.2,
              }}
              transition={{
                duration: 0.7,
                delay: (index % 2) * 0.12,
              }}
              whileHover={{
                y: -5,
              }}
              className="min-w-0 h-full"
            >
              <div className="portfolio-float-card relative h-full min-h-[135px] p-4">
                <span className="card-label text-[9px]">
                  {card.number} / {card.label}
                </span>

                <p className="card-title text-sm mt-3">
                  {card.title}
                </p>

                <p className="card-description text-xs mt-2">
                  {card.description}
                </p>

                <span className="card-symbol">
                  {card.symbol}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

    </section>
  )
}

export default Hero