import { motion } from "motion/react";
import {
  ArrowUpRight,
  Code2,
  Database,
  GraduationCap,
  Sparkles,
  Users,
} from "lucide-react";

import ContactSection from "../components/ContactSection";
import "./About.css";

const interests = [
  {
    icon: Database,
    title: "Data & Insights",
    description:
      "Exploring data, discovering meaningful patterns and turning information into useful insights.",
    number: "01",
  },
  {
    icon: Code2,
    title: "Full-Stack Development",
    description:
      "Building web experiences, experimenting with technologies and bringing creative ideas to life.",
    number: "02",
  },
  {
    icon: Sparkles,
    title: "AI & Innovation",
    description:
      "Exploring AI-powered tools and discovering new possibilities through experimentation.",
    number: "03",
  },
];

function SectionLabel({ children }) {
  return (
    <p className="about-section-label">
      <span />
      {children}
      <span />
    </p>
  );
}

function RevealCard({ children, index, className = "" }) {
  const direction = index % 2 === 0 ? -1 : 1;

  return (
    <motion.article
      initial={{
        opacity: 0,
        x: direction * 110,
        y: 25,
        scale: 0.96,
        filter: "blur(8px)",
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        filter: "blur(0px)",
      }}
      viewport={{
        once: true,
        amount: 0.2,
      }}
      transition={{
        duration: 0.85,
        delay: index * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{
        y: -9,
        transition: { duration: 0.3 },
      }}
      className={`about-card ${className}`}
    >
      {children}
    </motion.article>
  );
}

function JourneyCard({
  icon: Icon,
  label,
  title,
  subtitle,
  description,
  footer,
  index,
}) {
  return (
    <RevealCard index={index}>
      <motion.div
        whileHover={{ rotate: 7, scale: 1.1 }}
        className="about-card-icon"
      >
        <Icon size={29} strokeWidth={1.5} />
      </motion.div>

      <p className="about-card-label">{label}</p>

      <h3 className="about-card-title">{title}</h3>

      <p className="about-card-subtitle">{subtitle}</p>

      <p className="about-card-description">{description}</p>

      <div className="about-card-footer">
        <span />
        {footer}
      </div>
    </RevealCard>
  );
}

export default function About() {
  return (
    <main className="about-page">
      <div className="about-content">

        {/* 01. INTRODUCTION */}
        <section className="about-intro">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85 }}
            className="about-intro-content"
          >
            <SectionLabel>GETTING TO KNOW ME</SectionLabel>

            <h1>
              Hello, I'm
              <br />
              <span>Devika P S.</span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.7 }}
              className="about-intro-description"
            >
              A curious mind with a passion for technology, creativity
              and continuous learning. I enjoy exploring ideas, solving
              problems and turning what I learn into something meaningful.
            </motion.p>

            <p className="about-intro-secondary">
              Currently pursuing my B.Tech in Computer Science and
              Engineering, I'm exploring the intersection of data,
              development and emerging technologies.
            </p>

            <div className="about-actions">
              <a
                href="/resume/Devika-Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="about-primary-button"
              >
                Explore Resume
                <ArrowUpRight size={17} />
              </a>

              <a
                href="#my-journey"
                className="about-secondary-button"
              >
                My Journey
                <ArrowUpRight size={17} />
              </a>
            </div>

            {/* PORTRAIT */}
            <motion.div
              initial={{ opacity: 0, y: 35, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.4 }}
              className="about-portrait"
            >
              <div className="about-portrait-frame">
                <img
                  src="/images/profile/profile.jpg"
                  alt="Portrait of Devika"
                />
              </div>

              <div className="about-portrait-caption">
                <span>CURRENTLY</span>
                <p>Learning. Building. Growing.</p>
              </div>
            </motion.div>
          </motion.div>
        </section>

        {/* 02. MY JOURNEY */}
        <section id="my-journey" className="about-section">
          <div className="about-section-heading">
            <SectionLabel>THE JOURNEY SO FAR</SectionLabel>

            <h2>
              A little about my
              <span> world.</span>
            </h2>

            <p>
              Every experience, opportunity and challenge has contributed
              something to the person I'm becoming.
            </p>
          </div>

          <div className="about-journey-grid">
            <JourneyCard
              index={0}
              icon={GraduationCap}
              label="EDUCATION"
              title="B.Tech in Computer Science"
              subtitle="Adi Shankara Institute of Engineering and Technology"
              description="My academic journey has helped me build a foundation in computer science while encouraging me to explore different areas of technology and practical development."
              footer="Academic performance · CGPA 8.95"
            />

            <JourneyCard
              index={1}
              icon={Users}
              label="BEYOND ACADEMICS"
              title="Community & Collaboration"
              subtitle="GDG on Campus · ASIET"
              description="Being part of the developer community has given me opportunities to collaborate, contribute to events, exchange ideas and learn alongside people who share an interest in technology."
              footer="Content Lead · GDG on Campus"
            />
          </div>
        </section>

        {/* 03. AREAS OF INTEREST */}
        <section className="about-section about-interests">
          <div className="about-section-heading">
            <SectionLabel>WHAT EXCITES ME</SectionLabel>

            <h2>
              Things I'm curious
              <span> about.</span>
            </h2>

            <p>
              A few areas that keep me curious, motivated and excited
              to explore new possibilities.
            </p>
          </div>

          <div className="about-interest-grid">
            {interests.map((item, index) => {
              const Icon = item.icon;

              return (
                <RevealCard key={item.number} index={index}>
                  <motion.div
                    whileHover={{ rotate: 8, scale: 1.12 }}
                    className="about-card-icon"
                  >
                    <Icon size={29} strokeWidth={1.5} />
                  </motion.div>

                  <p className="about-card-number">{item.number}</p>

                  <h3 className="about-card-title">
                    {item.title}
                  </h3>

                  <p className="about-card-description">
                    {item.description}
                  </p>

                  <div className="about-card-decoration" />
                </RevealCard>
              );
            })}
          </div>
        </section>

        {/* 04. PERSONAL PHILOSOPHY */}
        <section className="about-philosophy">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="about-philosophy-content"
          >
            <SectionLabel>A THOUGHT I CARRY</SectionLabel>

            <h2>
              "Stay curious.
              <br />
              <span>Keep creating.</span>
              <br />
              Never stop growing."
            </h2>

            <p>
              One step, one experience and one idea at a time.
            </p>
          </motion.div>
        </section>

      </div>

      {/* 05. CONTACT */}
      <div className="relative z-10">
        <ContactSection />
      </div>
    </main>
  );
}
