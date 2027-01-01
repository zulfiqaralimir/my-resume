"use client";

import { useEffect, useState, type FormEvent } from "react";

const fields = [
  { key: "name", label: "Professor Name" },
  { key: "email", label: "Email" },
  { key: "university", label: "University" },
  { key: "department", label: "Department" },
  { key: "personal", label: "Personal website" },
  { key: "research", label: "Research website" },
  { key: "linkedin", label: "LinkedIn" },
  { key: "area", label: "Research Area" },
] as const;

type Key = (typeof fields)[number]["key"];
type Professor = Record<Key, string> & { id: number };

const STORAGE_KEY = "usa-voyage-professors";
const empty: Record<Key, string> = { name: "", email: "", university: "", department: "", personal: "", research: "", linkedin: "", area: "" };
// Shown to every visitor. Rows added through the form stay in that browser.
const listed: Professor[] = [
  {
    id: -1,
    name: "Michael Saunders",
    email: "saunders@stanford.edu",
    university: "Stanford University",
    department: "Management Science and Engineering (Professor, Research, Emeritus)",
    personal: "https://web.stanford.edu/~saunders/",
    research: "https://stanford.edu/group/SOL",
    linkedin: "",
    area: "Large-scale constrained optimization and systems of equations",
  },
];

const th = "border border-gray-200 px-3 py-2 font-semibold";
const td = "border border-gray-200 px-3 py-2 align-top break-words";

// Always http(s), so a typed "javascript:" address cannot run.
const href = (url: string) => (/^https?:\/\//i.test(url) ? url : `https://${url}`);

function SiteLink({ url, label }: { url: string; label: string }) {
  if (!url) return <span className="text-gray-400">—</span>;
  return (
    <a href={href(url)} target="_blank" rel="noopener noreferrer" aria-label={label} className="font-semibold text-navy-700 underline">
      Open
    </a>
  );
}

export default function ProfessorTable() {
  const [rows, setRows] = useState<Professor[]>([]);
  const [draft, setDraft] = useState(empty);
  const [editing, setEditing] = useState<number | null>(null);

  // Read after mount: the server has no localStorage.
  useEffect(() => {
    try {
      setRows(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]"));
    } catch {
      // Storage blocked or corrupt: start empty.
    }
  }, []);

  function update(next: Professor[]) {
    setRows(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Storage blocked: the table lasts until the page is closed.
    }
  }

  function reset() {
    setDraft(empty);
    setEditing(null);
  }

  function save(e: FormEvent) {
    e.preventDefault();
    const clean = { ...empty };
    for (const f of fields) clean[f.key] = draft[f.key].trim();
    if (!clean.name) return;
    update(editing === null ? [...rows, { ...clean, id: Date.now() }] : rows.map((r) => (r.id === editing ? { ...clean, id: r.id } : r)));
    reset();
  }

  return (
    <div className="mt-4">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[58rem] border-collapse text-left text-sm">
          <thead className="bg-navy-50 text-navy-700">
            <tr>
              <th scope="col" rowSpan={2} className={th}>Professor Name</th>
              <th scope="col" rowSpan={2} className={th}>Email</th>
              <th scope="col" rowSpan={2} className={th}>University</th>
              <th scope="col" rowSpan={2} className={th}>Department</th>
              <th scope="colgroup" colSpan={3} className={th + " text-center"}>Websites</th>
              <th scope="col" rowSpan={2} className={th}>Research Area</th>
              <th scope="col" rowSpan={2} className={th}><span className="sr-only">Actions</span></th>
            </tr>
            <tr>
              <th scope="col" className={th}>Personal</th>
              <th scope="col" className={th}>Research</th>
              <th scope="col" className={th}>LinkedIn</th>
            </tr>
          </thead>
          <tbody className="text-gray-800">
            {[...listed, ...rows].map((r) => (
              <tr key={r.id}>
                <th scope="row" className={td + " font-semibold"}>{r.name}</th>
                <td className={td}>
                  {r.email ? <a href={`mailto:${r.email}`} className="text-navy-700 underline">{r.email}</a> : <span className="text-gray-400">—</span>}
                </td>
                <td className={td}>{r.university}</td>
                <td className={td}>{r.department}</td>
                <td className={td}><SiteLink url={r.personal} label={`Personal website of ${r.name}`} /></td>
                <td className={td}><SiteLink url={r.research} label={`Research website of ${r.name}`} /></td>
                <td className={td}><SiteLink url={r.linkedin} label={`LinkedIn of ${r.name}`} /></td>
                <td className={td}>{r.area}</td>
                <td className={td + " whitespace-nowrap"}>
                  {r.id > 0 && (
                    <>
                      <button type="button" aria-label={`Edit ${r.name}`} onClick={() => { setEditing(r.id); setDraft(r); }} className="text-gray-500 hover:text-navy-700">Edit</button>
                      <button
                        type="button"
                        aria-label={`Delete ${r.name}`}
                        onClick={() => {
                          if (!window.confirm(`Delete ${r.name}?`)) return;
                          update(rows.filter((x) => x.id !== r.id));
                          if (editing === r.id) reset();
                        }}
                        className="ml-3 text-gray-500 hover:text-red-600"
                      >
                        Delete
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <form onSubmit={save} className="mt-5 grid gap-2 sm:grid-cols-2">
        {fields.map((f) => (
          <input
            key={f.key}
            value={draft[f.key]}
            onChange={(e) => setDraft({ ...draft, [f.key]: e.target.value })}
            required={f.key === "name"}
            aria-label={f.label}
            placeholder={f.label}
            className={"min-w-0 rounded-lg border border-gray-300 px-3 py-2 text-sm " + (f.key === "area" ? "sm:col-span-2" : "")}
          />
        ))}
        <div className="flex justify-center gap-2 sm:col-span-2">
          <button type="submit" className="rounded-lg bg-navy-700 px-5 py-2 text-sm font-semibold text-white">{editing === null ? "Add professor" : "Save changes"}</button>
          {editing !== null && (
            <button type="button" onClick={reset} className="rounded-lg border border-gray-300 px-5 py-2 text-sm font-semibold text-gray-700">Cancel</button>
          )}
        </div>
      </form>
      <p className="mt-4 text-xs text-gray-500">Professors you add are saved in this browser only.</p>
    </div>
  );
}
