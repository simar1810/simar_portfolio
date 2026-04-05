"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const TextReveal = ({ children }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 20%"]
  });
  
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.1, 1, 1, 0.1]);
  const y = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [30, 0, 0, -30]);

  return (
    <motion.div ref={ref} style={{ opacity, y }}>
      {children}
    </motion.div>
  );
};

export default function FoundersStory() {
  return (
    <section id="founders-story" style={{ padding: "100px 5vw", position: "relative", background: "transparent" }}>
      <div style={{ maxWidth: "900px", margin: "0 auto", textAlign: "center", paddingTop: "5vh" }}>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ color: "var(--accent)", fontSize: "1.2rem", letterSpacing: "3px", textTransform: "uppercase", marginBottom: "50px", fontWeight: "700" }}
        >
          The Founder’s Story
        </motion.div>

        <div style={{ display: "flex", flexDirection: "column", gap: "30vh", paddingBottom: "10vh" }}>
          
          <TextReveal>
            <h2 style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", lineHeight: 1.3, fontFamily: "var(--font-outfit)" }}>
              I did not start with a company. <br />
              I started with a <span style={{ color: "var(--accent)" }}>problem I lived through.</span>
            </h2>
          </TextReveal>

          <TextReveal>
            <h2 style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", lineHeight: 1.3, fontFamily: "var(--font-outfit)", color: "rgba(255,255,255,0.9)" }}>
              I saw talented wellness coaches changing lives, yet most of them were still managing clients on WhatsApp, spreadsheets, and scattered tools.
            </h2>
          </TextReveal>

          <TextReveal>
            <h2 style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", lineHeight: 1.3, fontFamily: "var(--font-outfit)" }}>
              That gap stayed in my mind. <br />
              <span style={{ color: "var(--accent)" }}>Great coaches had knowledge.</span><br />
              But they did not always have the systems to scale their impact.
            </h2>
          </TextReveal>

          <TextReveal>
            <h2 style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", lineHeight: 1.3, fontFamily: "var(--font-outfit)", color: "rgba(255,255,255,0.9)" }}>
              So I built WellnessZ — a coach-first growth platform designed to help wellness professionals manage clients better, automate their work, and grow from 1:1 coaching to serving 100+ clients with structure.
            </h2>
          </TextReveal>

          <TextReveal>
            <h2 style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", lineHeight: 1.3, fontFamily: "var(--font-outfit)" }}>
              This journey was never just about software. <br />
              It was about giving preventive health the <span style={{ color: "var(--accent)" }}>technology, visibility, and scale</span> it truly deserves.
            </h2>
          </TextReveal>

          <TextReveal>
            <h2 style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", lineHeight: 1.3, fontFamily: "var(--font-outfit)", color: "rgba(255,255,255,0.9)" }}>
              Today, that vision is helping thousands of coaches and users move toward a more structured, scalable, and preventive future in health.
            </h2>
          </TextReveal>

          <motion.div 
             initial={{ opacity: 0, scale: 0.9 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true, margin: "-100px" }}
             style={{ padding: "60px 40px", background: "var(--card-bg)", borderRadius: "30px", border: "1px solid var(--accent)", position: "relative", overflow: "hidden", marginTop: "10vh" }}
          >
             <h3 style={{ fontSize: "2rem", marginBottom: "10px", fontFamily: "var(--font-outfit)" }}>Building the future of preventive health</h3>
             <p style={{ fontSize: "1.1rem", color: "rgba(255,255,255,0.7)", marginBottom: "30px" }}>If you believe coaches deserve better systems and preventive health deserves more scale, let’s connect.</p>
             <a href="https://www.instagram.com/p/DUiB8BJD5Nw/" target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", padding: "15px 40px", background: "var(--accent)", color: "#000", fontWeight: "bold", fontSize: "1.2rem", borderRadius: "30px", textDecoration: "none", transition: "transform 0.3s ease" }}
                onMouseOver={(e) => { e.currentTarget.style.transform = "scale(1.05)"; }}
                onMouseOut={(e) => { e.currentTarget.style.transform = "scale(1)"; }}
             >
                LET’S BUILD TOGETHER
             </a>
             <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at center, rgba(163, 230, 53, 0.1) 0%, transparent 70%)", zIndex: -1, pointerEvents: "none" }}></div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
