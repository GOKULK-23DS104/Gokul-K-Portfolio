import SectionHeading from "./SectionHeading";
import ProjectCard from "./ProjectCard";
import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <section id="projects" className="px-6 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-content">
        <SectionHeading
          eyebrow="Work"
          title="Selected Projects"
          description="AI applications built end-to-end — from retrieval pipelines to interactive interfaces."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
