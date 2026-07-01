import { motion } from "framer-motion";
import { fadeUp } from "@/animations/fadeUp";
import { cn } from "@/lib/utils";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  className?: string;
}

export function SectionTitle({ title, subtitle, className }: SectionTitleProps) {
  return (
    <motion.div 
      className={cn("mb-16", className)}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
    >
      {subtitle && (
        <span className="block text-primary uppercase tracking-[0.2em] text-xs font-semibold mb-3">
          {subtitle}
        </span>
      )}
      <h2 className="text-4xl md:text-5xl font-bold text-foreground tracking-tight">
        {title}
      </h2>
      <div className="w-12 h-1 bg-primary mt-6" />
    </motion.div>
  );
}
