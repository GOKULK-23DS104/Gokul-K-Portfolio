import SectionHeading from "./SectionHeading";
import ExperienceItem from "./ExperienceItem";
import { experience } from "@/data/experience";

export default function Experience() {
  return (
    <section id="experience" className="px-6 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-content">
        <SectionHeading eyebrow="Track Record" title="Experience" />

        <div className="mt-12">
          {experience.map((entry) => (
            <ExperienceItem key={`${entry.org}-${entry.period}`} {...entry} />
          ))}
        </div>
      </div>
    </section>
  );
}
