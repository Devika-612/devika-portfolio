import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  useNavigate,
  Navigate,
} from "react-router-dom";

import { useLayoutEffect, useRef } from "react";

import Navbar from "./components/Navbar";
import GlobalAtmosphere from "./components/GlobalAtmosphere";
import ContactSection from "./components/ContactSection";

import Home from "./pages/Home";
import About from "./pages/About";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import Leadership from "./pages/Leadership";
import Resume from "./pages/Resume";

// ==========================================
// INSTANT PAGE SCROLL MANAGEMENT
// ==========================================

function ScrollToTop() {
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();

  const firstLoad = useRef(true);

  useLayoutEffect(() => {
    window.history.scrollRestoration = "manual";

    // Return to Home when the entire website is refreshed
    if (firstLoad.current) {
      firstLoad.current = false;

      const navigationEntry =
        performance.getEntriesByType("navigation")[0];

      if (
        navigationEntry?.type === "reload" &&
        pathname !== "/"
      ) {
        navigate("/", { replace: true });
        return;
      }
    }

    // Handle hash navigation
    if (hash) {
      requestAnimationFrame(() => {
        const target = document.getElementById(
          decodeURIComponent(hash.slice(1))
        );

        target?.scrollIntoView({
          behavior: "instant",
          block: "start",
        });
      });
    } else {
      // Scroll to the top during normal page navigation
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "instant",
      });
    }
  }, [pathname, search, hash, navigate]);

  return null;
}

// ==========================================
// PLACEHOLDER PAGES
// ==========================================

function Placeholder({ title }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-transparent">
      <h1 className="text-4xl text-[#B9A0F5]">
        {title}
      </h1>
    </main>
  );
}

// ==========================================
// MAIN APP
// ==========================================

function App() {
  return (
    <BrowserRouter>

      {/* Global constellation background */}
      <GlobalAtmosphere />

      {/* Instant scroll management */}
      <ScrollToTop />

      <div className="app-shell">

        <Navbar />

        <Routes>

          {/* Home */}
          <Route path="/" element={<Home />} />

          {/* About */}
          <Route path="/about" element={<About />} />

          {/* Skills */}
          <Route path="/skills" element={<Skills />} />

          {/* Projects & Experience */}
          <Route path="/projects" element={<Projects />} />

          {/* Leadership & Achievements */}
          <Route path="/leadership" element={<Leadership />} />

          {/* Resume */}
          <Route path="/resume" element={<Resume />} />

          {/* Contact */}
          <Route path="/contact" element={<ContactSection />} />

          {/* Old route redirects */}

          <Route
            path="/gallery"
            element={<Navigate to="/" replace />}
          />

          <Route
            path="/experience"
            element={
              <Navigate to="/projects#experience" replace />
            }
          />

          <Route
            path="/certifications"
            element={<Navigate to="/leadership" replace />}
          />

          <Route
            path="/achievements"
            element={<Navigate to="/leadership" replace />}
          />

        </Routes>

      </div>

    </BrowserRouter>
  );
}

export default App;