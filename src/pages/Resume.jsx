import { motion } from "motion/react";
import {
  FileText,
  Download,
  ExternalLink,
  Sparkles,
} from "lucide-react";

import ContactSection from "../components/ContactSection";
import "./Resume.css";

const resumePath = "/resume/Devika-Resume.pdf";

export default function Resume() {
  return (
    <main className="resume-page">

      {/* INTRODUCTION */}

      <section className="resume-intro">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="resume-label">
            <span />
            MY PROFESSIONAL PROFILE
            <span />
          </p>

          <h1>
            My <span>Resume.</span>
          </h1>

          <p className="resume-intro-text">
            A snapshot of my education, technical skills,
            projects and experiences. Every step reflects
            my curiosity, learning and passion for technology.
          </p>
        </motion.div>
      </section>

      {/* RESUME ACTIONS */}

      <motion.section
        className="resume-actions"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <a
          href={resumePath}
          download="Devika-Resume.pdf"
          className="resume-button primary"
        >
          <Download size={19} />
          Download Resume
        </a>

        <a
          href={resumePath}
          target="_blank"
          rel="noopener noreferrer"
          className="resume-button secondary"
        >
          <ExternalLink size={19} />
          Open in New Tab
        </a>
      </motion.section>

      {/* RESUME PREVIEW */}

      <section className="resume-preview-section">
        <motion.div
          className="resume-preview-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <FileText size={22} />

          <h2>Take a closer look</h2>

          <p>
            Here's my latest resume. Feel free to explore
            my academic background and work.
          </p>
        </motion.div>

        <motion.div
          className="resume-preview-card"
          initial={{
            opacity: 0,
            y: 45,
            scale: 0.97,
            filter: "blur(8px)",
          }}
          whileInView={{
            opacity: 1,
            y: 0,
            scale: 1,
            filter: "blur(0px)",
          }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{
            duration: 0.9,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <iframe
            src={`${resumePath}#toolbar=0&navpanes=0`}
            title="Devika Resume Preview"
            className="resume-pdf"
          />

          <div className="resume-preview-footer">
            <Sparkles size={17} />
            <span>Designed to reflect my journey so far.</span>
          </div>
        </motion.div>
      </section>

      {/* CLOSING */}

      <section className="resume-ending">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="resume-label">
            <span />
            LET'S CREATE SOMETHING MEANINGFUL
            <span />
          </p>

          <h2>
            Every opportunity
            <br />
            <span>begins with a connection.</span>
          </h2>

          <p>
            Interested in working together or learning
            more about my journey? Let's connect!
          </p>
        </motion.div>
      </section>

      <ContactSection />

    </main>
  );
}