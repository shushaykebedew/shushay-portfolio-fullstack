import { motion } from "framer-motion";
import ProficiencyBadge from "./ProficiencyBadge";

function ProgressBar({ level, skillIndex }) {
  return (
    <div className="relative w-full">
      <div className="w-full h-2 2xl:h-2.5 rounded-full overflow-hidden bg-slate-200 dark:bg-slate-800/80 p-0.5 border border-slate-300/60 dark:border-slate-700/50">
        <motion.div
          className="h-full rounded-full bg-blue-600"
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.85, ease: [0.4, 0, 0.2, 1], delay: skillIndex * 0.035 }}
        >
        </motion.div>
      </div>
    </div>
  );
}

export function SkillRowColored({ tab, name, level, proficiency, skillIndex }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35, ease: "easeOut", delay: skillIndex * 0.03 }}
      className="group p-2.5 sm:p-3 rounded-2xl hover:bg-slate-100 dark:hover:bg-slate-800/50 transition-colors border border-transparent hover:border-cyan-500/20"
    >
      <div className="flex items-center justify-between mb-2 gap-2 flex-wrap sm:flex-nowrap">
        <div className="flex items-center gap-2.5 flex-wrap min-w-0">
          <span className="text-xs sm:text-sm 2xl:text-base font-extrabold text-slate-800 dark:text-slate-200 group-hover:text-cyan-700 dark:group-hover:text-cyan-400 transition-colors truncate">
            {name}
          </span>
          <ProficiencyBadge proficiency={proficiency} />
        </div>
        <span className="text-[11px] sm:text-xs 2xl:text-sm font-mono font-black text-cyan-700 dark:text-cyan-400 flex-shrink-0 ml-auto">
          {level}%
        </span>
      </div>

      <ProgressBar level={level} skillIndex={skillIndex} />
    </motion.div>
  );
}
