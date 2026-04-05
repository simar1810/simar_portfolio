"use client";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer id="contact" style={{ padding: "80px 5vw 40px", background: "rgba(0,0,0,0.5)", borderTop: "1px solid var(--card-border)", position: "relative", overflow: "hidden",
        backdropFilter: "blur(10px)" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", textAlign: "center", position: "relative", zIndex: 10 }}>
        
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontFamily: "var(--font-outfit)", marginBottom: "30px" }}
        >
          Let’s build the future of <span style={{ color: "var(--accent)" }}>preventive health.</span>
        </motion.h2>

        <motion.a 
          href="mailto:simarpreet@wellnessz.in"
          data-cursorable="true"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          style={{ display: "inline-block", fontSize: "1.5rem", color: "var(--foreground)", borderBottom: "2px solid var(--accent)", paddingBottom: "5px", marginBottom: "80px", transition: "color 0.3s ease" }}
          onMouseOver={(e) => e.target.style.color = "var(--accent)"}
          onMouseOut={(e) => e.target.style.color = "var(--foreground)"}
        >
          simarpreet@wellnessz.in
        </motion.a>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "20px", color: "rgba(255,255,255,0.5)", fontSize: "0.9rem" }}>
          <div>© {new Date().getFullYear()} Simarpreet Singh. All rights reserved.</div>
          <div style={{ display: "flex", gap: "20px", flexWrap: "wrap", justifyContent: "center" }}>
            <a data-cursorable="true" href="https://www.linkedin.com/in/simarpreet-singh-wellnessz/" target="_blank" rel="noopener noreferrer" style={{ color: "inherit", transition: "all 0.3s ease" }} onMouseOver={(e) => e.target.style.color = "var(--accent)"} onMouseOut={(e) => e.target.style.color = "inherit"}>LinkedIn</a>
            <a data-cursorable="true" href="https://www.instagram.com/simar_x_preet/" target="_blank" rel="noopener noreferrer" style={{ color: "inherit", transition: "all 0.3s ease" }} onMouseOver={(e) => e.target.style.color = "var(--accent)"} onMouseOut={(e) => e.target.style.color = "inherit"}>Instagram</a>
            <a data-cursorable="true" href="https://www.wellnessz.in/" target="_blank" rel="noopener noreferrer" style={{ color: "inherit", transition: "all 0.3s ease" }} onMouseOver={(e) => e.target.style.color = "var(--accent)"} onMouseOut={(e) => e.target.style.color = "inherit"}>Website</a>
            <a data-cursorable="true" href="mailto:simarpreet@wellnessz.in" style={{ color: "inherit", transition: "all 0.3s ease" }} onMouseOver={(e) => e.target.style.color = "var(--accent)"} onMouseOut={(e) => e.target.style.color = "inherit"}>Email</a>
          </div>
        </div>
      </div>
      
      {/* Background glowing effect */}
      <div style={{ position: "absolute", bottom: "-200px", left: "50%", transform: "translateX(-50%)", width: "800px", height: "400px", background: "radial-gradient(ellipse at center, rgba(17,255,153,0.08) 0%, rgba(3,3,3,0) 70%)", filter: "blur(60px)", zIndex: 1, pointerEvents: "none" }} />
    </footer>
  );
}
