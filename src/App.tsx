import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { useEffect } from "react";

import Home from "./pages/Home";
import About from "./pages/About";
import Education from "./pages/Education";
import Experience from "./pages/Experience";
import Contact from "./pages/Contact";

import "./App.css";

function App() {
 
  useEffect(() => {
    const throttle = (fn: Function, wait = 16) => {
      let last = 0;
      return (...args: any[]) => {
        const now = Date.now();
        if (now - last >= wait) {
          last = now;
          fn(...args);
        }
      };
    };

    const hero = document.querySelector(".hero") as HTMLElement | null;

    // --- parallax hero movement ---
    const onScrollParallax = () => {
      if (!hero) return;
      const rect = hero.getBoundingClientRect();
      const winH = window.innerHeight;

      const progress = Math.max(
        -1,
        Math.min(
          1,
          (rect.top + rect.height / 2 - winH / 2) / (winH / 2)
        )
      );

      const x = 50 + progress * 7; // gentle horizontal movement
      hero.style.backgroundPosition = `${x}% 50%`;
    };

    window.addEventListener("scroll", throttle(onScrollParallax, 12));
    window.addEventListener("resize", throttle(onScrollParallax, 100));
    onScrollParallax();

    // --- header blur/shrink on scroll ---
    const header = document.querySelector(".site-header") as HTMLElement | null;
    const heroHeight = hero?.offsetHeight || 420;

    const onScrollHeader = () => {
      if (!header) return;
      const y = window.scrollY;

      if (y > Math.max(80, heroHeight * 0.35)) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    };

    window.addEventListener("scroll", throttle(onScrollHeader, 50));
    onScrollHeader();

    // --- fade-up scroll reveal ---
    const revealEls = document.querySelectorAll(".fade-up");

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const el = entry.target as HTMLElement;
              const delay = parseInt(el.dataset.delay || "0");
              setTimeout(() => el.classList.add("is-visible"), delay);
              observer.unobserve(el);
            }
          });
        },
        { threshold: 0.15 }
      );

      revealEls.forEach((el) => observer.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    }

    // cleanup listeners
    return () => {
      window.removeEventListener("scroll", throttle(onScrollParallax, 12));
      window.removeEventListener("resize", throttle(onScrollParallax, 100));
      window.removeEventListener("scroll", throttle(onScrollHeader, 50));
    };
  }, []);

  /* ========================================================== */

  return (
    <Router>
      <div className="site-root">
        <header className="site-header">
          <div className="brand">Hritvi</div>

          <nav className="main-nav">
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/education">Education</Link>
            <Link to="/experience">Experience</Link>
            <Link to="/contact">Contact</Link>
          </nav>
        </header>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/education" element={<Education />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
