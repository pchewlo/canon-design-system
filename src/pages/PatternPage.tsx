import { patterns, type PatternAsset } from '../data/assetRegistry'
import { NavBar } from '../patterns/NavBar'
import { SidebarPattern } from '../patterns/SidebarPattern'
import { CardPattern } from '../patterns/CardPattern'
import { ModalPattern } from '../patterns/ModalPattern'
import { DataTablePattern } from '../patterns/DataTablePattern'
import { FormLayoutPattern } from '../patterns/FormLayoutPattern'
import { SearchPattern } from '../patterns/SearchPattern'

export function PatternPage({ pattern }: { pattern: PatternAsset }) {
  const content = renderPattern(pattern.slug)

  return (
    <div
      style={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'var(--space-7)',
        minHeight: 0,
      }}
    >
      {content ?? (
        <div
          className="placeholder-border"
          style={{
            width: '100%',
            maxWidth: 640,
            padding: 'var(--space-8)',
            borderRadius: 'var(--radius-lg)',
            textAlign: 'center',
          }}
        >
          <h2 style={{ margin: 0, fontSize: 22, fontWeight: 600 }}>{pattern.name}</h2>
          <p style={{ marginTop: 8, color: 'var(--text-secondary)', fontSize: 13 }}>
            {pattern.description}
          </p>
        </div>
      )}
    </div>
  )
}

function renderPattern(slug: string) {
  switch (slug) {
    case 'nav-bar':
      // NavBar wants full width — we show it inside a 720-max stage so it still centers.
      return (
        <div style={{ width: '100%', maxWidth: 840 }}>
          <div
            style={{
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-lg)',
              overflow: 'hidden',
              background: 'var(--bg-surface)',
            }}
          >
            <NavBar />
            <div
              style={{
                padding: 'var(--space-7) var(--space-6)',
                textAlign: 'center',
                color: 'var(--text-muted)',
                fontSize: 13,
              }}
            >
              Page content below the nav bar.
            </div>
          </div>
        </div>
      )
    case 'sidebar':     return <SidebarPattern />
    case 'card':        return <CardPattern />
    case 'modal':       return <ModalPattern />
    case 'data-table':  return <DataTablePattern />
    case 'form-layout': return <FormLayoutPattern />
    case 'search':      return <SearchPattern />
    default:            return null
  }
}

export function getPatternBySlug(slug: string) {
  return patterns.find((p) => p.slug === slug)
}
