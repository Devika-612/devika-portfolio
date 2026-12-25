import { motion } from "motion/react";

import {
  ArrowUpRight,
  Code2,
  BriefcaseBusiness,
} from "lucide-react";

import { FaGithub } from "react-icons/fa";

import ContactSection from "../components/ContactSection";
import "./Projects.css";

// ==========================================
// PROJECT DETAILS
// ==========================================

const projects = [
  {
    number: "01",
    category: "AI / MACHINE LEARNING",
    title: "Ask My Notes",
    description:
      "An AI-powered document question-answering assistant that allows students to upload study materials and ask questions based on their content. It provides contextual answers to make learning and exam preparation easier.",
    technologies: [
      "Python",
      "FastAPI",
      "React",
      "ChromaDB",
      "Groq",
      "Vite",
    ],
    github: "https://github.com/Devika-612/ask-my-notes",
  },
  {
    number: "02",
    category: "AI / EDUCATION",
    title: "ExamPrep Q&A",
    description:
      "An AI-powered exam preparation assistant designed to help students study more effectively using syllabi, lecture notes and previous question papers. It supports syllabus-based answers, repeated-question analysis and personalized study preparation.",
    technologies: [
      "Python",
      "FastAPI",
      "React",
      "Vite",
      "ChromaDB",
      "Groq API",
      "JavaScript",
    ],
    github: "https://github.com/lakshmipriyakj123/ExamPilot",
  },
  {
    number: "03",
    category: "WEB DEVELOPMENT",
    title: "Lavender Lo-Fi",
    description:
      "An immersive relaxation and productivity website featuring a lo-fi music player, ambient sound mixer, Pomodoro timer, breathing exercises, virtual companions, journaling and daily planning tools. Designed to create a peaceful digital workspace.",
    technologies: [
      "Python",
      "Flask",
      "HTML5",
      "CSS3",
      "JavaScript",
      "Web Audio API",
      "JSON",
    ],
    github: "https://github.com/Devika-612/Lavender-Lofi",
  },
  {
    number: "04",
    category: "FULL-STACK DEVELOPMENT",
    title: "Inkspire",
    description:
      "A full-stack blogging platform where users can create, publish and explore blog posts. It includes features such as searching articles, liking posts, commenting and managing published content.",
    technologies: [
      "MongoDB",
      "Express.js",
      "React",
      "Node.js",
    ],
    github: "https://github.com/Govindan007/inkspire",
  },
  {
    number: "05",
    category: "WEB DEVELOPMENT",
    title: "EcoPulse",
    description:
      "A sustainability-focused web application designed to encourage environmentally conscious habits and promote sustainable living through an interactive digital experience.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
    ],
    github: "https://github.com/Devika-612/Eco-pulse",
  },
  {
    number: "06",
    category: "INTERNET OF THINGS",
    title: "Smart Child Safety Bag",
    description:
      "An IoT-based mini project designed with child safety in mind. It integrates electronic components and sensors to support safety-focused monitoring and assistance.",
    technologies: [
      "IoT",
      "Embedded Systems",
      "Sensors",
    ],
    github: null,
  },
  {
    number: "07",
    category: "INTERNET OF THINGS",
    title: "Smart Car Parking System",
    description:
      "An automated parking management system that detects occupied and available parking spaces. It identifies incoming vehicles and controls the entrance mechanism to help manage parking efficiently.",
    technologies: [
      "IoT",
      "Embedded Systems",
      "Sensors",
      "Automation",
    ],
    github: null,
  },
];

// ==========================================
// INTERNSHIP DETAILS
// ==========================================

const experiences = [
  {
    number: "01",
    role: "MERN Stack Intern",
    organization: "ICT Academy of Kerala · Infopark, Koratty",
    description:
      "Completed an offline internship focused on MERN stack development. Gained practical exposure to full-stack web development, explored the different technologies in the stack and implemented a project during the internship.",
    technologies: [
      "MongoDB",
      "Express.js",
      "React",
      "Node.js",
    ],
  },
  {
    number: "02",
    role: "Information Security Intern",
    organization: "TechByHeart · Kochi",
    description:
      "Completed an offline internship focused on information security. Learned about security mechanisms and gained exposure to fundamental cybersecurity concepts and practices.",
    technologies: [
      "Information Security",
      "Cybersecurity",
      "Security Mechanisms",
    ],
  },
];

// ==========================================
// REUSABLE SECTION LABEL
// ==========================================

function SectionLabel({ children }) {
  return (
    <p className="projects-label">
      <span />
      {children}
      <span />
    </p>
  );
}

// ==========================================
// SCROLL REVEAL CARD
// ==========================================

