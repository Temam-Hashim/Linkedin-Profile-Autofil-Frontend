import { clsx } from "clsx";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "ghost" | "danger";

const variants: Record<Variant, string> = {
  primary:
    "bg-jp-blue text-white shadow-md shadow-jp-blue/20 hover:bg-jp-blue-700 focus-visible:ring-jp-blue/35 dark:shadow-black/30",
  ghost:
    "bg-white/90 text-zinc-800 ring-1 ring-zinc-200/90 hover:bg-white hover:text-zinc-900 " +
    "dark:bg-zinc-900/80 dark:text-zinc-100 dark:ring-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-50",
  danger: "bg-red-600 text-white hover:bg-red-700 focus-visible:ring-red-500/40",
};

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  loading?: boolean;
  leftIcon?: ReactNode;
};

export function Button({
  className,
  variant = "primary",
  loading,
  disabled,
  leftIcon,
  children,
  ...rest
}: Props) {
  return (
    <button
      type="button"
      className={clsx(
        "inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-white disabled:cursor-not-allowed disabled:opacity-60 dark:focus-visible:ring-offset-zinc-950",
        variants[variant],
        className,
      )}
      disabled={disabled || loading}
      {...rest}
    >
      {loading ? (
        <span className="inline-block size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
      ) : (
        leftIcon
      )}
      {children}
    </button>
  );
}
