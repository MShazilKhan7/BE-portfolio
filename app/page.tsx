import { Navigation } from "@/components/navigation";
import {
  Hero,
  About,
  Projects,
  Experience,
  Achievements,
  Certificates,
  Skills,
  Teaching,
  Contact,
} from "@/components/sections/portfolio";
import { personSchema } from "@/lib/seo";
import { Research } from "@/components/sections/research";
import { MotionEnhancements } from "@/components/motion-enhancements";
export default function Home() {
  return (
    <>
      <MotionEnhancements />
      <Navigation />
      <main id="main-content" className="container">
        <Hero />
        <About />
        <Projects />
        <Research />
        <Experience />
        <Achievements />
        <Certificates />
        <Skills />
        <Teaching />
      </main>
      <Contact />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personSchema).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
