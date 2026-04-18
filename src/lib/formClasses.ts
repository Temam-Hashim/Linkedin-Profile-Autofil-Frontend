/** Shared field styles (no outer margin — add mt-* on the control as needed). */
export const inputFieldClassName =
  "w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 shadow-sm outline-none transition " +
  "focus:border-jp-blue focus:ring-2 focus:ring-jp-blue/25 dark:border-zinc-700 dark:bg-zinc-900/80 dark:text-zinc-100 " +
  "placeholder:text-zinc-400 dark:placeholder:text-zinc-500";

export const inputClassName = `mt-1 ${inputFieldClassName}`;

export const textareaClassName = `${inputFieldClassName} mt-1 py-2.5`;
