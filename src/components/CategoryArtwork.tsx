function Bow() {
  return <g stroke="#b65370" fill="#f6c6d3"><path d="M32 25c-16-15-22 6-2 5l-5 11 8-5 4-9M38 25c16-15 22 6 2 5l5 11-8-5-4-9" /><ellipse cx="35" cy="27" rx="4" ry="3.5" fill="#fff0f4" /></g>;
}

function Sparkle({ x, y, small = false }: { x: number; y: number; small?: boolean }) {
  return <path d="M0-5 1.4-1.4 5 0 1.4 1.4 0 5-1.4 1.4-5 0-1.4-1.4Z" transform={`translate(${x} ${y}) scale(${small ? .55 : 1})`} fill="#d4ae61" stroke="none" />;
}

/** Original AnaCraft artwork, drawn as SVG so small and large icons stay sharp. */
export function CategoryArtwork({ kind, className }: { kind: string; className?: string }) {
  return <svg viewBox="0 0 80 80" fill="none" stroke="#a94464" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" focusable="false">
    {kind === 'acessorios' ? <>
      <ellipse cx="35" cy="14" rx="10" ry="9" stroke="#c59c50" fill="#fff9eb" />
      <path d="M30 8c-4 3-4 7-2 10" stroke="#e1c58b" />
      <path d="M35 22v15m-3-3h6" stroke="#c59c50" />
      <path d="M35 47c-17-18-35 6 0 25 35-19 17-43 0-25Z" fill="#f9dce6" />
      <path d="M23 49c-4 0-6 4-4 8" stroke="#fff" strokeWidth="3" />
      <path d="M51 21v17l7 6-7 6-7-6 7-6" stroke="#c59c50" fill="#fff5dc" />
      <Bow /><Sparkle x={65} y={20} /><Sparkle x={66} y={55} small /><Sparkle x={12} y={32} small />
    </> : kind === 'papelaria' ? <>
      <path d="M19 16h32a4 4 0 0 1 4 4v45a4 4 0 0 1-4 4H19Z" fill="#f9dce6" />
      <path d="M23 20h27v44H23Z" fill="#fffaf8" stroke="#dfadbb" />
      {[24, 34, 44, 54, 64].map(y => <path key={y} d={`M21 ${y}h-6a3 3 0 0 1 0-6h6`} stroke="#bc9255" />)}
      <path d="M37 37c-10-10-20 3 0 14 20-11 10-24 0-14Z" fill="#f2bccd" />
      <path d="M29 57h15m-11 4h7" stroke="#dcacbd" />
      <g transform="rotate(15 63 43)"><path d="M60 25h6v34l-3 8-3-8Z" fill="#f3b8cc" /><path d="M60 31h6m-6 28h6m-3 3v3" stroke="#bd9655" /><path d="M60 25v-4a3 3 0 0 1 6 0v4" fill="#fff5dd" stroke="#bd9655" /></g>
      <Sparkle x={40} y={10} /><Sparkle x={71} y={12} small /><Sparkle x={11} y={73} small />
    </> : kind === 'decoracao' ? <>
      <path d="m26 20 13-11 13 11" stroke="#c59c50" /><circle cx="39" cy="9" r="2" fill="#fff2d1" stroke="#c59c50" />
      <rect x="14" y="20" width="47" height="46" rx="4" fill="#f9dce6" />
      <rect x="20" y="26" width="35" height="33" rx="2" fill="#fffaf8" stroke="#dca8ba" />
      <path d="M37 37c-12-12-23 4 0 17 23-13 12-29 0-17Z" fill="#f1b8cc" />
      <path d="M25 70h27" stroke="#c59c50" />
      <g transform="translate(28 35) scale(.9)"><path d="M35 19v16m-5-8 5 5 5-7" stroke="#94a58b" /><path d="M35 18c-12 0-9-10-3-7-4-9 8-9 6 0 7-4 11 8-3 7Z" fill="#fff0f4" /></g>
      <Sparkle x={67} y={17} /><Sparkle x={9} y={11} small /><Sparkle x={68} y={69} small />
    </> : <>
      <rect x="14" y="32" width="45" height="34" rx="3" fill="#f9dce6" /><path d="M35 32v34" stroke="#c59c50" /><Bow /><Sparkle x={64} y={18} />
    </>}
  </svg>;
}
