import Hero from "./components/Hero";
import WhoCanJoin from "./components/WhoCanJoin";
import Curriculum from "./components/Curriculum";
import AITools from "./components/AITools";
import Workflow from "./components/Workflow";
import ProjectsAndRoutine from "./components/ProjectsAndRoutine";
import Expectations from "./components/Expectations";
import ApplyAndFooter from "./components/ApplyAndFooter";

export default function Home() {
  return (
    <main className="selection:bg-brand-neon selection:text-black">
      <Hero />
      <WhoCanJoin />
      <Curriculum />
      <AITools />
      <Workflow />
      <ProjectsAndRoutine />
      <Expectations />
      <ApplyAndFooter />
    </main>
  );
}
