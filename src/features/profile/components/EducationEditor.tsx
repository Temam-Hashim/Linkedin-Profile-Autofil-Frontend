import { motion, AnimatePresence } from "framer-motion";
import type { EducationItem } from "@/types/profile";
import { Button } from "@/components/ui/Button";
import { inputClassName, textareaClassName } from "@/lib/formClasses";

type Props = {
  items: EducationItem[];
  onChange: (items: EducationItem[]) => void;
};

export function EducationEditor({ items, onChange }: Props) {
  const update = (index: number, patch: Partial<EducationItem>) => {
    const next = items.map((it, i) => (i === index ? { ...it, ...patch } : it));
    onChange(next);
  };

  const add = () => {
    onChange([
      ...items,
      {
        school: "",
        degree: "",
        fieldOfStudy: "",
        startDate: "",
        endDate: "",
        description: "",
      },
    ]);
  };

  const remove = (index: number) => {
    onChange(items.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <label className="text-sm font-semibold text-zinc-800 dark:text-zinc-100">Education</label>
        <Button type="button" variant="ghost" className="text-sm" onClick={add}>
          Add school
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
                  label="School"
                  value={item.school}
                  onChange={(v) => update(index, { school: v })}
                />
                <Field
                  label="Degree"
                  value={item.degree}
                  onChange={(v) => update(index, { degree: v })}
                />
                <Field
                  label="Field of study"
                  value={item.fieldOfStudy ?? ""}
                  onChange={(v) => update(index, { fieldOfStudy: v })}
                  placeholder="e.g. Computer Science"
                />
                <Field
                  label="Start"
                  value={item.startDate ?? ""}
                  onChange={(v) => update(index, { startDate: v })}
                  placeholder="2018-09"
                />
                <Field
                  label="End"
                  value={item.endDate ?? ""}
                  onChange={(v) => update(index, { endDate: v })}
                  placeholder="2022-06"
                />
              </div>
              <div className="mt-3">
                <label className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Notes</label>
                <textarea
                  value={item.description ?? ""}
                  onChange={(e) => update(index, { description: e.target.value })}
                  rows={2}
                  placeholder="Honors, coursework, GPA (optional)"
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