function RevealCard({ children, index, className = "" }) {
  const direction = index % 2 === 0 ? -90 : 90;

  return (
    <motion.article
      initial={{
        opacity: 0,
        x: direction,
        y: 25,
        filter: "blur(8px)",
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
        filter: "blur(0px)",
      }}
      viewport={{
        once: true,
        amount: 0.15,
      }}
      transition={{
        duration: 0.8,
        delay: (index % 2) * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{
        y: -8,
        transition: { duration: 0.3 },
      }}
      className={`projects-card ${className}`}
    >
      {children}
    </motion.article>
  );
}

// ==========================================
// PROJECT CARD
// ==========================================

function ProjectCard({ project, index }) {
  return (
    <RevealCard index={index}>
      <div className="project-card-top">
        <span className="project-number">
          {project.number}
        </span>

        <span className="project-category">
          {project.category}
        </span>
      </div>

      <div className="project-icon">
        <Code2 size={25} strokeWidth={1.5} />
      </div>

      <h3>{project.title}</h3>

      <p className="project-description">
        {project.description}
      </p>

      <div className="project-tech">
        <p>TECHNOLOGIES USED</p>

        <div className="project-tech-list">
          {project.technologies.map((technology) => (
            <span key={technology}>
              {technology}
            </span>
          ))}
        </div>
      </div>

      <div className="project-card-footer">
        {project.github ? (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="project-github-link"
            aria-label={`View ${project.title} on GitHub`}
          >
            <FaGithub size={17} />
            View on GitHub
            <ArrowUpRight size={16} />
          </a>
        ) : (
          <span className="project-private-label">
            Academic Project
          </span>
        )}
      </div>
    </RevealCard>
  );
}

// ==========================================
// EXPERIENCE CARD
// ==========================================

function ExperienceCard({ experience, index }) {
  return (
    <RevealCard
      index={index}
      className="experience-card"
    >
      <div className="experience-card-top">
        <span className="project-number">
          {experience.number}
        </span>

        <BriefcaseBusiness size={24} />
      </div>

      <p className="experience-card-label">
        INTERNSHIP EXPERIENCE
      </p>

      <h3>{experience.role}</h3>

      <p className="experience-organization">
        {experience.organization}
      </p>

      <p className="project-description">
        {experience.description}
      </p>

      <div className="project-tech-list">
        {experience.technologies.map((technology) => (
          <span key={technology}>
            {technology}
          </span>
        ))}
      </div>
    </RevealCard>
  );
}

// ==========================================
// MAIN PROJECTS PAGE
// ==========================================

export default function Projects() {
  return (
    <main className="projects-page">

      {/* ==================================
          INTRODUCTION
      ================================== */}

      <section className="projects-intro">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <SectionLabel>
            MY WORK & EXPERIENCE
          </SectionLabel>

          <h1>
            Ideas turned into
            <br />
            <span>reality.</span>
          </h1>

          <p>
            Every project is an opportunity to explore something new,
            solve a problem and transform an idea into a working solution.
            Here's a glimpse of what I've been building and learning.
          </p>

          <div className="projects-intro-count">
            <span>07</span>
            <p>PROJECTS & COUNTING</p>
          </div>
        </motion.div>
      </section>

      {/* ==================================
          PROJECTS SECTION
      ================================== */}

      <section
        id="projects"
        className="projects-section"
      >
        <div className="projects-section-heading">
          <SectionLabel>
            THINGS I'VE CREATED
          </SectionLabel>

          <h2>
            My <span>Projects.</span>
          </h2>

          <p>
            From full-stack applications to AI experiments and IoT
            solutions, each project reflects a different part of my
            learning journey.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.number}
              project={project}
              index={index}
            />
          ))}
        </div>
      </section>

      {/* ==================================
          INTERNSHIP EXPERIENCE SECTION
      ================================== */}

      <section
        id="experience"
        className="experience-section"
        style={{ scrollMarginTop: "100px" }}
      >
        <div className="projects-section-heading">
          <SectionLabel>
            WHERE I'VE LEARNED
          </SectionLabel>

          <h2>
            Internship <span>Experience.</span>
          </h2>

          <p>
            Learning beyond the classroom through practical exposure,
            collaboration and real-world technologies.
          </p>
        </div>

        <div className="experience-grid">
          {experiences.map((experience, index) => (
            <ExperienceCard
              key={experience.number}
              experience={experience}
              index={index}
            />
          ))}
        </div>
      </section>

      {/* ==================================
          CLOSING SECTION
      ================================== */}

      <section className="projects-ending">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <SectionLabel>
            ALWAYS IN PROGRESS
          </SectionLabel>

          <h2>
            Still learning.
            <br />
            <span>Still creating.</span>
          </h2>

          <p>
            The best projects are often the ones yet to be built.
          </p>
        </motion.div>
      </section>

      {/* ==================================
          CONTACT SECTION
      ================================== */}

      <ContactSection />

    </main>
  );
}
