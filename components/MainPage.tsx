import Navbar from "./Navbar";
import Hero from "./Hero";
import Experience from "./Experience";
import Projects from "./Projects";
import Education from "./Education";
import Certifications from "./Certification";
import Achievements from "./SocialImpact";

export default function MainPage() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Experience />
      <Projects />
      <Education />
      <Certifications />
      <Achievements />
    </main>
  );
}
