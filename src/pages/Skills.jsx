import { motion } from "motion/react";
import {
  Code2,
  Globe,
  Database,
  BrainCircuit,
  ArrowUpRight,
} from "lucide-react";
import { Link } from "react-router-dom";

import ContactSection from "../components/ContactSection";
import "./Skills.css";

const skillGroups = [
  {
    number: "01",
    icon: Code2,
    title: "Programming Languages",
    description:
      "Languages I explore to understand programming concepts, solve problems and develop applications.",
    skills: ["Python", "C", "JavaScript"],
  },
  {
    number: "02",
    icon: Globe,
    title: "Frontend Development",
    description:
      "Creating user interfaces and exploring technologies behind interactive web experiences.",
    skills: ["HTML", "CSS", "React.js"],
  },
  {
    number: "03",
    icon: Database,
    title: "Backend & Databases",
    description:
      "Working with server-side technologies, APIs and databases to understand how applications work.",
    skills: ["SQL", "Node.js", "MongoDB", "ChromaDB", "FastAPI"],
  },
  {
    number: "04",
    icon: BrainCircuit,
    title: "Tools, AI & Productivity",
    description:
      "Exploring development tools, AI technologies and practical productivity applications.",
    skills: ["Git", "GitHub", "Groq", "Microsoft Excel"],
  },
];

function SkillCard({ group, index }) {
  const Icon = group.icon;

  const direction = index % 2 === 0 ? -100 : 100;

  return (
    <motion.article
      initial={{
        opacity: 0,
        x: direction,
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
        delay: (index % 2) * 0.15,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{
        y: -8,
        transition: { duration: 0.3 },
      }}
      className="skills-card"
    >
      {/* Card heading */}
      <div className="skills-card-top">
        <motion.div
          whileHover={{ rotate: 8, scale: 1.1 }}
          className="skills-icon"
        >
          <Icon size={28} strokeWidth={1.5} />
        </motion.div>

        <span className="skills-number">
          {group.number}
        </span>
      </div>

      {/* Card title */}
      <h3>{group.title}</h3>

      {/* Description */}
      <p className="skills-card-description">
        {group.description}
      </p>

      {/* Technology chips */}
      <div className="skills-list">
        {group.skills.map((skill) => (
          <motion.span
            key={skill}
            whileHover={{ y: -4, scale: 1.04 }}
            className="skill-chip"
          >
            {skill}
          </motion.span>
        ))}
      </div>

      {/* Decorative line */}
      <div className="skills-card-decoration">
        <span />
      </div>
    </motion.article>
  );
}

export default function Skills() {
  return (
    <main className="skills-page">

      <div className="skills-content">

        {/* 01. Introduction */}
        <section className="skills-intro">

          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="skills-intro-inner"
          >
            <p className="skills-eyebrow">
              WHAT I BRING TO THE TABLE
            </p>

            <h1>
              Skills &
              <br />
              <span>Technologies.</span>
            </h1>

            <p className="skills-intro-description">
              A growing collection of tools, technologies and concepts
              that I'm exploring, learning and applying through
              projects and practical experiences.
            </p>

            <div className="skills-intro-decoration">
              <span />
              ALWAYS LEARNING · ALWAYS BUILDING
              <span />
            </div>
          </motion.div>

        </section>

        {/* 02. Skill categories */}
        <section className="skills-section">

          <div className="skills-heading">

            <p className="skills-eyebrow">
              MY TECH TOOLKIT
            </p>

            <h2>
              Things I work
              <span> with.</span>
            </h2>

            <p>
              Different technologies, different possibilities.
              Each one adds something new to my learning journey.
            </p>

          </div>

          {/* Skill cards */}
          <div className="skills-grid">

            {skillGroups.map((group, index) => (
              <SkillCard
                key={group.number}
                group={group}
                index={index}
              />
            ))}

          </div>

          {/* 03. Projects navigation */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="skills-experience-link"
          >
            <p>CURIOUS ABOUT WHAT I'VE BUILT?</p>

            <h3>
              Ideas brought to life.
              <span> Explore my projects.</span>
            </h3>

            <Link to="/projects">
              Explore My Projects
              <ArrowUpRight size={18} />
            </Link>
          </motion.div>

        </section>

        {/* 04. Learning philosophy */}
        <section className="skills-philosophy">

          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="skills-philosophy-inner"
          >
            <p className="skills-eyebrow">
              ALWAYS IN PROGRESS
            </p>

            <h2>
              Not just collecting skills.
              <br />
              <span>Learning how to use them.</span>
            </h2>

            <p>
              Every project is an opportunity to experiment,
              make mistakes, understand something better and grow.
            </p>

          </motion.div>

        </section>

        {/* 05. Contact */}
        <ContactSection />

      </div>
    </main>
  );
}