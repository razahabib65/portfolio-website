import { motion } from "framer-motion";
import { useScrollProgress } from "@/hooks/useScrollProgress";

export function ScrollProgress() {
  const progress = useScrollProgress();

  return (
    <motion.div 
      className="fixed top-0 left-0 h-1 bg-primary z-50 origin-left"
      style={{ width: "100%", scaleX: progress / 100 }}
    />
  );
}
