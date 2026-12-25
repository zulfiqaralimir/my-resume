import type { Metadata } from "next";
import UsFlag from "../components/UsFlag";

export const metadata: Metadata = { title: "USA Voyage | Zulfiqar Ali Mir" };

export default function UsaVoyagePage() {
  return (
    <section className="max-w-4xl mx-auto px-4 py-16 text-center">
      <h1 className="font-display font-bold text-4xl text-navy-700">
        USA Voyage
        <UsFlag />
      </h1>
      <p className="mt-4 text-gray-600">My plan to go to the USA. Details coming soon.</p>
      <footer className="mt-16 border-t border-gray-200 pt-6 text-sm">
        <a
          href="https://claude.ai/chat/b8391721-4e5d-3a48-a3af-1a47ec520d03"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-navy-700 underline hover:text-navy-500"
        >
          Material Preparation Link
        </a>
      </footer>
    </section>
  );
}
