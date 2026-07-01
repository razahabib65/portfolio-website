import { motion } from "framer-motion";
import { Container } from "@/components/common/Container";
import { SectionTitle } from "@/components/common/SectionTitle";
import { SkillCard } from "@/components/ui/SkillCard";
import { skills } from "@/data/skills";
import { staggerContainer, staggerItem } from "@/animations/stagger";

const MARQUEE_ITEMS = [
  "React", "TypeScript", "Angular", "Ionic", "Tailwind CSS", "SCSS", "Framer Motion", "Git", "Vite", "Figma",
  "React", "TypeScript", "Angular", "Ionic", "Tailwind CSS", "SCSS", "Framer Motion", "Git", "Vite", "Figma"
];

const TOP_SKILLS = [
  { name: "React", percent: 90 },
  { name: "Tailwind CSS", percent: 92 },
  { name: "TypeScript", percent: 88 },
  { name: "Ionic", percent: 88 },
  { name: "Angular", percent: 85 },
];

export function Skills() {
  return (
    <Container id="skills" className="bg-card/30 border-y border-border/50 overflow-hidden">
      <SectionTitle title="Expertise" subtitle="Technical Skills" />
      
      {/* Proficiency Summary */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="max-w-4xl mx-auto mb-20 bg-card border border-border p-8 rounded-sm"
      >
        <h3 className="text-xl font-bold text-foreground mb-8">Proficiency Summary</h3>
        <div className="space-y-6">
          {TOP_SKILLS.map((skill, idx) => (
            <motion.div key={idx} variants={staggerItem} className="relative">
              <div className="flex justify-between items-end mb-2">
                <span className="font-medium text-foreground tracking-wide">{skill.name}</span>
                <span className="text-primary font-mono text-sm">{skill.percent}%</span>
              </div>
              <div className="h-3 w-full bg-background rounded-full overflow-hidden border border-border/50">
                <motion.div 
                  className="h-full bg-gradient-to-r from-primary/50 to-primary rounded-full"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.percent}%` }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 1.5, delay: 0.2 + (idx * 0.1), ease: "easeOut" }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {skills.map((skillGroup, idx) => (
          <motion.div key={idx} variants={staggerItem} className="h-full">
            <SkillCard category={skillGroup.category} items={skillGroup.items} />
          </motion.div>
        ))}
      </motion.div>

      {/* Marquee */}
      <div className="relative w-full overflow-hidden flex whitespace-nowrap pt-8 border-t border-border/30 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <motion.div
          className="flex gap-4 items-center"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 20
          }}
        >
          {MARQUEE_ITEMS.map((item, idx) => (
            <div 
              key={idx} 
              className="px-4 py-2 border border-primary/30 rounded-full bg-card flex items-center justify-center min-w-max"
            >
              <span className="text-sm font-medium text-foreground">{item}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </Container>
  );
}