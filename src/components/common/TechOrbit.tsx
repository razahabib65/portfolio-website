import { motion } from "framer-motion";

const INNER_ITEMS = ["React", "TS", "Angular"];
const MIDDLE_ITEMS = ["Ionic", "Tailwind", "SCSS", "Vite"];
const OUTER_ITEMS = ["Git", "Framer", "Figma", "GSAP", "REST"];

export function TechOrbit() {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
      <div className="relative w-[400px] h-[400px] flex items-center justify-center">
        {/* Center Logo */}
        <div className="absolute w-12 h-12 bg-[#111111] border border-[#C9A227]/50 rounded-lg flex items-center justify-center shadow-[0_0_20px_rgba(201,162,39,0.3)] z-10">
          <span className="text-[#C9A227] font-bold text-lg tracking-wider">RH</span>
        </div>

        {/* Inner Ring (Radius ~90px, 15s) */}
        <motion.div
          className="absolute w-[180px] h-[180px] border border-border/20 rounded-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        >
          {INNER_ITEMS.map((item, i) => {
            const angle = (i * 360) / INNER_ITEMS.length;
            return (
              <div
                key={item}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                style={{ transform: `rotate(${angle}deg) translateY(-90px)` }}
              >
                <motion.div
                  className="bg-[#111111] border border-[#C9A227]/30 text-white text-[10px] px-2 py-0.5 rounded-full font-mono whitespace-nowrap shadow-[0_0_10px_rgba(0,0,0,0.5)]"
                  animate={{ rotate: -360 }}
                  transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                  style={{ transformOrigin: "center center" }}
                >
                  {item}
                </motion.div>
              </div>
            );
          })}
        </motion.div>

        {/* Middle Ring (Radius ~140px, 25s) */}
        <motion.div
          className="absolute w-[280px] h-[280px] border border-border/20 rounded-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        >
          {MIDDLE_ITEMS.map((item, i) => {
            const angle = (i * 360) / MIDDLE_ITEMS.length;
            return (
              <div
                key={item}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                style={{ transform: `rotate(${angle}deg) translateY(-140px)` }}
              >
                <motion.div
                  className="bg-[#111111] border border-[#C9A227]/30 text-white text-[10px] px-2 py-0.5 rounded-full font-mono whitespace-nowrap shadow-[0_0_10px_rgba(0,0,0,0.5)]"
                  animate={{ rotate: -360 }}
                  transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                  style={{ transformOrigin: "center center" }}
                >
                  {item}
                </motion.div>
              </div>
            );
          })}
        </motion.div>

        {/* Outer Ring (Radius ~190px, 40s, Counter-clockwise) */}
        <motion.div
          className="absolute w-[380px] h-[380px] border border-border/20 rounded-full"
          animate={{ rotate: -360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        >
          {OUTER_ITEMS.map((item, i) => {
            const angle = (i * 360) / OUTER_ITEMS.length;
            return (
              <div
                key={item}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                style={{ transform: `rotate(${angle}deg) translateY(-190px)` }}
              >
                <motion.div
                  className="bg-[#111111] border border-[#C9A227]/30 text-white text-[10px] px-2 py-0.5 rounded-full font-mono whitespace-nowrap shadow-[0_0_10px_rgba(0,0,0,0.5)]"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                  style={{ transformOrigin: "center center" }}
                >
                  {item}
                </motion.div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}
