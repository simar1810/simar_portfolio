"use client";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import CustomCursor from "@/components/CustomCursor";
import s from "./basic.module.css";

const fadeUp = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true } };
const fadeLeft = { initial: { opacity: 0, x: -30 }, animate: { opacity: 1, x: 0 } };
const fadeRight = { initial: { opacity: 0, x: 30 }, animate: { opacity: 1, x: 0 } };

const identity = [
  { label: "Name", value: "Anany Mehra aka Basic" },
  { label: "Age", value: "22 (05/08/2003)" },
  { label: "Location", value: "Punjab, India" },
  { label: "Profession", value: "Entrepreneur" },
  { label: "Role", value: "Co-Founder & CMO, WellnessZ" },
  { label: "Education", value: "BBA" },
];

const expertise = [
  { title: "Brand Positioning", desc: "Clear and relatable brand messaging that builds trust with wellness professionals across India." },
  { title: "Marketing Strategy", desc: "Customer-first marketing strategies and customer journey mapping that drive real acquisition and retention." },
  { title: "Customer Experience", desc: "Crafting seamless customer journeys and improving experience across all touchpoints." },
  { title: "Growth Strategy", desc: "Long-term growth systems instead of one-time campaigns — scaling startups to new heights." },
];

const mindset = [
  { title: "Action First, Clarity Later", desc: "Learning by doing and earning through experience. Clarity emerges after taking action." },
  { title: "Real-World Exposure", desc: "Gaining insights through actual challenges rather than theoretical learning." },
  { title: "Honest Communication", desc: "Values face-to-face communication and real conversations that drive growth." },
  { title: "Creativity + Stability", desc: "Fostering innovation while maintaining a solid, structured foundation." },
];

const strengths = [
  "Strong pattern recognition — spotting emerging trends",
  "Excellent strategic thinking and originality",
  "Strong intuition for customer needs",
  "Understanding customer personas and iterating on feedback",
  "Mastery of core marketing concepts",
];

const softSkills = [
  "Communication — articulating ideas and connecting effectively",
  "Patience — taking time for strategic decisions",
  "Humbleness — valuing others' input and learning from every situation",
  "Works best with visibility and accountability",
  "Thrives in environments that offer real feedback",
];

const values = [
  { icon: "💡", title: "Creativity", desc: "Creativity in everything and a solid foundation of stability." },
  { icon: "🔍", title: "Curiosity", desc: "Driven by recognition and curiosity, wanting to always learn and grow." },
  { icon: "🚀", title: "Innovation", desc: "The urge to build innovative solutions and create lasting impact." },
  { icon: "🤝", title: "Trust", desc: "A customer-centric mindset focused on trust — always prioritizing client needs." },
];

