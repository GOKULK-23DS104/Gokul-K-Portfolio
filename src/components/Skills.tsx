import SectionHeading from "./SectionHeading";
import SkillGroup from "./SkillGroup";
import { skillGroups } from "@/data/skills";

export default function Skills() {
  return (
    <section id="skills" className="px-6 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-content">
        <SectionHeading
          eyebrow="Capabilities"
          title="Skills & Technologies"
          description="Tools and techniques I use to design, build, and ship AI-powered applications."
        />

        <div className="mt-12">
          {skillGroups.map((group) => (
            <SkillGroup key={group.label} {...group} />
          ))}
        </div>
      </div>
    </section>
  );
}
