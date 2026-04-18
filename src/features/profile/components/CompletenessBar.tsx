import { motion } from "framer-motion";

type Props = {
  value: number;
};

export function CompletenessBar({ value }: Props) {
  const safe = Math.max(0, Math.min(100, value));
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs font-semibold text-zinc-600 dark:text-zinc-300">
        <span>Profile completeness</span>
        <span>{safe}%</span>
      </div>
      <div className="h-2.5 overflow-hidden rounded-full bg-zinc-200/90 dark:bg-zinc-800/80">
        <motion.div
          className="h-full rounded-full bg-linear-to-r from-jp-blue to-jp-orange-500"
          initial={{ width: 0 }}
          animate={{ width: `${safe}%` }}
          transition={{ type: "spring", stiffness: 120, damping: 18 }}
        />
      </div>
    </div>
  );
}
