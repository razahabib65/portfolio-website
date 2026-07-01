import { motion } from "framer-motion";
import { Container } from "@/components/common/Container";
import { SectionTitle } from "@/components/common/SectionTitle";
import { staggerContainer, staggerItem } from "@/animations/stagger";

export function Education() {
  return (
    <Container id="education">
      <SectionTitle title="Academic Background" subtitle="Education" />
      
      <motion.div 
        className="grid md:grid-cols-2 xl:grid-cols-3 gap-8 mt-12"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {/* Card 1 — FSc */}
        <motion.div variants={staggerItem} className="group">
          <div className="bg-card border border-border p-8 rounded-sm h-full flex flex-col hover:border-primary/50 transition-colors duration-300 relative overflow-hidden group-hover:shadow-[0_0_30px_rgba(201,162,39,0.1)]">
            <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

            <div className="flex justify-between items-start mb-6 gap-3">
              <h3 className="text-xl font-bold text-foreground leading-snug">FSc (Intermediate)</h3>
              <span className="px-3 py-1 bg-border text-muted-foreground text-xs font-bold uppercase rounded-full shrink-0">Completed</span>
            </div>

            <div className="mb-6 space-y-2 flex-grow">
              <p className="text-primary font-medium">Pre-Medical — Biology, Chemistry, Physics</p>
              <p className="text-muted-foreground leading-relaxed mt-4">
                Completed FSc intermediate with Pre-Medical subjects, building a strong foundation in sciences and analytical thinking before transitioning to software engineering.
              </p>
            </div>

            <div className="pt-6 border-t border-border/50">
              <p className="text-sm font-medium text-foreground mb-3">Core Subjects</p>
              <div className="flex flex-wrap gap-2">
                {["Biology", "Chemistry", "Physics", "English", "Urdu"].map((subject, i) => (
                  <span key={i} className="text-xs text-muted-foreground bg-background px-2 py-1 border border-border rounded-sm">
                    {subject}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Card 2 — Pre-Engineering */}
       

        {/* Card 3 — BS Software Engineering */}
        <motion.div variants={staggerItem} className="group md:col-span-2 xl:col-span-1">
          <div className="bg-card border border-border p-8 rounded-sm h-full flex flex-col hover:border-primary/50 transition-colors duration-300 relative overflow-hidden group-hover:shadow-[0_0_30px_rgba(201,162,39,0.1)]">
            <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

            <div className="flex justify-between items-start mb-6 gap-3">
              <h3 className="text-xl font-bold text-foreground leading-snug">Bachelor of Science in Software Engineering</h3>
              <span className="px-3 py-1 bg-green-500/10 text-green-500 border border-green-500/20 text-xs font-bold uppercase rounded-full shrink-0">In Progress</span>
            </div>

            <div className="mb-6 space-y-2 flex-grow">
              <p className="text-primary font-medium">2024 — Present</p>
              <p className="text-muted-foreground leading-relaxed mt-4">
                Pursuing a formal degree in Software Engineering while working as a professional frontend developer at Learn2Earn, applying classroom concepts in real production environments.
              </p>
            </div>

            <div className="pt-6 border-t border-border/50">
              <p className="text-sm font-medium text-foreground mb-3">Key Subjects</p>
              <div className="flex flex-wrap gap-2">
                {["Data Structures", "Algorithms", "OOP", "Database Systems", "Web Engineering"].map((subject, i) => (
                  <span key={i} className="text-xs text-muted-foreground bg-background px-2 py-1 border border-border rounded-sm">
                    {subject}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </Container>
  );
}