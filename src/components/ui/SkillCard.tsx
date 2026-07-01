import { motion } from "framer-motion";

interface SkillItem {
  name: string;
  level: number;
}

interface SkillCardProps {
  category: string;
  items: SkillItem[];
}

export function SkillCard({ category, items }: SkillCardProps) {
  return (
    <motion.div 
      className="bg-card border border-border p-6 rounded-sm group hover:border-primary/50 transition-colors duration-300 relative overflow-hidden h-full flex flex-col"
      whileHover={{ y: -5 }}
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -mr-10 -mt-10 group-hover:bg-primary/10 transition-colors duration-500" />
      
      <h3 className="text-xl font-semibold mb-6 text-foreground relative z-10">{category}</h3>
      <div className="space-y-4 relative z-10 flex-grow">
        {items.map((item, idx) => (
          <div key={idx} className="w-full">
            <div className="flex justify-between items-end mb-1">
              <span className="text-sm text-foreground/90 font-medium group-hover:text-foreground transition-colors">{item.name}</span>
              <span className="text-xs text-muted-foreground font-mono">{item.level}%</span>
            </div>
            <div className="w-full h-1.5 bg-[#27272A] rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${item.level}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.2 + idx * 0.1, ease: "easeOut" }}
                className="h-full bg-primary"
              />
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}