import { motion } from "motion/react";
import {
  Users,
  Award,
  GraduationCap,
  Sparkles,
  Medal,
} from "lucide-react";

import ContactSection from "../components/ContactSection";
import "./Leadership.css";

// ==========================================
// LEADERSHIP & RESPONSIBILITIES
// ==========================================

const leadership = [
  {
    number: "01",
    title: "Content Lead",
    organization: "Google Developer Groups on Campus · ASIET",
    period: "2025 – 2026",
    description:
      "Contributed to the campus developer community through content-related activities, communication and initiatives connecting students with technology and industry.",
    icon: Users,
  },
  {
    number: "02",
    title: "Event Coordinator",
    organization: "Brahma'26",
    period: "",
    description:
      "Contributed to event coordination and supported the event activities.",
    icon: Award,
  },
  {
    number: "03",
    title: "Discipline Volunteer",
    organization: "Dextra Department",
    period: "",
    description:
      "Served as a discipline volunteer and supported department activities.",
    icon: Users,
  },
];

// ==========================================
// COMMUNITY & VOLUNTEERING
// ==========================================

const activities = [
  {
    number: "01",
    title: "Build with AI Overnight Hackathon",
    description:
      "Volunteered during the hackathon and supported the event activities.",
    icon: Sparkles,
  },
  {
    number: "02",
    title: "Brahma'25",
    description:
      "Volunteered and contributed to the event activities.",
    icon: Users,
  },
  {
    number: "03",
    title: "HSG Member",
    description:
      "Member of HSG who successfully cleared the NIPUN assessment.",
    icon: Medal,
  },
];

// ==========================================
// CERTIFICATIONS
// ==========================================

const certifications = [
  {
    number: "01",
    title: "Data Analytics Foundation: Turn Data into Insights",
    provider: "IBM · Coursera",
    category: "DATA ANALYTICS",
  },
  {
    number: "02",
    title: "Cyber First Responder",
    provider: "Cybersecurity Certification",
    category: "CYBERSECURITY",
  },
  {
    number: "03",
    title: "Cloud Computing",
    provider: "NPTEL",
    category: "CLOUD COMPUTING",
  },
  {
    number: "04",
    title: "Automation in Production Systems and Management",
    provider: "NPTEL",
    category: "AUTOMATION",
  },
  {
    number: "05",
    title: "Introduction to Data Science",
    provider: "LinkedIn Learning",
    category: "DATA SCIENCE",
  },
  {
    number: "06",
    title: "Prompt Engineering for ChatGPT",
    provider: "Great Learning",
    category: "ARTIFICIAL INTELLIGENCE",
  },
  {
    number: "07",
    title: "Introduction to DevOps",
    provider: "Great Learning",
    category: "SOFTWARE DEVELOPMENT",
  },
  {
    number: "08",
    title: "Java",
    provider: "NPTEL",
    category: "PROGRAMMING",
  },
  {
    number: "09",
    title: "AI Fundamentals",
    provider: "NPTEL",
    category: "ARTIFICIAL INTELLIGENCE",
  },
];

// ==========================================
// ACHIEVEMENTS
// ==========================================

const achievements = [
  {
    number: "01",
    title: "Google Cloud Study Jams 2025",
    description:
      "Successfully completed 20 Google Cloud learning labs and earned skill badges through hands-on cloud learning activities.",
    highlight: "20 Skill Badges",
    icon: Award,
  },
  {
    number: "02",
    title: "Best Cadet Recognition",
    description:
      "Received Best Cadet recognition for participation and contributions in HSG.",
    highlight: "Best Cadet",
    icon: Medal,
  },
];

// ==========================================
// ANIMATION SETTINGS
// ==========================================

const cardVariants = {
  hidden: (direction) => ({
    opacity: 0,
    x: direction,
    y: 35,
    scale: 0.94,
    filter: "blur(12px)",
  }),

  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
  },
};

// ==========================================
// SECTION LABEL
// ==========================================

function SectionLabel({ children }) {
  return (
    <p className="leadership-label">
      <span />
      {children}
      <span />
    </p>
  );
}

// ==========================================
// ANIMATED CARD
// ==========================================

function RevealCard({ children, index, className = "" }) {
  const direction = index % 2 === 0 ? -100 : 100;

  return (
    <motion.article
      custom={direction}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{
        once: true,
        amount: 0.2,
      }}
      transition={{
        duration: 0.9,
        delay: (index % 3) * 0.13,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{
        y: -10,
        scale: 1.025,
        borderColor: "rgba(185, 160, 245, 0.65)",
        boxShadow:
          "0 15px 40px rgba(139, 110, 213, 0.22), 0 0 22px rgba(185, 160, 245, 0.12)",
        transition: {
          duration: 0.3,
          ease: "easeOut",
        },
      }}
      className={`leadership-card ${className}`}
    >
      {children}
    </motion.article>
  );
}

// ==========================================
// LEADERSHIP CARD
// ==========================================

function LeadershipCard({ item, index }) {
  const Icon = item.icon;

  return (
    <RevealCard index={index}>
      <div className="leadership-card-top">
        <span className="leadership-number">
          {item.number}
        </span>

        <motion.div
          whileHover={{
            rotate: -12,
            scale: 1.2,
          }}
          transition={{ duration: 0.3 }}
        >
          <Icon size={25} strokeWidth={1.5} />
        </motion.div>
      </div>

      <p className="leadership-card-category">
        LEADERSHIP
      </p>

      <h3>{item.title}</h3>

      <p className="leadership-organization">
        {item.organization}
      </p>

      {item.period && (
        <p className="leadership-period">
          {item.period}
        </p>
      )}

      <p className="leadership-description">
        {item.description}
      </p>
    </RevealCard>
  );
}

