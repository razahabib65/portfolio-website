import { motion } from "framer-motion";
import { Container } from "@/components/common/Container";
import { SectionTitle } from "@/components/common/SectionTitle";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { projects } from "@/data/projects";
import { staggerContainer, staggerItem } from "@/animations/stagger";

const liveProjects  = projects.filter((p) => p.featured);
const otherProjects = projects.filter((p) => !p.featured);

export function Projects() {
  return (
    <Container id="projects">
      <SectionTitle title="Selected Works" subtitle="Portfolio" />

      {/* Live production projects */}
      <div className="mt-12">
        <div className="flex items-center gap-3 mb-8">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
          </span>
          <span className="text-xs font-bold uppercase tracking-widest text-green-500">
            Live Production Projects
          </span>
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {liveProjects.map((project) => (
            <motion.div key={project.id} variants={staggerItem}>
              <ProjectCard {...project} />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Other projects */}
      {otherProjects.length > 0 && (
        <div className="mt-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-px flex-1 bg-border" />
            <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground px-2">
              Other Projects
            </span>
            <div className="h-px flex-1 bg-border" />
          </div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            {otherProjects.map((project) => (
              <motion.div key={project.id} variants={staggerItem}>
                <ProjectCard {...project} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      )}
    </Container>
  );
}
