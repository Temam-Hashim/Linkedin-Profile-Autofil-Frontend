import { clsx } from "clsx";

type Props = {
  className?: string;
};

export function Skeleton({ className }: Props) {
  return (
    <div
      className={clsx(
        "animate-pulse rounded-xl bg-zinc-200/80 dark:bg-zinc-800/80",
        className,
      )}
    />
  );
}
