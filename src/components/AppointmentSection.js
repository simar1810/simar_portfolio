"use client";
import { motion } from "framer-motion";

export default function AppointmentSection() {
  return (
    <section id="appointment" style={{ padding: "100px 5vw", position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        style={{ 
          maxWidth: "900px", 
          width: "100%", 
          background: "var(--card-bg)", 
          border: "1px solid var(--accent)", 
          borderRadius: "30px", 
          padding: "80px 40px", 
          textAlign: "center", 
          position: "relative", 
          overflow: "hidden",
          backdropFilter: "blur(10px)"
        }}
      >
        <h2 style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", marginBottom: "20px", fontFamily: "var(--font-outfit)", color: "var(--foreground)" }}>
          Let’s Build the Future of <span style={{ color: "var(--accent)" }}>Preventive Health</span>
        </h2>
        <p style={{ fontSize: "1.2rem", color: "rgba(255,255,255,0.7)", marginBottom: "50px", lineHeight: "1.6", maxWidth: "650px", margin: "0 auto 50px auto" }}>
          Whether you want to discuss WellnessZ, preventive health innovation, partnerships, health-tech systems, or founder-to-founder ideas, let’s connect and explore what we can build together.
        </p>
        
        <a 
          href="https://calendar.app.google/G77K38rFjBJqEEBH8" 
          target="_blank" 
          rel="noopener noreferrer" 
          style={{ 
            display: "inline-block", 
            padding: "18px 50px", 
            background: "var(--accent)", 
            color: "#000", 
            fontSize: "1.3rem", 
            fontWeight: "bold", 
            borderRadius: "40px", 
            textDecoration: "none", 
            transition: "transform 0.3s ease",
            boxShadow: "0 10px 30px rgba(163, 230, 53, 0.2)"
          }}
          onMouseOver={(e) => { e.currentTarget.style.transform = "scale(1.05)"; }}
          onMouseOut={(e) => { e.currentTarget.style.transform = "scale(1)"; }}
        >
          Let’s Connect
        </a>

        {/* Glow effect */}
        <div style={{ position: "absolute", top: "0", left: "50%", transform: "translateX(-50%)", width: "100%", height: "100%", background: "radial-gradient(ellipse at top, rgba(163, 230, 53, 0.15) 0%, transparent 70%)", zIndex: -1, pointerEvents: "none" }} />
      </motion.div>
    </section>
  );
}
