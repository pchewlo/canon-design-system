import { useMemo, useState } from 'react'
import * as Lucide from 'lucide-react'
import { Search } from 'lucide-react'
import { icons, iconCategories } from '../data/assetRegistry'
import { StatusDot } from '../components/StatusDot'
import { PageIntro } from './ColorsPage'
import type { DocContent } from '../components/DocPanel'

export function IconsPage({ onOpenDocs }: { onOpenDocs: (d: DocContent) => void }) {
  const [cat, setCat] = useState<string>('All')
  const [query, setQuery] = useState('')

  const filtered = useMemo(
    () =>
      icons.filter((i) => {
        if (cat !== 'All' && i.category !== cat) return false
        if (query && !i.name.toLowerCase().includes(query.toLowerCase())) return false
        return true
      }),
    [cat, query],
  )

  return (
    <div style={{ padding: 32 }}>
      <PageIntro
        title="Icons"
        description="Lucide icon set with categories and search. Click any icon to copy its import statement."
        count={icons.length}
      />

      <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
        {iconCategories.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            style={{
              padding: '6px 12px',
              fontSize: 12,
              fontWeight: 500,
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border-subtle)',
              background: cat === c ? 'var(--bg-active)' : 'var(--bg-surface)',
              color: cat === c ? 'var(--text-primary)' : 'var(--text-secondary)',
            }}
          >
            {c}
          </button>
        ))}
        <div style={{ flex: 1 }} />
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '6px 12px',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-sm)',
            background: 'var(--bg-surface)',
            minWidth: 200,
          }}
        >
          <Search size={13} color="var(--text-muted)" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search icons"
            style={{
              background: 'transparent',
              border: 'none',
              outline: 'none',
              color: 'var(--text-primary)',
              fontSize: 12,
              width: '100%',
            }}
          />
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(110px, 1fr))',
          gap: 10,
        }}
      >
        {filtered.map((ico) => {
          const Comp = (Lucide as unknown as Record<string, React.ComponentType<{ size?: number }>>)[ico.icon] ?? Lucide.Box
          return (
            <button
              key={ico.id}
              onClick={() =>
                onOpenDocs({
                  title: ico.name,
                  description: ico.description,
                  usage: `Lucide icon "${ico.icon}". Import from lucide-react.`,
                  examples: [
                    {
                      label: 'Import',
                      code: `import { ${ico.icon} } from 'lucide-react'\n\n<${ico.icon} size={16} />`,
                    },
                  ],
                })
              }
              style={{
                aspectRatio: '1/1',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                padding: 12,
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-md)',
                color: 'var(--text-primary)',
                position: 'relative',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'var(--border-strong)')}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'var(--border-subtle)')}
            >
              <div style={{ position: 'absolute', top: 6, right: 6 }}>
                <StatusDot status={ico.status} size={6} />
              </div>
              <Comp size={22} />
              <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{ico.name}</div>
            </button>
          )
        })}
        {filtered.length === 0 && (
          <div style={{ gridColumn: '1 / -1', padding: 32, textAlign: 'center', color: 'var(--text-muted)', fontSize: 12 }}>
            No icons match your search.
          </div>
        )}
      </div>
    </div>
  )
}
