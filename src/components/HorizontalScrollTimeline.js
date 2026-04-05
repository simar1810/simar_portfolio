"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function HorizontalScrollTimeline() {
  const targetRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start center", "end end"]
  });

  // Dynamically translate exactly the difference between the full content width and the viewport
  // This guarantees the last card perfectly aligns to the right edge no matter the screen size or maxWidth clamps.
  const x = useTransform(scrollYProgress, (p) => `calc((100vw - 100%) * ${p})`);

  return (
    <section ref={targetRef} style={{ position: "relative", height: "120vh", background: "transparent" }}>
      <div style={{ position: "sticky", top: 0, height: "100vh", display: "flex", alignItems: "center", overflow: "hidden" }}>

        <motion.div style={{ x, display: "flex", gap: "4vw", padding: "0 5vw", width: "max-content", height: "100%" }}>

          <div style={{ width: "80vw", maxWidth: "800px", height: "60vh", background: "var(--card-bg)", border: "1px solid var(--card-border)", borderRadius: "30px", display: "flex", flexDirection: "column", justifyContent: "center", padding: "50px", flexShrink: 0, position: "relative", overflow: "hidden", backdropFilter: "blur(10px)" }}>
            <h3 style={{ fontSize: "2rem", color: "var(--accent)", marginBottom: "10px" }}>01. The Beginning</h3>
            <h2 style={{ fontSize: "4rem", fontFamily: "var(--font-outfit)", marginBottom: "20px" }}>WellnessZ</h2>
            <p style={{ fontSize: "1.5rem", color: "rgba(255,255,255,0.7)", maxWidth: "500px", lineHeight: "1.6" }}>
              Founded in 2023 in Amritsar with a vision to build a centralized hub for wellness coaching and holistic health transformation.
            </p>
            <div style={{ position: "absolute", top: "-50px", right: "-50px", width: "400px", height: "400px", background: "rgba(17,255,153,0.06)", borderRadius: "50%", filter: "blur(60px)", zIndex: -1 }} />
          </div>

          <div style={{ width: "80vw", maxWidth: "800px", height: "60vh", background: "var(--card-bg)", border: "1px solid var(--card-border)", borderRadius: "30px", display: "flex", flexDirection: "column", justifyContent: "center", padding: "50px", flexShrink: 0, position: "relative", overflow: "hidden", backdropFilter: "blur(10px)" }}>
            <h3 style={{ fontSize: "2rem", color: "var(--accent)", marginBottom: "10px" }}>02. Growth</h3>
            <h2 style={{ fontSize: "4rem", fontFamily: "var(--font-outfit)", marginBottom: "20px" }}>Impact & SaaS</h2>
            <p style={{ fontSize: "1.5rem", color: "rgba(255,255,255,0.7)", maxWidth: "500px", lineHeight: "1.6" }}>
              Scaled to a comprehensive SaaS platform organizing community-focused health events and empowering health professionals.
            </p>
            <div style={{ position: "absolute", top: "-50px", right: "-50px", width: "400px", height: "400px", background: "rgba(0,102,255,0.06)", borderRadius: "50%", filter: "blur(60px)", zIndex: -1 }} />
          </div>

          <div style={{ width: "80vw", maxWidth: "800px", height: "60vh", background: "var(--card-bg)", border: "1px solid var(--card-border)", borderRadius: "30px", display: "flex", flexDirection: "column", justifyContent: "center", padding: "50px", flexShrink: 0, position: "relative", overflow: "hidden", alignItems: "center", textAlign: "center", backdropFilter: "blur(10px)" }}>
            <h2 style={{ fontSize: "4rem", fontFamily: "var(--font-outfit)", marginBottom: "30px" }}>Connect with Me</h2>
            <a data-cursorable="true" href="https://www.linkedin.com/in/simarpreet-singh-wellnessz/" target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", padding: "20px 40px", background: "var(--accent)", color: "#000", borderRadius: "40px", fontSize: "1.2rem", fontWeight: "700", transition: "all 0.3s ease", letterSpacing: "1px" }}
              onMouseOver={(e) => { e.currentTarget.style.transform = "scale(1.05)"; }}
              onMouseOut={(e) => { e.currentTarget.style.transform = "scale(1)"; }}
            >
              Let's Talk Business
            </a>
            <div style={{ position: "absolute", bottom: "-100px", left: "50%", transform: "translateX(-50%)", width: "500px", height: "300px", background: "radial-gradient(ellipse at center, rgba(17,255,153,0.1) 0%, rgba(3,3,3,0) 70%)", zIndex: -1 }} />
          </div>

        </motion.div>
      </div>
    </section>
  );
}
