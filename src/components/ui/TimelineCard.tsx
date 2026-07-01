import { motion } from "framer-motion";

interface TimelineCardProps {
  role: string;
  company: string;
  companyType?: string;
  period: string;
  current?: boolean;
  description: string;
  highlights?: string[];
  tech?: string[];
  isLast?: boolean;
}

export function TimelineCard({ role, company, companyType, period, current, description, highlights, tech, isLast = false }: TimelineCardProps) {
  return (
    <div className="relative pl-8 md:pl-0">
      {/* Timeline Line (Desktop) */}
      <div className="hidden md:block absolute left-[50%] top-0 bottom-0 w-px bg-border -translate-x-1/2" />
      {/* Timeline Line (Mobile) */}
      <div className="block md:hidden absolute left-0 top-0 bottom-0 w-px bg-border" />
      
      <div className={`md:flex items-stretch justify-between w-full ${isLast ? '' : 'mb-16'}`}>
        {/* Left side (Company/Period on Desktop) */}
        <div className="hidden md:flex flex-col w-5/12 text-right pr-12 pt-6">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
          >
            <h4 className="text-2xl font-bold text-foreground">{company}</h4>
            {companyType && <p className="text-muted-foreground text-sm mt-1">{companyType}</p>}
            <div className="mt-4 flex flex-col items-end gap-2">
              <span className="inline-block px-3 py-1 border border-primary/50 text-primary text-xs tracking-widest uppercase rounded-full">{period}</span>
              {current && <span className="inline-block px-3 py-1 bg-primary/10 border border-primary text-primary text-xs font-bold uppercase rounded-full">Current</span>}
            </div>
          </motion.div>
        </div>

        {/* Center Node */}
        <div className="absolute left-[-4px] md:left-[50%] top-8 w-2 h-2 bg-primary rounded-full md:-translate-x-1/2 z-10 shadow-[0_0_10px_rgba(201,162,39,0.5)]" />

        {/* Right side (Role/Description on Desktop, all content on Mobile) */}
        <div className="w-full md:w-5/12 md:pl-12">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="bg-card border border-border p-8 rounded-sm hover:border-primary/30 transition-colors relative"
          >
            <div className="block md:hidden mb-6 pb-6 border-b border-border">
              <h4 className="text-xl font-bold text-foreground">{company}</h4>
              {companyType && <p className="text-muted-foreground text-sm mt-1">{companyType}</p>}
              <div className="mt-3 flex flex-wrap gap-2">
                <span className="px-3 py-1 border border-primary/50 text-primary text-xs tracking-widest uppercase rounded-full">{period}</span>
                {current && <span className="px-3 py-1 bg-primary/10 border border-primary text-primary text-xs font-bold uppercase rounded-full">Current</span>}
              </div>
            </div>
            
            <h3 className="text-2xl font-semibold text-foreground mb-4">{role}</h3>
            <p className="text-muted-foreground leading-relaxed mb-6">{description}</p>
            
            {highlights && highlights.length > 0 && (
              <ul className="space-y-2 mb-6">
                {highlights.map((highlight, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 mr-3 shrink-0" />
                    <span className="text-foreground/80 text-sm">{highlight}</span>
                  </li>
                ))}
              </ul>
            )}

            {tech && tech.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-4 border-t border-border/50">
                {tech.map((t, idx) => (
                  <span key={idx} className="text-xs font-mono text-muted-foreground bg-background px-2 py-1 border border-border rounded-sm">
                    {t}
                  </span>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}