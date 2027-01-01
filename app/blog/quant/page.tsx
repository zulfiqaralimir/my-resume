import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Quant Blog | Zulfiqar Ali Mir" };

const posts = [
  {
    href: "/blog/quant/constrained-optimization",
    title: "Large-Scale Constrained Optimization and Systems of Equations",
    summary: "Two important topics in Applied Mathematics, Numerical Optimization, Operations Research, and Computational Finance.",
  },
];

export default function QuantBlogPage() {
  return (
    <div className="mx-auto max-w-4xl py-6">
      <h1 className="font-display text-4xl font-bold text-navy-700">Quant Blog</h1>
      <ul className="mt-8 space-y-4">
        {posts.map((p) => (
          <li key={p.href}>
            <Link href={p.href} className="block rounded-2xl border border-gray-200 p-6 transition hover:border-[#d4a73a] hover:shadow-md">
              <h2 className="text-xl font-bold text-navy-700">{p.title}</h2>
              <p className="mt-2 text-gray-600">{p.summary}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
