import type { FitNote } from '@/types/sizewise'

interface Props {
  note: FitNote
}

const NOTE_STYLES = {
  good: { bg: 'var(--sw-green-2)', color: 'var(--sw-green)', icon: '✓' },
  warning: { bg: 'var(--sw-amber-2)', color: 'var(--sw-amber)', icon: '⚠' },
  info: { bg: 'transparent', color: 'var(--sw-ink-3)', icon: '→' },
}

export default function FitNoteItem({ note }: Props) {
  const style = NOTE_STYLES[note.type]
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: '10px',
        padding: '8px 10px',
        borderRadius: 'var(--sw-radius-sm)',
        background: style.bg,
      }}
    >
      <span style={{ fontSize: '13px', color: style.color, fontWeight: 700, flexShrink: 0, lineHeight: '1.5' }}>
        {style.icon}
      </span>
      <span style={{ fontSize: '13px', color: note.type === 'info' ? 'var(--sw-ink-2)' : 'var(--sw-ink)', fontFamily: 'var(--sw-font-sans)', lineHeight: 1.4 }}>
        {note.text}
      </span>
    </div>
  )
}
