import { Container } from "@/components/common/Container";
import { SectionTitle } from "@/components/common/SectionTitle";
import { TimelineCard } from "@/components/ui/TimelineCard";
import { experience } from "@/data/experience";

export function Experience() {
  return (
    <Container id="experience" className="bg-card/30 border-y border-border/50">
      <SectionTitle title="Career" subtitle="Experience" />
      
      <div className="mt-16 max-w-5xl mx-auto">
        {experience.map((exp, idx) => (
          <TimelineCard 
            key={exp.id} 
            {...exp} 
            isLast={idx === experience.length - 1}
          />
        ))}
      </div>
    </Container>
  );
}