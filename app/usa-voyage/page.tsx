import type { Metadata } from "next";
import UsFlag from "../components/UsFlag";
import VoyageTabs from "./VoyageTabs";

export const metadata: Metadata = { title: "USA Voyage | Zulfiqar Ali Mir" };

export default function UsaVoyagePage() {
  return (
    <section className="max-w-4xl mx-auto px-4 py-16 text-center">
      <h1 className="font-display font-bold text-4xl text-navy-700">
        USA Voyage
        <UsFlag />
      </h1>
      <p className="mt-4 text-gray-600">My plan to go to the USA.</p>
      <VoyageTabs />
      <footer className="mt-16 rounded-3xl bg-gradient-to-br from-navy-800 to-navy-700 px-6 py-8 text-left text-white ring-1 ring-[#d4a73a]/40">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-xl font-bold text-[#f2d27a]">Zulfiqar Ali Mir</p>
            <p className="mt-1 text-sm text-navy-100">USA Voyage</p>
          </div>
          <a
            href="https://claude.ai/chat/b8391721-4e5d-3a48-a3af-1a47ec520d03"
            target="_blank"
            rel="noopener noreferrer"
            className="self-start rounded-lg bg-[#d4a73a] px-5 py-2.5 text-sm font-semibold text-navy-900 transition hover:bg-[#f2d27a] sm:self-auto"
          >
            Material Preparation Link
          </a>
        </div>
        <div className="mt-6 flex flex-col gap-3 border-t border-white/15 pt-4 text-sm text-navy-100 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Zulfiqar Ali Mir</p>
          <div className="flex gap-5">
            <a href="mailto:manager.equity.finance@gmail.com" className="hover:text-[#f2d27a]">Email</a>
            <a href="https://www.linkedin.com/in/zulfiqar-ali-mir/" target="_blank" rel="noopener noreferrer" className="hover:text-[#f2d27a]">LinkedIn</a>
            <a href="https://github.com/zulfiqaralimir" target="_blank" rel="noopener noreferrer" className="hover:text-[#f2d27a]">GitHub</a>
          </div>
        </div>
      </footer>
    </section>
  );
}
