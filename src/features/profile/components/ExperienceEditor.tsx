import { motion, AnimatePresence } from "framer-motion";
import type { ExperienceItem } from "@/types/profile";
import { Button } from "@/components/ui/Button";
import { inputClassName, textareaClassName } from "@/lib/formClasses";

type Props = {
  items: ExperienceItem[];
  onChange: (items: ExperienceItem[]) => void;
};

export function ExperienceEditor({ items, onChange }: Props) {
  const update = (index: number, patch: Partial<ExperienceItem>) => {
    const next = items.map((it, i) => (i === index ? { ...it, ...patch } : it));
    onChange(next);
  };

  const add = () => {
    onChange([
      ...items,
      { title: "", company: "", startDate: "", endDate: "", description: "" },
    ]);
  };

  const remove = (index: number) => {
    onChange(items.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <label className="text-sm font-semibold text-zinc-800 dark:text-zinc-100">Experience</label>
        <Button type="button" variant="ghost" className="text-sm" onClick={add}>
          Add role
        </Button>
      </div>

      <div className="space-y-3">
        <AnimatePresence initial={false}>
          {items.map((item, index) => (
            <motion.div
              key={index}
              layout
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="rounded-2xl border border-zinc-200/90 bg-white/80 p-4 shadow-sm dark:border-zinc-700/90 dark:bg-zinc-900/50"
            >
              <div className="grid gap-3 sm:grid-cols-2">
                <Field
                  label="Title"
                  value={item.title}
                  onChange={(v) => update(index, { title: v })}
                />
                <Field
                  label="Company"
                  value={item.company}
                  onChange={(v) => update(index, { company: v })}
                />
                <Field
                  label="Start"
                  value={item.startDate ?? ""}
                  onChange={(v) => update(index, { startDate: v })}
                  placeholder="2022-01"
                />
                <Field
                  label="End"
                  value={item.endDate ?? ""}
                  onChange={(v) => update(index, { endDate: v })}
                  placeholder="Present"
                />
              </div>
              <div className="mt-3">
                <label className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  Description
                </label>
                <textarea
                  value={item.description ?? ""}
                  onChange={(e) => update(index, { description: e.target.value })}
                  rows={3}
                  className={textareaClassName}
                />
              </div>
              <div className="mt-3 flex justify-end">
                <Button type="button" variant="danger" className="text-xs" onClick={() => remove(index)}>
                  Remove
                </Button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="text-xs font-medium text-zinc-500 dark:text-zinc-400">{label}</label>
      <input
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className={inputClassName}
      />
    </div>
  );
}
