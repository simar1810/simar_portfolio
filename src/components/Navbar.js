"use client";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8 }}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        padding: "20px 5vw",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        zIndex: 100,
        background: scrolled ? "rgba(3,3,3,0.8)" : "transparent",
        backdropFilter: scrolled ? "blur(10px)" : "none",
        borderBottom: scrolled ? "1px solid var(--card-border)" : "1px solid transparent",
        transition: "all 0.3s ease"
      }}
    >
      <div style={{ fontSize: "1.5rem", fontWeight: "800", fontFamily: "var(--font-outfit)", color: "var(--foreground)" }}>
        Wellness<span style={{ color: "var(--accent)" }}>Z</span>.
      </div>
      
      <div style={{ display: "flex", gap: "30px", alignItems: "center" }}>
        {["Home", "About", "Experience", "Projects"].map((item) => (
          <a 
            key={item} 
            href={`#${item.toLowerCase()}`}
            data-cursorable="true"
            style={{ fontSize: "1rem", color: "rgba(255,255,255,0.7)", transition: "color 0.3s ease" }}
            onMouseOver={(e) => e.target.style.color = "var(--accent)"}
            onMouseOut={(e) => e.target.style.color = "rgba(255,255,255,0.7)"}
          >
            {item}
          </a>
        ))}
        <a 
          href="#contact"
          data-cursorable="true"
          style={{ padding: "10px 20px", border: "1px solid var(--accent)", borderRadius: "20px", color: "var(--accent)", transition: "all 0.3s ease" }}
          onMouseOver={(e) => { e.target.style.background = "var(--accent)"; e.target.style.color = "#000"; }}
          onMouseOut={(e) => { e.target.style.background = "transparent"; e.target.style.color = "var(--accent)"; }}
        >
          Contact Me
        </a>
      </div>
    </motion.nav>
  );
}
