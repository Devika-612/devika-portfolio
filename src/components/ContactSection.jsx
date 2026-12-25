import { motion } from "motion/react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { ArrowUpRight, Mail } from "lucide-react";
import "./ContactSection.css";

export default function ContactSection() {
  return (
    <section id="contact" className="contact-section">

      <div className="contact-glow" />

      <div className="contact-container">

        {/* 01. Introduction */}

        <motion.div
          className="contact-intro"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="contact-eyebrow">
            <span />
            A NEW CONNECTION BEGINS HERE
            <span />
          </p>

          <h2>
            Have an idea?
            <br />
            <span>Let's make it happen.</span>
          </h2>

          <p className="contact-description">
            I'm always open to meaningful conversations, creative
            collaborations and opportunities to learn, build and grow.
            Feel free to reach out through email.
          </p>
        </motion.div>

        {/* 02. Email contact */}

        <motion.div
          className="email-contact"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="email-icon">
            <Mail size={30} strokeWidth={1.5} />
          </div>

          <p className="contact-card-label">
            LET'S CONNECT THROUGH EMAIL
          </p>

          <h3>
            Drop me a <span>message.</span>
          </h3>

          <p className="email-description">
            Have an opportunity, project idea or simply
            want to say hello? My inbox is always open.
          </p>

          <p className="email-address">
            devups2005@gmail.com
          </p>

          <motion.a
  href="https://mail.google.com/mail/?view=cm&fs=1&to=devups2005@gmail.com"
  target="_blank"
  rel="noopener noreferrer"
  whileHover={{
    scale: 1.05,
    y: -4,
  }}
  whileTap={{ scale: 0.96 }}
  className="email-button"
>
  <Mail size={19} />
  Send Me an Email
  <ArrowUpRight size={18} />
</motion.a>
        </motion.div>

        {/* 03. Personal information */}

        <div className="contact-profile">

          <h3>
            Devika P S<span>.</span>
          </h3>

          <p className="contact-role">
            DATA ANALYST <span>·</span> FULL-STACK DEVELOPER
          </p>

          <p className="contact-tagline">
            Curious mind. Creative spirit. Always learning.
          </p>

        </div>

        {/* 04. Social links */}

        <div className="contact-social">

          <p className="contact-social-heading">
            FIND ME AROUND THE INTERNET
          </p>

          <div className="contact-social-links">

            <a
              href="https://github.com/Devika-612"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
            >
              <FaGithub size={21} />
              <span>GitHub</span>
              <ArrowUpRight size={15} />
            </a>

            <a
              href="https://www.linkedin.com/in/devika-p-s-975020291/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
            >
              <FaLinkedinIn size={21} />
              <span>LinkedIn</span>
              <ArrowUpRight size={15} />
            </a>

          </div>
        </div>

        {/* 05. Copyright */}

        <div className="contact-bottom">

          <p>
            © {new Date().getFullYear()} Devika P S. All rights reserved.
          </p>

          <p>
            Made with <span>♥</span> and a little creativity.
          </p>

        </div>

      </div>
    </section>
  );
}
