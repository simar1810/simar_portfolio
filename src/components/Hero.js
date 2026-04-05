"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <div style={{ height: "100vh", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" }}>
      <motion.div style={{ y: y1, opacity, textAlign: "center", zIndex: 10 }}>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{ fontSize: "1.2rem", fontWeight: "300", letterSpacing: "4px", color: "var(--accent)", marginBottom: "1rem", textTransform: "uppercase" }}
        >
          Founder & CEO @ WellnessZ
        </motion.h2>
        
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          style={{ fontSize: "clamp(3rem, 8vw, 6rem)", fontWeight: "800", lineHeight: 1.1, marginBottom: "1.5rem", fontFamily: "var(--font-outfit)" }}
        >
          Simarpreet<br />Singh
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          style={{ fontSize: "1.2rem", color: "rgba(255,255,255,0.7)", maxWidth: "600px", margin: "0 auto 3rem auto" }}
        >
          Revolutionizing the wellness coaching industry through design and technology in Amritsar and beyond.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.8 }}>
          <button 
            data-cursorable="true" 
            onClick={() => {
              document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
            }}
            style={{ 
              background: "transparent",
              display: "inline-flex", alignItems: "center", gap: "10px", 
              padding: "16px 32px", border: "1px solid var(--accent)", 
              borderRadius: "30px", color: "var(--accent)", 
              fontSize: "1rem", fontWeight: "600", transition: "all 0.3s ease" 
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.background = "var(--accent)";
              e.currentTarget.style.color = "#000";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.color = "var(--accent)";
            }}
          >
            Discover My Journey <ArrowRight size={18} />
          </button>
        </motion.div>
      </motion.div>
      
      {/* Abstract geometric BG */}
      <motion.div 
        animate={{ 
          rotate: [0, 90, 180, 270, 360],
          scale: [1, 1.2, 1] 
        }}
        transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
        style={{
          position: "absolute",
          top: "10%",
          right: "20%",
          width: "30vw",
          height: "30vw",
          border: "2px solid rgba(17, 255, 153, 0.1)",
          borderRadius: "40% 60% 70% 30% / 40% 50% 60% 50%",
          zIndex: 1
        }}
      />
      
      {/* Scroll indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        style={{
          position: "absolute",
          bottom: "30px",
          left: "50%",
          transform: "translateX(-50%)",
          width: "30px",
          height: "50px",
          border: "2px solid rgba(255,255,255,0.3)",
          borderRadius: "15px",
          display: "flex",
          justifyContent: "center",
          paddingTop: "10px"
        }}
      >
        <motion.div style={{ width: "4px", height: "8px", background: "var(--accent)", borderRadius: "2px" }} />
      </motion.div>
    </div>
  );
}
