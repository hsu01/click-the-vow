type Props = { className?: string }

export function Bow({ className }: Props) {
  return <svg className={className} viewBox="0 0 160 115" fill="none" aria-hidden="true"><g stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M77 49C49 3 11 6 16 32c3 20 39 26 61 17ZM82 49c27-46 65-43 60-17-3 20-39 26-60 17Z"/><path d="M73 45c8-7 17-3 15 7-2 8-14 9-15-7ZM76 55c-6 21-20 36-37 45l-1-17-16 1c22-7 39-18 49-31M84 55c6 21 20 36 37 45l1-17 16 1c-22-7-39-18-49-31"/></g></svg>
}

export function Flower({ className }: Props) {
  return <svg className={className} viewBox="0 0 100 100" aria-hidden="true"><g fill="currentColor"><ellipse cx="50" cy="26" rx="15" ry="25"/><ellipse cx="50" cy="74" rx="15" ry="25"/><ellipse cx="26" cy="50" rx="25" ry="15"/><ellipse cx="74" cy="50" rx="25" ry="15"/><ellipse cx="33" cy="33" rx="15" ry="23" transform="rotate(-45 33 33)"/><ellipse cx="67" cy="67" rx="15" ry="23" transform="rotate(-45 67 67)"/><ellipse cx="33" cy="67" rx="23" ry="15" transform="rotate(-45 33 67)"/><ellipse cx="67" cy="33" rx="23" ry="15" transform="rotate(-45 67 33)"/></g><circle cx="50" cy="50" r="14" fill="var(--color-ivory)"/></svg>
}

export function Sparkle({ className }: Props) {
  return <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true"><path d="M32 3c0 21 8 29 29 29-21 0-29 8-29 29 0-21-8-29-29-29C24 32 32 24 32 3Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/></svg>
}
