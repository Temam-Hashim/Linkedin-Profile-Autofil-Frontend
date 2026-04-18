import { motion } from "framer-motion";
import type { UserDto } from "@/types/profile";

type Props = {
  user: UserDto;
  headline: string;
};

export function ProfileCard({ user, headline }: Props) {
  return (
    <motion.div
      layout
      className="relative overflow-hidden rounded-3xl bg-linear-to-br from-jp-blue via-jp-blue-700 to-jp-orange-500 p-px shadow-2xl shadow-jp-blue/20 dark:shadow-black/40"
    >
      <div className="rounded-[calc(1.5rem-1px)] bg-white/97 p-6 backdrop-blur-sm dark:bg-zinc-950/92">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <motion.div
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 220, damping: 18 }}
            className="relative"
          >
            {user.avatar ? (
              <img
                src={user.avatar}
                alt=""
                className="size-20 rounded-2xl object-cover ring-4 ring-white/80 shadow-md dark:ring-zinc-800/80"
              />
            ) : (
              <div className="flex size-20 items-center justify-center rounded-2xl bg-jp-blue-50 text-xl font-bold text-jp-blue-800 dark:bg-jp-blue-900/40 dark:text-jp-blue-100">
                {user.name.slice(0, 1).toUpperCase()}
              </div>
            )}
          </motion.div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold uppercase tracking-widest text-jp-blue dark:text-jp-orange">
              LinkedIn · Job Portal
            </p>
            <h2 className="truncate text-2xl font-bold text-zinc-900 dark:text-white">{user.name}</h2>
            <p className="mt-1 line-clamp-2 text-sm text-zinc-600 dark:text-zinc-300">
              {headline.trim() || "Add a short headline to stand out."}
            </p>
            {user.email ? (
              <p className="mt-2 truncate text-xs text-zinc-500 dark:text-zinc-400">{user.email}</p>
            ) : null}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
