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
  { key: "scholar", label: "Google Scholar" },
  { key: "area", label: "Research Area" },
] as const;

type Key = (typeof fields)[number]["key"];
type Professor = Record<Key, string> & { id: number };

const STORAGE_KEY = "usa-voyage-professors";
const empty: Record<Key, string> = { name: "", email: "", university: "", department: "", personal: "", research: "", linkedin: "", scholar: "", area: "" };
// Shown to every visitor. Rows added through the form stay in that browser.
const listed: Professor[] = [
  {
    id: -1,
    name: "Michael Saunders",
    email: "saunders@stanford.edu",
    university: "Stanford University",
    department: "Management Science and Engineering (Professor, Research, Emeritus)",
    personal: "https://saunders.people.stanford.edu/",
    research: "https://stanford.edu/group/SOL",
    linkedin: "https://www.linkedin.com/in/michael-saunders-8738185/",
    scholar: "https://scholar.google.com/citations?user=oPDVmsgAAAAJ&hl=en",
    area: "Large-scale constrained optimization and systems of equations",
  },
];

const th = "border border-gray-200 px-2 py-2 font-semibold";
// Below lg each row stacks as a card, with data-label naming each value.
const td = "flex gap-3 px-3 py-1 break-words before:w-24 before:shrink-0 before:font-semibold before:text-navy-700 before:content-[attr(data-label)] lg:table-cell lg:border lg:border-gray-200 lg:px-2 lg:py-2 lg:align-top lg:before:content-none";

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
      <a href="https://claude.ai/chat/54a7d5d3-7788-3a63-be53-64929550c3d9" target="_blank" rel="noopener noreferrer" className="mb-4 inline-block rounded-lg bg-[#d4a73a] px-5 py-2.5 text-sm font-semibold text-navy-900 transition hover:bg-[#f2d27a]">
        PhD Preparation Link 01
      </a>
      <div>
        <table className="block w-full border-collapse text-left text-sm lg:table">
          <thead className="hidden bg-navy-50 text-navy-700 lg:table-header-group">
            <tr>
              <th scope="col" rowSpan={2} className={th}>Professor Name</th>
              <th scope="col" rowSpan={2} className={th}>Email</th>
              <th scope="col" rowSpan={2} className={th}>University</th>
              <th scope="col" rowSpan={2} className={th}>Department</th>
              <th scope="colgroup" colSpan={4} className={th + " text-center"}>Websites</th>
              <th scope="col" rowSpan={2} className={th}>Research Area</th>
              <th scope="col" rowSpan={2} className={th}><span className="sr-only">Actions</span></th>
            </tr>
            <tr>
              <th scope="col" className={th}>Personal</th>
              <th scope="col" className={th}>Research</th>
              <th scope="col" className={th}>LinkedIn</th>
              <th scope="col" className={th}>Scholar</th>
            </tr>
          </thead>
          <tbody className="block text-gray-800 lg:table-row-group">
            {[...listed, ...rows].map((r) => (
              <tr key={r.id} className="mb-3 block rounded-lg border border-gray-200 py-2 lg:table-row">
                <th scope="row" data-label="Name" className={td + " font-semibold"}>{r.name}</th>
                <td data-label="Email" className={td}>
                  {r.email ? <a href={`mailto:${r.email}`} className="min-w-0 break-all text-navy-700 underline lg:break-normal">{r.email}</a> : <span className="text-gray-400">—</span>}
                </td>
                <td data-label="University" className={td}>{r.university}</td>
                <td data-label="Department" className={td}>{r.department}</td>
                <td data-label="Personal" className={td}><SiteLink url={r.personal} label={`Personal website of ${r.name}`} /></td>
                <td data-label="Research" className={td}><SiteLink url={r.research} label={`Research website of ${r.name}`} /></td>
                <td data-label="LinkedIn" className={td}><SiteLink url={r.linkedin} label={`LinkedIn of ${r.name}`} /></td>
                <td data-label="Scholar" className={td}><SiteLink url={r.scholar ?? ""} label={`Google Scholar of ${r.name}`} /></td>
                <td data-label="Area" className={td}>{r.area}</td>
                <td data-label="" className={td}>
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
