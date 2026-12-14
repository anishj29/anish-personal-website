import skillsData from "../data/skills.json";
import type { SkillGroup } from "../types/content";
import TechChips from "./tech-chips";

const skillGroups = skillsData as SkillGroup[];

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container-page">
        <header className="mb-8 sm:mb-12">
          <p className="section-label">Skills</p>
          <h2 className="section-title">What I work with</h2>
        </header>

        <div className="grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group) => (
            <div key={group.label} className="border-t border-[var(--border)] pt-5">
              <h3 className="meta mb-3">{group.label}</h3>
              <TechChips items={group.items} label={group.label} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
