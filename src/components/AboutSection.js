"use client";
import { motion } from "framer-motion";
import Image from "next/image";

export default function AboutSection() {
  return (
    <section id="about" style={{ padding: "100px 5vw", minHeight: "100vh", position: "relative" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", flexWrap: "wrap", gap: "50px", alignItems: "center" }}>
        
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          style={{ flex: "1 1 400px", position: "relative" }}
        >
          <div style={{ 
            position: "relative",
            width: "100%", 
            aspectRatio: "3/4", 
            borderRadius: "20px", 
            overflow: "hidden",
            boxShadow: "0 20px 40px rgba(0,0,0,0.4)"
          }}>
            <Image 
              src="/portrait.png" 
              alt="Simarpreet Singh" 
              fill
              style={{ objectFit: "cover" }}
            />
            {/* Glass overlay */}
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

        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{ flex: "1 1 500px" }}
        >
          <h2 style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", marginBottom: "30px", fontFamily: "var(--font-outfit)" }}>
            About <span style={{ color: "var(--accent)" }}>Me</span>
          </h2>
          <p style={{ fontSize: "1.2rem", lineHeight: 1.8, color: "rgba(255,255,255,0.8)", marginBottom: "20px" }}>
            As the Founder of WellnessZ, I am deeply passionate about revolutionizing the health and wellness coaching industry. Based in Amritsar, my mission is to build scalable SaaS solutions that empower individuals and organizations to adopt healthier lifestyles.
          </p>
          <p style={{ fontSize: "1.2rem", lineHeight: 1.8, color: "rgba(255,255,255,0.8)", marginBottom: "40px" }}>
            From organizing large-scale wellness marathons to architecting modern web platforms, I believe in the intersection of community, design, and technology. Let's create something impactful together.
          </p>
          
          <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
            {["SaaS Architecture", "Health-Tech", "UI/UX Design", "Community Building", "Next.js", "React"].map((skill, index) => (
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
  );
}
