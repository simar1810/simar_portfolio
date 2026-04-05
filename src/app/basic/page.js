"use client";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import CustomCursor from "@/components/CustomCursor";
import Image from "next/image";

export default function BasicPage() {
  const highlights = [
    { title: "WellnessZ Platform", desc: "Revolutionary platform designed for holistic wellness coaching and transformation." },
    { title: "Decode Diabetes Reversal", desc: "Science-backed metabolic protocols to stabilize blood sugar and optimize habits." },
    { title: "Growth & Strategy", desc: "Scaling digital health-tech startups from the ground up." }
  ];

  return (
    <main style={{ minHeight: "100vh", background: "var(--background)", color: "var(--foreground)", position: "relative" }}>
      <CustomCursor />
      <Navbar />
      
      {/* Hero Section with Photo */}
      <section style={{ padding: "150px 5vw 100px", minHeight: "80vh", display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", width: "100%", display: "flex", gap: "60px", alignItems: "center", flexWrap: "wrap" }}>
          
          {/* Photo Column */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            style={{ flex: "1 1 350px", position: "relative" }}
          >
            <div style={{ 
              position: "relative",
              width: "100%", 
              aspectRatio: "3/4", 
              borderRadius: "20px", 
              overflow: "hidden",
              boxShadow: "0 20px 40px rgba(0,0,0,0.4)"
            }}>
              {/* Note: User must supply anany-portrait.png in public folder */}
              <img 
                src="/anany-portrait.png" 
                alt="Anany Mehra" 
                style={{ width: "100%", height: "100%", objectFit: "cover", backgroundColor: "#111" }}
              />
              <div style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                padding: "20px",
                background: "linear-gradient(to top, rgba(0,0,0,0.8), transparent)",
                color: "#fff"
              }}>
                <h3 style={{ fontSize: "1.5rem", fontWeight: "600", color: "var(--accent)" }}>Innovator & Builder</h3>
              </div>
            </div>
          </motion.div>

          {/* Text Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ flex: "1 1 500px" }}
          >
            <h3 style={{ color: "var(--accent)", fontSize: "1.2rem", letterSpacing: "3px", textTransform: "uppercase", marginBottom: "20px", fontWeight: "700" }}>
              Anany Mehra
            </h3>
            <h1 style={{ fontSize: "clamp(3rem, 6vw, 5rem)", fontFamily: "var(--font-outfit)", lineHeight: "1.1", marginBottom: "30px" }}>
              Simplifying <span style={{ color: "var(--accent)" }}>Health</span> & Wellness.
            </h1>
            <p style={{ fontSize: "1.2rem", color: "rgba(255,255,255,0.7)", maxWidth: "700px", lineHeight: "1.6", marginBottom: "40px" }}>
              As the Co-founder of WellnessZ, I am on a mission to bridge the gap between clinical data and daily habits. We leverage community and expert coaching to help people rewrite their lifestyle script and live healthier, more vibrant lives.
            </p>
            
            <div style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
              {["Growth Marketing", "Metabolic Health", "Biohacking", "Digital Strategy"].map((skill, index) => (
                <motion.span 
                  key={index}
                  whileHover={{ scale: 1.05, backgroundColor: "var(--accent)", color: "#000" }}
                  style={{ 
                    padding: "10px 20px", 
                    background: "var(--card-bg)", 
                    border: "1px solid var(--card-border)", 
                    borderRadius: "20px",
                    fontSize: "0.9rem",
                    transition: "all 0.3s ease"
                  }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>

        </div>
      </section>

      {/* Highlights Section */}
      <section style={{ padding: "50px 5vw 100px", minHeight: "80vh" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", marginBottom: "60px", fontFamily: "var(--font-outfit)" }}
          >
            Key <span style={{ color: "var(--accent)" }}>Highlights</span>
          </motion.h2>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "40px" }}>
            {highlights.map((item, i) => (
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
                  overflow: "hidden"
                }}
              >
                <div style={{ color: "var(--accent)", fontSize: "2rem", marginBottom: "20px", fontFamily: "var(--font-outfit)", fontWeight: "bold" }}>
                  0{i + 1}
                </div>
                <h3 style={{ fontSize: "1.8rem", marginBottom: "20px", color: "var(--foreground)" }}>{item.title}</h3>
                <p style={{ color: "rgba(255,255,255,0.7)", lineHeight: "1.6", fontSize: "1.1rem" }}>
                  {item.desc}
                </p>
                <div style={{ position: "absolute", bottom: "-30px", right: "-30px", width: "150px", height: "150px", background: "rgba(163, 230, 53, 0.05)", borderRadius: "50%", filter: "blur(30px)", pointerEvents: "none" }} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer minimal */}
      <footer style={{ padding: "50px 5vw", borderTop: "1px solid var(--card-border)", textAlign: "center", marginTop: "50px" }}>
        <p style={{ color: "rgba(255,255,255,0.5)" }}>© 2026 Anany Mehra. Empowering Health Coaches.</p>
        <div style={{ marginTop: "20px" }}>
          <a href="https://www.linkedin.com/in/anany-mehra-612a71210/" target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)", textDecoration: "none", fontWeight: "bold" }}>Connect on LinkedIn</a>
        </div>
      </footer>
    </main>
  );
}
