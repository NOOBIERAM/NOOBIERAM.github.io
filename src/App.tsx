import { Header } from "./components/layout/Header";
import { Hero } from "./components/sections/Hero";
import { About } from "./components/sections/About";
import { Collage } from "./components/sections/Collage";
import { Manifesto } from "./components/sections/Manifesto";
import { Forward } from "./components/sections/Forward";
import { Background } from "./components/sections/Background";
import { Projects } from "./components/sections/Projects";
import { Contact } from "./components/sections/Contact";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Collage />
        <Manifesto />
        <Forward />
        <Background />
        <Projects />
      </main>
      <Contact />
    </>
  );
}
