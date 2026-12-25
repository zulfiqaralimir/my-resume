"use client";

import { useEffect, useState, type FormEvent } from "react";

type Item = { id: number; text: string; done: boolean };
type Lists = Record<string, Item[]>;

const STORAGE_KEY = "usa-voyage-todos";

export default function TodoLists({ categories }: { categories: string[] }) {
  const [active, setActive] = useState(categories[0]);
  const [lists, setLists] = useState<Lists>({});
  const [text, setText] = useState("");
  const items = lists[active] ?? [];

  // Read after mount: the server has no localStorage.
  useEffect(() => {
    try {
      setLists(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}"));
    } catch {
      // Storage blocked or corrupt: start empty.
    }
  }, []);

  function update(next: Item[]) {
    const all = { ...lists, [active]: next };
    setLists(all);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
    } catch {
      // Storage blocked: the list lasts until the page is closed.
    }
  }

  function add(e: FormEvent) {
    e.preventDefault();
    if (!text.trim()) return;
    update([...items, { id: Date.now(), text: text.trim(), done: false }]);
    setText("");
  }

  return (
    <div className="mt-4">
      <div role="group" aria-label="To-Do category" className="flex flex-wrap justify-center gap-2">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={active === c}
            onClick={() => setActive(c)}
            className={"rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors " + (active === c ? "border-[#d4a73a] bg-[#d4a73a] text-navy-900" : "border-navy-100 text-navy-700 hover:bg-navy-50")}
          >
            {c}
          </button>
        ))}
      </div>

      <form onSubmit={add} className="mt-5 flex gap-2">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          aria-label={`New to-do for ${active}`}
          placeholder={`Add a to-do for ${active}…`}
          className="min-w-0 flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm"
        />
        <button type="submit" className="rounded-lg bg-navy-700 px-5 py-2 text-sm font-semibold text-white">Add</button>
      </form>

      {items.length === 0 ? (
        <p className="mt-4 text-gray-600">No to-dos yet.</p>
      ) : (
        <ul className="mt-4 divide-y divide-gray-100 text-left">
          {items.map((item) => (
            <li key={item.id} className="flex items-start gap-3 py-2.5">
              <label className="flex min-w-0 flex-1 cursor-pointer items-start gap-3">
                <input
                  type="checkbox"
                  checked={item.done}
                  onChange={() => update(items.map((i) => (i.id === item.id ? { ...i, done: !i.done } : i)))}
                  className="mt-1 h-4 w-4 shrink-0"
                />
                <span className={"break-words " + (item.done ? "text-gray-400 line-through" : "text-gray-800")}>{item.text}</span>
              </label>
              <button type="button" aria-label={`Delete ${item.text}`} onClick={() => update(items.filter((i) => i.id !== item.id))} className="text-sm text-gray-400 hover:text-red-600">
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
      <p className="mt-4 text-xs text-gray-500">Saved in this browser only.</p>
    </div>
  );
}
