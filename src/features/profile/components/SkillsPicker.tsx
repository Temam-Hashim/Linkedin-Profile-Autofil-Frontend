import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { clsx } from "clsx";
import { SUGGESTED_SKILLS } from "@/data/suggestedSkills";
import { inputFieldClassName } from "@/lib/formClasses";

const MAX_DROPDOWN = 60;

type Props = {
  value: string[];
  onChange: (skills: string[]) => void;
};

function skillKey(s: string): string {
  return s.trim().toLowerCase();
}

function hasSkill(list: string[], candidate: string): boolean {
  const k = skillKey(candidate);
  return list.some((x) => skillKey(x) === k);
}

type ListItem = { key: string; text: string; isCustom: boolean };

export function SkillsPicker({ value, onChange }: Props) {
  const id = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [highlight, setHighlight] = useState(0);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const pool = SUGGESTED_SKILLS.filter((s) => !hasSkill(value, s));
    if (!q) return pool.slice(0, MAX_DROPDOWN);
    return pool.filter((s) => s.toLowerCase().includes(q)).slice(0, MAX_DROPDOWN);
  }, [query, value]);

  const modalFiltered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const pool = SUGGESTED_SKILLS.filter((s) => !hasSkill(value, s));
    if (!q) return pool;
    return pool.filter((s) => s.toLowerCase().includes(q));
  }, [query, value]);

  const canAddCustom =
    query.trim().length > 0 &&
    !hasSkill(value, query.trim()) &&
    !SUGGESTED_SKILLS.some((s) => skillKey(s) === skillKey(query.trim()));

  const listItems: ListItem[] = useMemo(() => {
    const rows: ListItem[] = filtered.map((text) => ({
      key: text,
      text,
      isCustom: false,
    }));
    if (canAddCustom) {
      rows.push({
        key: `custom:${query.trim()}`,
        text: query.trim(),
        isCustom: true,
      });
    }
    return rows;
  }, [filtered, canAddCustom, query]);

  const addSkill = useCallback(
    (raw: string) => {
      const s = raw.trim();
      if (!s) return;
      if (hasSkill(value, s)) return;
      onChange([...value, s]);
      setQuery("");
      setHighlight(0);
    },
    [onChange, value],
  );

  const removeAt = useCallback(
    (index: number) => {
      onChange(value.filter((_, i) => i !== index));
    },
    [onChange, value],
  );

  useEffect(() => {
    setHighlight(0);
  }, [query, open, modalOpen, listItems.length]);

  useEffect(() => {
    function onDoc(e: MouseEvent) {
      if (!rootRef.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  useEffect(() => {
    if (!open) return;
    const el = listRef.current?.querySelector(`[data-idx="${highlight}"]`);
    el?.scrollIntoView({ block: "nearest" });
  }, [highlight, open, listItems.length]);

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") {
      setOpen(false);
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!open) setOpen(true);
      if (listItems.length === 0) return;
      setHighlight((h) => Math.min(h + 1, listItems.length - 1));
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlight((h) => Math.max(h - 1, 0));
      return;
    }
    if (e.key === "Enter") {
      e.preventDefault();
      if (open && listItems.length > 0) {
        const pick = listItems[highlight];
        if (pick) addSkill(pick.text);
        return;
      }
      if (query.trim()) {
        addSkill(query.trim());
      }
      return;
    }
    if (e.key === "Backspace" && query === "" && value.length > 0) {
      removeAt(value.length - 1);
    }
  };

  const showDropdown = open && (listItems.length > 0 || (query.trim().length > 0 && !listItems.length));

  return (
    <div ref={rootRef} className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <AnimatePresence initial={false}>
          {value.map((skill, index) => (
            <motion.button
              key={`${skill}-${index}`}
              type="button"
              layout
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              onClick={() => removeAt(index)}
              className={clsx(
                "group inline-flex max-w-full items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium transition",
                "border-jp-blue/25 bg-jp-blue/10 text-jp-blue-900",
                "hover:border-jp-orange/40 hover:bg-jp-orange/10 hover:text-zinc-900",
                "dark:border-jp-orange/30 dark:bg-jp-orange/15 dark:text-jp-orange-50",
                "dark:hover:border-jp-orange/50 dark:hover:bg-jp-orange/30 dark:hover:text-jp-orange-50",
              )}
            >
              <span className="truncate">{skill}</span>
              <span
                className="text-zinc-500 group-hover:text-zinc-800 dark:text-zinc-300 dark:group-hover:text-white"
                aria-hidden
              >
                ×
              </span>
              <span className="sr-only">Remove {skill}</span>
            </motion.button>
          ))}
        </AnimatePresence>
      </div>

      <div className="relative">
        <label htmlFor={`${id}-skill-input`} className="sr-only">
          Search and add skills
        </label>
        <input
          id={`${id}-skill-input`}
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
          placeholder="Search skills or type your own…"
          autoComplete="off"
          role="combobox"
          aria-expanded={Boolean(showDropdown)}
          aria-controls={`${id}-skill-listbox`}
          aria-autocomplete="list"
          className={clsx(inputFieldClassName, "pr-[4.5rem]")}
        />
        <div className="pointer-events-none absolute inset-y-0 right-2 flex items-center">
          <button
            type="button"
            tabIndex={-1}
            onMouseDown={(e) => {
              e.preventDefault();
              setModalOpen(true);
              setOpen(false);
            }}
            className="pointer-events-auto rounded-lg px-2 py-1 text-[11px] font-semibold text-jp-blue hover:bg-jp-blue/10 hover:text-jp-blue-700 dark:text-jp-orange dark:hover:bg-jp-orange/25 dark:hover:text-jp-orange-100"
          >
            Catalog
          </button>
        </div>

        <AnimatePresence>
          {showDropdown ? (
            <motion.ul
              id={`${id}-skill-listbox`}
              ref={listRef}
              role="listbox"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.15 }}
              className={clsx(
                "absolute z-40 mt-2 max-h-60 w-full overflow-auto rounded-2xl border border-zinc-200/90 bg-white py-1 shadow-xl",
                "dark:border-zinc-700 dark:bg-zinc-900",
              )}
            >
              {listItems.length === 0 && query.trim() ? (
                <li className="px-3 py-2 text-sm text-zinc-500 dark:text-zinc-400">
                  No catalog matches — press Enter to add “{query.trim()}”.
                </li>
              ) : null}
              {listItems.map((row, idx) => (
                <li key={row.key} role="presentation">
                  <button
                    type="button"
                    role="option"
                    data-idx={idx}
                    aria-selected={idx === highlight}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => addSkill(row.text)}
                    className={clsx(
                      "flex w-full px-3 py-2 text-left text-sm transition",
                      idx === highlight
                        ? "bg-jp-blue/15 text-jp-blue-900 dark:bg-jp-orange/25 dark:text-white"
                        : "text-zinc-800 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-700/90 dark:hover:text-white",
                    )}
                  >
                    {row.isCustom ? `Add “${row.text}” as custom skill` : row.text}
                  </button>
                </li>
              ))}
            </motion.ul>
          ) : null}
        </AnimatePresence>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-400">
        <span>
          {value.length} skill{value.length === 1 ? "" : "s"} selected
          {query.trim() && !hasSkill(value, query.trim()) ? " · Enter adds your text if it is not in the list" : ""}
        </span>
        {query.trim() && !hasSkill(value, query.trim()) ? (
          <button
            type="button"
            onClick={() => addSkill(query.trim())}
            className="font-semibold text-jp-blue hover:underline dark:text-jp-orange"
          >
            Add “{query.trim()}”
          </button>
        ) : null}
      </div>

      {modalOpen
        ? createPortal(
            <div
              className="fixed inset-0 z-[100] flex items-end justify-center bg-black/50 p-0 sm:items-center sm:p-4"
              role="dialog"
              aria-modal="true"
              aria-labelledby={`${id}-catalog-title`}
              onMouseDown={() => setModalOpen(false)}
            >
              <div
                className="flex max-h-[min(85vh,720px)] w-full max-w-lg flex-col rounded-t-3xl bg-white shadow-2xl dark:bg-zinc-900 sm:rounded-3xl"
                onMouseDown={(e) => e.stopPropagation()}
              >
                <div className="border-b border-zinc-200 px-4 py-3 dark:border-zinc-800">
                  <h3 id={`${id}-catalog-title`} className="text-base font-bold text-zinc-900 dark:text-white">
                    Skill catalog
                  </h3>
                  <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                    Tap to add. Use the field above for anything not listed.
                  </p>
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Filter catalog…"
                    className={clsx(inputFieldClassName, "mt-3")}
                    autoFocus
                  />
                </div>
                <ul className="min-h-0 flex-1 overflow-y-auto px-2 py-2">
                  {modalFiltered.map((s) => (
                    <li key={s}>
                      <button
                        type="button"
                        onClick={() => {
                          addSkill(s);
                          setModalOpen(false);
                          inputRef.current?.focus();
                        }}
                        className="w-full rounded-xl px-3 py-2 text-left text-sm text-zinc-800 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-700/90 dark:hover:text-white"
                      >
                        {s}
                      </button>
                    </li>
                  ))}
                  {modalFiltered.length === 0 ? (
                    <li className="px-3 py-6 text-center text-sm text-zinc-500 dark:text-zinc-400">
                      No matches. Close and type a custom skill.
                    </li>
                  ) : null}
                </ul>
                <div className="border-t border-zinc-200 p-3 dark:border-zinc-800">
                  <button
                    type="button"
                    className="w-full rounded-xl bg-zinc-100 py-2.5 text-sm font-semibold text-zinc-800 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700"
                    onClick={() => setModalOpen(false)}
                  >
                    Done
                  </button>
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}
