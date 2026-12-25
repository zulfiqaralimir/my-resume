// Drawn flag: Windows has no glyph for the 🇺🇸 emoji and shows the letters "US".
export default function UsFlag() {
  return (
    <svg viewBox="0 0 19 10" className="inline-block ml-1.5 h-[0.75em] w-auto align-baseline rounded-[2px]" aria-hidden="true">
      <rect width="19" height="10" fill="#fff" />
      {[0, 2, 4, 6, 8, 10, 12].map((i) => (
        <rect key={i} y={(i * 10) / 13} width="19" height={10 / 13} fill="#b22234" />
      ))}
      <rect width="7.6" height={70 / 13} fill="#3c3b6e" />
      {[1, 2.7, 4.4].map((y) =>
        [1.1, 2.9, 4.7, 6.5].map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r="0.4" fill="#fff" />)
      )}
    </svg>
  );
}
