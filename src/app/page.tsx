import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Research from "@/components/Research";
import Footer from "@/components/Footer";
import TechnicalLabs from "@/components/TechnicalLabs";
import Credentials from "@/components/Credentials";

export default function Home() {
  return (
    <>
      <main id="main-content" className="w-full">
        <Hero />
        <TechnicalLabs />
        <Projects />
        <Experience />
        <Credentials />
        <Research />
      </main>
      <Footer />
    </>
  );
}