// ==========================================
// CERTIFICATION CARD
// ==========================================

function CertificationCard({ item, index }) {
  return (
    <RevealCard
      index={index}
      className="certification-card"
    >
      <div className="leadership-card-top">
        <span className="leadership-number">
          {item.number}
        </span>

        <motion.div
          whileHover={{
            rotate: 10,
            scale: 1.2,
          }}
          transition={{ duration: 0.3 }}
        >
          <GraduationCap
            size={24}
            strokeWidth={1.5}
          />
        </motion.div>
      </div>

      <p className="leadership-card-category">
        {item.category}
      </p>

      <h3>{item.title}</h3>

      <p className="certification-provider">
        {item.provider}
      </p>
    </RevealCard>
  );
}

// ==========================================
// ACHIEVEMENT CARD
// ==========================================

function AchievementCard({ item, index }) {
  const Icon = item.icon;

  return (
    <RevealCard
      index={index}
      className="achievement-card"
    >
      <div className="leadership-card-top">
        <span className="leadership-number">
          {item.number}
        </span>

        <motion.div
          whileHover={{
            rotate: -12,
            scale: 1.2,
          }}
          transition={{ duration: 0.3 }}
        >
          <Icon size={25} strokeWidth={1.5} />
        </motion.div>
      </div>

      <h3>{item.title}</h3>

      <p className="leadership-description">
        {item.description}
      </p>

      <div className="achievement-highlight">
        <Sparkles size={17} />
        {item.highlight}
      </div>
    </RevealCard>
  );
}

// ==========================================
// MAIN PAGE
// ==========================================

export default function Leadership() {
  return (
    <main className="leadership-page">

      {/* INTRODUCTION */}

      <section className="leadership-intro">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <SectionLabel>
            BEYOND THE CLASSROOM
          </SectionLabel>

          <h1>
            Growing through
            <br />
            <span>every experience.</span>
          </h1>

          <p>
            Leadership, learning and meaningful experiences
            have shaped my journey beyond academics.
            Here's a collection of the communities I've been
            part of, certifications I've earned and milestones
            I've achieved.
          </p>
        </motion.div>
      </section>

      {/* LEADERSHIP */}

      <section className="leadership-section">
        <div className="leadership-section-heading">
          <SectionLabel>
            TAKING INITIATIVE
          </SectionLabel>

          <h2>
            Leadership <span>& Responsibilities.</span>
          </h2>

          <p>
            Experiences that helped me develop communication,
            collaboration and leadership skills.
          </p>
        </div>

        <div className="leadership-grid">
          {leadership.map((item, index) => (
            <LeadershipCard
              key={item.number}
              item={item}
              index={index}
            />
          ))}
        </div>
      </section>

      {/* COMMUNITY */}

      <section className="activities-section">
        <div className="leadership-section-heading">
          <SectionLabel>
            BEING PART OF SOMETHING BIGGER
          </SectionLabel>

          <h2>
            Community <span>& Activities.</span>
          </h2>

          <p>
            Learning, participating and growing through
            community involvement.
          </p>
        </div>

        <div className="activities-grid">
          {activities.map((item, index) => {
            const Icon = item.icon;

            return (
              <RevealCard
                key={item.number}
                index={index}
              >
                <div className="leadership-card-top">
                  <span className="leadership-number">
                    {item.number}
                  </span>

                  <motion.div
                    whileHover={{
                      rotate: -12,
                      scale: 1.2,
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <Icon size={25} />
                  </motion.div>
                </div>

                <h3>{item.title}</h3>

                <p className="leadership-description">
                  {item.description}
                </p>
              </RevealCard>
            );
          })}
        </div>
      </section>

      {/* CERTIFICATIONS */}

      <section className="certifications-section">
        <div className="leadership-section-heading">
          <SectionLabel>
            ALWAYS LEARNING
          </SectionLabel>

          <h2>
            Certifications <span>& Learning.</span>
          </h2>

          <p>
            Every certification represents another step
            towards expanding my technical knowledge
            and exploring new areas.
          </p>
        </div>

        <div className="certifications-grid">
          {certifications.map((item, index) => (
            <CertificationCard
              key={item.number}
              item={item}
              index={index}
            />
          ))}
        </div>
      </section>

      {/* ACHIEVEMENTS */}

      <section className="achievements-section">
        <div className="leadership-section-heading">
          <SectionLabel>
            MILESTONES ALONG THE WAY
          </SectionLabel>

          <h2>
            Achievements <span>& Highlights.</span>
          </h2>

          <p>
            Small milestones that reflect consistency,
            curiosity and the willingness to keep learning.
          </p>
        </div>

        <div className="achievements-grid">
          {achievements.map((item, index) => (
            <AchievementCard
              key={item.number}
              item={item}
              index={index}
            />
          ))}
        </div>
      </section>

      {/* CLOSING */}

      <section className="leadership-ending">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <SectionLabel>
            THE JOURNEY CONTINUES
          </SectionLabel>

          <h2>
            Learning never stops.
            <br />
            <span>Neither does growing.</span>
          </h2>

          <p>
            Every opportunity, challenge and experience
            is another chance to become better.
          </p>
        </motion.div>
      </section>

      {/* CONTACT */}

      <ContactSection />

    </main>
  );
}
