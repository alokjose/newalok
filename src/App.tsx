import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Skills } from "./components/Skills";
import { Education } from "./components/Education";
import { Qualifications } from "./components/Qualifications";
import { Hobbies } from "./components/Hobbies";
import { DrawingAlbums } from "./components/DrawingAlbums";
import { Certifications } from "./components/Certifications";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { Navigation } from "./components/Navigation";

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      <Navigation />
      <Hero />
      <About />
      <Skills />
      <Education />
      <Qualifications />
      <Hobbies />
      <DrawingAlbums />
      <Certifications />
      <Contact />
      <Footer />
    </div>
  );
}
