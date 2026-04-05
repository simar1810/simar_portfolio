"use client";
import { motion } from "framer-motion";

export default function ProjectsSection() {
  const projects = [
    { title: "WellnessZ SaaS Platform", category: "Full-Stack SaaS", desc: "A robust scalable platform designed for wellness coaching and management with real-time analytics and user onboarding flows." },
    { title: "HealthTech Community App", category: "Mobile First", desc: "Community application facilitating fitness events, marathons, and healthy lifestyle adoptions for hundreds of active students." },
    { title: "Corporate Wellness Dashboard", category: "Enterprise Solution", desc: "Premium B2B dashboard integrated with wearable tech APIs for tracking employee fitness metrics seamlessly." }
  ];

  return (
    <section id="projects" style={{ padding: "20px 5vw 100px", minHeight: "100vh" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", marginBottom: "60px", fontFamily: "var(--font-outfit)" }}
        >
          Featured <span style={{ color: "var(--accent)" }}>Projects</span>
        </motion.h2>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "40px" }}>
          {projects.map((project, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2, duration: 0.6 }}
              whileHover={{ y: -10 }}
              style={{
                background: "var(--card-bg)",
                border: "1px solid var(--card-border)",
                borderRadius: "20px",
                padding: "40px",
                position: "relative",
                overflow: "hidden",
                cursor: "none"
              }}
              data-cursorable="true"
            >
              <div style={{ color: "var(--accent)", fontSize: "0.9rem", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "15px" }}>
                {project.category}
              </div>
              <h3 style={{ fontSize: "1.8rem", marginBottom: "20px", color: "var(--foreground)" }}>{project.title}</h3>
              <p style={{ color: "rgba(255,255,255,0.7)", lineHeight: "1.6", fontSize: "1.1rem" }}>
                {project.desc}
              </p>
              
              <div style={{ position: "absolute", bottom: "-30px", right: "-30px", width: "150px", height: "150px", background: "rgba(17,255,153,0.05)", borderRadius: "50%", filter: "blur(30px)", pointerEvents: "none" }} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
