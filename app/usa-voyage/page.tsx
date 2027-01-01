import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import UsMap from "./UsMap";
import UsFlag from "../components/UsFlag";
import VoyageTabs from "./VoyageTabs";

export const metadata: Metadata = { title: "USA Voyage | Zulfiqar Ali Mir" };

const materialLink = "https://claude.ai/chat/b8391721-4e5d-3a48-a3af-1a47ec520d03";

const columns = [
  {
    title: "Explore",
    links: [
      { href: "/", label: "Home" },
      { href: "/education", label: "Education" },
      { href: "/experience", label: "Experience" },
      { href: "/projects", label: "Projects" },
    ],
  },
  {
    title: "Profile",
    links: [
      { href: "/skills", label: "Skills" },
      { href: "/courses", label: "Certifications" },
      { href: "/publications", label: "Publications" },
      { href: "/resume", label: "Resume" },
    ],
  },
  {
    title: "Contact",
    links: [
      { href: "mailto:manager.equity.finance@gmail.com", label: "Email" },
      { href: "https://www.linkedin.com/in/zulfiqar-ali-mir/", label: "LinkedIn" },
      { href: "https://github.com/zulfiqaralimir", label: "GitHub" },
    ],
  },
];

export default function UsaVoyagePage() {
  return (
    <>
    <section className="relative -mx-6 -mt-6 overflow-hidden lg:flex lg:h-[calc(100svh-62px)] lg:min-h-[30rem] lg:flex-col bg-gradient-to-br from-navy-900 via-navy-800 to-navy-700 text-white">
      <div aria-hidden="true" className="h-2 shrink-0 bg-[repeating-linear-gradient(90deg,#b22234_0_48px,#fff_48px_96px)]" />
      <div className="mx-auto grid max-w-[100rem] items-center gap-x-6 gap-y-10 px-6 pt-14 lg:pr-[7.5rem] lg:min-h-0 lg:w-full lg:flex-1 lg:grid-cols-[minmax(340px,1fr)_130px_1.6fr] lg:grid-rows-[minmax(0,1fr)] lg:pt-5 xl:grid-cols-[minmax(400px,1fr)_190px_2fr]">
        <div className="text-center lg:text-left">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#f2d27a]">★ Destination America ★</p>
          <h1 className="mt-4 font-display text-5xl font-bold text-white sm:text-6xl lg:text-5xl xl:text-6xl">
            USA Voyage
            <UsFlag />
          </h1>
          <p className="mt-4 text-lg text-navy-100">My plan to go to the USA.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
            <a href="#plan" className="rounded-lg bg-[#d4a73a] px-5 py-2.5 text-sm font-semibold text-navy-900 transition hover:bg-[#f2d27a]">Explore the Plan</a>
            <a href={materialLink} target="_blank" rel="noopener noreferrer" className="rounded-lg border border-white/40 px-5 py-2.5 text-sm font-semibold transition hover:border-[#f2d27a] hover:text-[#f2d27a]">Material Preparation Link</a>
          </div>
        </div>
        <div className="lg:order-3 lg:h-full lg:min-h-0 lg:pb-5">
          <UsMap />
        </div>
        <Image src="/statue-of-liberty.webp" alt="Statue of Liberty" width={298} height={855} priority className="pointer-events-none h-96 w-auto justify-self-center self-end object-contain object-bottom lg:order-2 lg:h-[min(34rem,100%)] lg:max-w-full" />
      </div>
    </section>
    <div id="plan" className="scroll-mt-24 px-4 lg:px-6 pb-16 pt-4 text-center">
      <VoyageTabs />
    </div>
      <footer className="-mx-6 -mb-6 border-t-2 border-[#d4a73a] bg-navy-800 text-navy-100">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
          <div>
            <p className="font-display text-2xl font-bold text-[#f2d27a]">Zulfiqar Ali Mir</p>
            <p className="mt-3 max-w-xs text-sm leading-6">USA Voyage: my plan to go to the USA.</p>
            <a
              href={materialLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-block rounded-lg bg-[#d4a73a] px-5 py-2.5 text-sm font-semibold text-navy-900 transition hover:bg-[#f2d27a]"
            >
              Material Preparation Link
            </a>
            <a
              href="https://claude.ai/chat/54a7d5d3-7788-3a63-be53-64929550c3d9"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-0 mt-3 inline-block rounded-lg bg-[#d4a73a] px-5 py-2.5 text-sm font-semibold text-navy-900 transition hover:bg-[#f2d27a] sm:ml-3 sm:mt-5"
            >
              PhD Preparation Link 01
            </a>
          </div>
          {columns.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <h2 className="text-xs font-semibold uppercase tracking-widest text-white">{c.title}</h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {c.links.map((l) => (
                  <li key={l.href}>
                    {l.href.startsWith("/") ? (
                      <Link href={l.href} className="transition-colors hover:text-[#f2d27a]">{l.label}</Link>
                    ) : (
                      <a href={l.href} target={l.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="transition-colors hover:text-[#f2d27a]">{l.label}</a>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="border-t border-white/15">
          <p className="mx-auto max-w-7xl px-6 py-5 text-xs">© {new Date().getFullYear()} Zulfiqar Ali Mir. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}