export default function BasicPage() {
  return (
    <main style={{ minHeight: "100vh", background: "var(--background)", color: "var(--foreground)", position: "relative" }}>
      <CustomCursor />
      <Navbar />

      {/* ===== HERO ===== */}
      <section className={s.hero}>
        <div className={s.heroInner}>
          <motion.div {...fadeLeft} transition={{ duration: 0.8 }} className={s.heroPhoto}>
            <div className={s.photoFrame}>
              <img src="/anany-potrait.png" alt="Anany Mehra — Co-Founder of WellnessZ" />
              <div className={s.photoOverlay}>
                <h3>Co-Founder & CMO</h3>
              </div>
            </div>
          </motion.div>

          <motion.div {...fadeRight} transition={{ duration: 0.8, delay: 0.2 }} className={s.heroText}>
            <p className={s.heroLabel}>Anany Mehra aka Basic</p>
            <h1 className={s.heroTitle}>
              Building <span>Trust</span> in<br />Wellness.
            </h1>
            <p className={s.heroDesc}>
              Co-Founder & Chief Marketing Officer of WellnessZ — a wellness-tech platform designed to help health coaches, dietitians, nutritionists, and fitness professionals manage clients and grow their businesses with simple, effective technology.
            </p>
            <div className={s.tagRow}>
              {["Marketing Strategy", "Customer Experience", "Brand Trust", "Growth Systems"].map((t, i) => (
                <span key={i} className={s.tag}>{t}</span>
              ))}
            </div>
          </motion.div>
        </div>
        <div className={s.heroBlob} />
      </section>

      {/* ===== IDENTITY ===== */}
      <section className={s.identity}>
        <div className={s.sectionInner}>
          <motion.h2 {...fadeUp}>Basic <span>Identity</span></motion.h2>
          <div className={s.idGrid}>
            {identity.map((item, i) => (
              <motion.div key={i} {...fadeUp} transition={{ delay: i * 0.08, duration: 0.5 }} className={s.idCard}>
                <div className={s.label}>{item.label}</div>
                <div className={s.value}>{item.value}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== EXPERTISE ===== */}
      <section className={s.expertise}>
        <div className={s.sectionInner}>
          <motion.h2 {...fadeUp}>What He&apos;s <span>Known For</span></motion.h2>
          <div className={s.expGrid}>
            {expertise.map((item, i) => (
              <motion.div key={i} {...fadeUp} transition={{ delay: i * 0.15, duration: 0.6 }} className={s.expCard}>
                <div className={s.expNum}>0{i + 1}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <div className={s.expGlow} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SKILLS ===== */}
      <section className={s.skills}>
        <div className={s.sectionInner}>
          <motion.h2 {...fadeUp}>Skills & <span>Knowledge</span></motion.h2>
          <div className={s.skillsLayout}>
            <div className={s.skillCol}>
              <motion.h3 {...fadeUp}>Core Strengths</motion.h3>
              {strengths.map((sk, i) => (
                <motion.div key={i} {...fadeUp} transition={{ delay: i * 0.08 }} className={s.skillItem}>
                  <div className={s.skillDot} />
                  <span>{sk}</span>
                </motion.div>
              ))}
            </div>
            <div className={s.skillCol}>
              <motion.h3 {...fadeUp}>Soft Skills & Habits</motion.h3>
              {softSkills.map((sk, i) => (
                <motion.div key={i} {...fadeUp} transition={{ delay: i * 0.08 }} className={s.skillItem}>
                  <div className={s.skillDot} />
                  <span>{sk}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== MINDSET ===== */}
      <section className={s.mindset}>
        <div className={s.sectionInner}>
          <motion.h2 {...fadeUp}>Work Style & <span>Mindset</span></motion.h2>
          <div className={s.mindsetGrid}>
            {mindset.map((item, i) => (
              <motion.div key={i} {...fadeUp} transition={{ delay: i * 0.12, duration: 0.5 }} className={s.mindsetCard}>
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== VALUES ===== */}
      <section className={s.values}>
        <div className={s.sectionInner}>
          <motion.h2 {...fadeUp}>Values & <span>Motivations</span></motion.h2>
          <div className={s.valuesGrid}>
            {values.map((item, i) => (
              <motion.div key={i} {...fadeUp} transition={{ delay: i * 0.1, duration: 0.5 }} className={s.valueCard}>
                <div className={s.valueIcon}>{item.icon}</div>
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== WELLNESSZ ===== */}
      <section className={s.wellnessz}>
        <div className={s.sectionInner}>
          <motion.h2 {...fadeUp} style={{ textAlign: "center" }}>About <span>WellnessZ</span></motion.h2>
          <motion.div {...fadeUp} transition={{ delay: 0.2 }} className={s.wzCard}>
            <p>
              WellnessZ is a wellness-tech platform built to empower health coaches, dietitians, nutritionists, and fitness professionals. It helps them manage clients, build communities, use technology easily, and scale their impact — all from one platform.
            </p>
            <p>
              Under Anany&apos;s marketing leadership, WellnessZ continues to grow as a trusted platform in India&apos;s wellness space — prioritizing real impact and sustainable growth. With Simarpreet Singh leading technology and product vision, and Anany driving marketing and customer experience, WellnessZ stands on a strong and balanced foundation.
            </p>
            <div className={s.wzTags}>
              {["Health Coaches", "Dietitians", "Nutritionists", "Fitness Professionals"].map((t, i) => (
                <span key={i} className={s.tag}>{t}</span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== CONTACT CTA ===== */}
      <section className={s.cta} id="contact">
        <div className={s.sectionInner}>
          <motion.h2 {...fadeUp}>Connect with <span>Anany</span></motion.h2>
          <motion.p {...fadeUp} transition={{ delay: 0.1 }} style={{ color: "rgba(255,255,255,0.6)", fontSize: "1.1rem", maxWidth: 600, margin: "0 auto" }}>
            Reach out to discuss marketing strategy, customer experience, or building something meaningful in the wellness space.
          </motion.p>
          <motion.div {...fadeUp} transition={{ delay: 0.2 }} className={s.ctaLinks}>
            <a href="https://www.linkedin.com/in/anany-mehra-612a71210/" target="_blank" rel="noopener noreferrer" className={s.ctaLink}>LinkedIn</a>
            <a href="https://www.instagram.com/aur_basic/?hl=en" target="_blank" rel="noopener noreferrer" className={s.ctaLink}>Instagram</a>
            <a href="https://www.threads.com/@aur_basic" target="_blank" rel="noopener noreferrer" className={s.ctaLink}>Threads</a>
            <a href="mailto:anany@wellnessz.in" className={s.ctaLink}>Email</a>
          </motion.div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className={s.footer}>
        <p>© {new Date().getFullYear()} Anany Mehra. Co-Founder & CMO, WellnessZ. All rights reserved.</p>
      </footer>
    </main>
  );
}
