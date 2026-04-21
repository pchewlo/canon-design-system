import { useState } from 'react'
import { Card } from '../components/Card'
import { colors, type ColorAsset } from '../data/assetRegistry'
import type { DocContent } from '../components/DocPanel'

export function ColorsPage({ onOpenDocs }: { onOpenDocs: (d: DocContent) => void }) {
  return (
    <div style={{ padding: 32 }}>
      <PageIntro
        title="Colors"
        description="Color tokens drive backgrounds, text, borders, and status. Hover a swatch to see its hex, click to copy."
        count={colors.length}
      />
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
          gap: 16,
        }}
      >
        {colors.map((c) => (
          <ColorCard key={c.id} color={c} onOpenDocs={onOpenDocs} />
        ))}
      </div>
    </div>
  )
}

function ColorCard({ color, onOpenDocs }: { color: ColorAsset; onOpenDocs: (d: DocContent) => void }) {
  const [hover, setHover] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleSwatchClick = async () => {
    try {
      await navigator.clipboard.writeText(color.hex)
      setCopied(true)
      setTimeout(() => setCopied(false), 1200)
    } catch {}
  }

  return (
    <Card
      title={color.name}
      status={color.status}
      placeholder={color.placeholder}
      copyValue={color.token}
      onOpenDocs={() =>
        onOpenDocs({
          title: color.name,
          description: color.description,
          usage: `Reference via the semantic token ${color.token}. Do not hardcode the hex.`,
          donts: [
            'Do not use the raw palette value directly in components.',
            'Do not invent new colors — add them here first.',
          ],
          examples: [
            {
              label: 'CSS token',
              code: `.element {\n  background: var(${color.token});\n}`,
            },
            {
              label: 'Inline style',
              code: `<div style={{ background: 'var(${color.token})' }} />`,
            },
          ],
        })
      }
    >
      <div
        onClick={handleSwatchClick}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        style={{
          position: 'relative',
          height: 80,
          borderRadius: 'var(--radius-md)',
          background: color.hex,
          border: '1px solid var(--border-subtle)',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'flex-end',
          padding: 10,
        }}
      >
        {(hover || copied) && (
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 11,
              color: isLight(color.hex) ? '#000' : '#fff',
              background: isLight(color.hex) ? 'rgba(255,255,255,0.8)' : 'rgba(0,0,0,0.6)',
              padding: '2px 6px',
              borderRadius: 4,
            }}
          >
            {copied ? 'Copied!' : color.hex}
          </div>
        )}
      </div>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)' }}>
        {color.token}
      </div>
    </Card>
  )
}

function isLight(hex: string) {
  const h = hex.replace('#', '')
  const r = parseInt(h.substring(0, 2), 16)
  const g = parseInt(h.substring(2, 4), 16)
  const b = parseInt(h.substring(4, 6), 16)
  const brightness = (r * 299 + g * 587 + b * 114) / 1000
  return brightness > 160
}

export function PageIntro({
  title,
  description,
  count,
}: {
  title: string
  description: string
  count?: number
}) {
  return (
    <div style={{ marginBottom: 24 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <h1 style={{ margin: 0, fontSize: 24, fontWeight: 700, color: 'var(--text-primary)' }}>{title}</h1>
        {count !== undefined && (
          <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{count} items</span>
        )}
      </div>
      <p style={{ margin: '6px 0 0 0', fontSize: 13, color: 'var(--text-secondary)', maxWidth: 640, lineHeight: 1.6 }}>
        {description}
      </p>
    </div>
  )
}
