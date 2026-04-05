import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import FoundersStory from "@/components/FoundersStory";
import HorizontalScrollTimeline from "@/components/HorizontalScrollTimeline";
import ProjectsSection from "@/components/ProjectsSection";
import AppointmentSection from "@/components/AppointmentSection";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";

export default function SimarPage() {
  return (
    <main>
      <CustomCursor />
      <Navbar />
      <div id="home">
        <Hero />
      </div>x
      <AboutSection />
      <FoundersStory />
      <HorizontalScrollTimeline />
      <ProjectsSection />
      <AppointmentSection />
      <Footer />
    </main>
  );
}
