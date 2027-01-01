import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

export const metadata: Metadata = { title: "Large-Scale Constrained Optimization and Systems of Equations | Zulfiqar Ali Mir" };

const optimizationMethods = ["Linear Programming (LP)", "Quadratic Programming (QP)", "Sequential Quadratic Programming (SQP)", "Interior-Point Methods", "Gradient Descent", "Lagrangian Multipliers", "ADMM (Alternating Direction Method of Multipliers)"];
const applications = ["Portfolio optimization", "Risk management", "Machine learning model training", "Resource allocation", "Energy optimization", "Supply chain optimization"];
const numericalMethods = ["Gaussian Elimination", "LU Decomposition", "Cholesky Decomposition", "QR Decomposition", "Jacobi Method", "Gauss-Seidel Method", "Conjugate Gradient Method", "GMRES"];
const tools = [
  ["Python (SciPy)", "Numerical optimization"],
  ["CVXPY", "Convex optimization"],
  ["NumPy", "Linear algebra"],
  ["PyTorch", "Gradient-based optimization"],
  ["JAX", "High-performance numerical computing"],
  ["MATLAB", "Engineering optimization"],
];
const steps = ["Linear Algebra", "Numerical Methods", "Optimization Theory", "Large-Scale Optimization", "Practical Implementation in Python"];

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-6 rounded-2xl border border-gray-200 p-6">
      <h2 className="mb-3 text-2xl font-bold text-navy-700">{title}</h2>
      {children}
    </section>
  );
}

const Sub = ({ children }: { children: ReactNode }) => <h3 className="mt-5 text-lg font-semibold text-navy-700">{children}</h3>;

const Equation = ({ children }: { children: ReactNode }) => (
  <div className="my-4 overflow-x-auto whitespace-pre border-l-4 border-[#d4a73a] bg-navy-50 p-4 font-serif text-lg">{children}</div>
);

const List = ({ items }: { items: string[] }) => (
  <ul className="mt-2 list-disc pl-6">
    {items.map((i) => (
      <li key={i}>{i}</li>
    ))}
  </ul>
);

export default function ConstrainedOptimizationPost() {
  return (
    <article className="mx-auto max-w-4xl py-6 leading-7 text-gray-800">
      <Link href="/blog/quant" className="text-sm font-semibold text-navy-700 underline">← Quant Blog</Link>
      <h1 className="mt-4 font-display text-4xl font-bold text-navy-700">Large-Scale Constrained Optimization and Systems of Equations</h1>
      <p className="mt-4">These are two important topics in Applied Mathematics, Numerical Optimization, Operations Research, and Computational Finance.</p>

      <Section title="1. Large-Scale Constrained Optimization">
        <p>It involves finding the best possible solution (maximum or minimum) to an objective function while satisfying a large number of constraints.</p>
        <Sub>General Mathematical Formulation</Sub>
        <Equation>{"Minimize: f(x), where x ∈ Rⁿ\n\nSubject to:\ngᵢ(x) ≤ 0, i = 1, ..., m\nhⱼ(x) = 0, j = 1, ..., p"}</Equation>
        <Sub>Important Methods</Sub>
        <List items={optimizationMethods} />
        <Sub>Applications</Sub>
        <List items={applications} />
      </Section>

      <Section title="2. Systems of Equations">
        <p>A system of equations consists of multiple equations with multiple unknown variables. The objective is to find values that satisfy all equations simultaneously.</p>
        <Sub>Example</Sub>
        <Equation>{"2x + 3y = 12\n4x - y = 5"}</Equation>
        <Sub>Matrix Representation</Sub>
        <Equation>{"Ax = b\n\nA = [ 2   3 ]\n    [ 4  -1 ]\n\nx = [ x ]\n    [ y ]\n\nb = [ 12 ]\n    [  5 ]"}</Equation>
        <Sub>Important Numerical Methods</Sub>
        <List items={numericalMethods} />
      </Section>

      <Section title="3. How They Are Connected">
        <p>Large-scale constrained optimization frequently requires solving systems of equations internally.</p>
        <Equation>{"[ H  Aᵀ ] [ Δx ] = [ -g ]\n[ A  0  ] [ λ  ]   [  0 ]"}</Equation>
        <p>This is a system of equations arising from constrained optimization. It is commonly associated with the Karush-Kuhn-Tucker (KKT) conditions.</p>
      </Section>

      <Section title="4. Practical Tools to Learn">
        <table className="w-full border-collapse text-left">
          <thead className="bg-navy-50 text-navy-700">
            <tr>
              <th scope="col" className="border border-gray-200 p-2">Tool</th>
              <th scope="col" className="border border-gray-200 p-2">Application</th>
            </tr>
          </thead>
          <tbody>
            {tools.map(([tool, use]) => (
              <tr key={tool}>
                <td className="border border-gray-200 p-2">{tool}</td>
                <td className="border border-gray-200 p-2">{use}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>

      <Section title="5. Suggested Learning Progression">
        <Equation>{steps.join("\n↓\n")}</Equation>
      </Section>
    </article>
  );
}
