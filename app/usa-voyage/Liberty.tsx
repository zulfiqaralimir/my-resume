// Full-length drawing of the Statue of Liberty on its pedestal.
export default function Liberty({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 560" className={className} aria-hidden="true">
      {/* flame and torch */}
      <path d="M52 8c14 16 22 26 14 40-4 8-22 8-27 0-6-11 2-19 9-25-1 9 3 12 7 13-3-10-6-17-3-28z" fill="#f2b632" />
      <path d="M55 30c6 8 8 13 4 19-3 4-10 3-11-2-1-6 4-10 7-17z" fill="#ffe08a" />
      <path d="M37 50h32l-4 9H41z" fill="#d4a73a" />
      <path d="M45 59h16l-3 30H48z" fill="#4f9e8b" />
      {/* raised arm */}
      <path d="M45 86c-4 3-4 10 0 14l12 52c5 18 14 30 30 36l14-30c-9-4-14-10-18-22L65 98c3-5 2-11-3-13z" fill="#7cc4b0" />
      {/* crown rays */}
      <g fill="#8fd1be">
        <path d="M91 116 66 100l29 6zM96 104 82 76l23 23zM108 98l1-34 9 33zM120 100l20-28-10 32zM128 108l31-14-26 22z" />
      </g>
      {/* head */}
      <path d="M93 122c0-17 9-26 20-26s20 9 20 26c0 20-8 33-20 33s-20-13-20-33z" fill="#8fd1be" />
      <path d="M91 116c6-13 38-14 44 0l-3 4c-10-7-28-7-38 0z" fill="#4f9e8b" />
      <path d="M100 127h9M118 127h9M113 128v10h-4M106 144h13" stroke="#2f6f62" strokeWidth="2" fill="none" strokeLinecap="round" />
      {/* robe */}
      <path d="M103 150h20v12c18 4 34 14 39 30 9 30 2 62 5 96 3 40 16 92 22 142H45c4-48 18-92 20-136 1-34-6-66 4-90 6-18 16-32 34-42z" fill="#7cc4b0" />
      <path d="M150 180c-30 34-62 62-82 108 26-30 66-52 96-72-2-16-6-28-14-36z" fill="#8fd1be" />
      <g stroke="#4f9e8b" strokeWidth="3.5" fill="none" strokeLinecap="round">
        <path d="M88 280c-6 50-10 96-26 146M108 268c0 60-8 108-12 158M132 262c6 56 0 108 2 164M152 280c4 50 16 94 22 140M82 210c14 14 34 16 52 0" />
      </g>
      {/* tablet held in the other arm */}
      <g transform="rotate(14 158 232)">
        <rect x="136" y="190" width="42" height="80" rx="3" fill="#a9dccd" stroke="#4f9e8b" strokeWidth="3" />
        <path d="M145 210h24M145 224h24M145 238h24" stroke="#4f9e8b" strokeWidth="3" />
      </g>
      <path d="M160 214c14 20 12 52-4 62l-34-8 4-16 26 2-8-32z" fill="#6ab5a1" />
      <circle cx="120" cy="261" r="9" fill="#8fd1be" />
      {/* pedestal */}
      <path d="M36 430h158v16H36z" fill="#e8dcc0" />
      <path d="M50 446h130l6 72H44z" fill="#cdbd99" />
      <path d="M68 460h20v44H66zM105 460h20v44h-20zM142 460h20l2 44h-22z" fill="#9d8d6c" />
      <path d="M30 518h170v18H30z" fill="#e8dcc0" />
      <path d="M14 536h202v24H14z" fill="#b5a480" />
    </svg>
  );
}
