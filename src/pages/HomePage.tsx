import { Palette, Type, Shapes, Box, Layout, Monitor } from 'lucide-react'
import { StatusDot } from '../components/StatusDot'
import { CanonWordmark } from '../components/CanonWordmark'
import {
  stats,
  rollupStatus,
  colors,
  typography,
  icons,
  components,
  patterns,
  prototypes,
} from '../data/assetRegistry'
import type { Route } from '../components/Sidebar'
import type { Status } from '../data/assetRegistry'

export function HomePage({ onNavigate }: { onNavigate: (r: Route) => void }) {
  const s = stats()

  const statCards = [
    { label: 'Total assets',  value: s.total,       tone: 'neutral' as const },
    { label: 'Ready',         value: s.ready,       tone: 'ready' as const },
    { label: 'In progress',   value: s.inProgress,  tone: 'inprogress' as const },
    { label: 'Draft',         value: s.draft,       tone: 'draft' as const },
  ]

  const quickLinks: { label: string; icon: React.ComponentType<{ size?: number }>; route: Route; status: Status; desc: string }[] = [
    { label: 'Colors',     desc: 'Ink, cream, navy, status', icon: Palette, route: { type: 'colors' },     status: rollupStatus(colors) },
    { label: 'Typography', desc: 'Inter for UI · serif for brand',      icon: Type,    route: { type: 'typography' }, status: rollupStatus(typography) },
    { label: 'Icons',      desc: 'Lucide set',               icon: Shapes,  route: { type: 'icons' },      status: rollupStatus(icons) },
    { label: 'Components', desc: 'Buttons, inputs, overlays',icon: Box,     route: { type: 'components' }, status: rollupStatus(components) },
    { label: 'Patterns',   desc: 'Nav, sidebar, table, search', icon: Layout, route: { type: 'pattern', slug: patterns[0].slug }, status: rollupStatus(patterns) },
    { label: 'Prototypes', desc: 'Full Canon web app',        icon: Monitor, route: { type: 'prototype', slug: prototypes[0].slug }, status: rollupStatus(prototypes) },
  ]

  return (
    <div style={{ padding: '48px 48px 64px', maxWidth: 1080, margin: '0 auto' }}>
      {/* Hero */}
      <section
        style={{
          background: 'var(--canon-cream-brand)',
          borderRadius: 'var(--radius-xl)',
          padding: '72px 48px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 'var(--space-5)',
          border: '1px solid var(--border-subtle)',
          marginBottom: 'var(--space-7)',
        }}
      >
        <div
          style={{
            fontSize: 11,
            letterSpacing: 1.8,
            textTransform: 'uppercase',
            color: 'var(--canon-slate)',
            fontWeight: 500,
          }}
        >
          Brand · Design Library · v1
        </div>
        <CanonWordmark size="xl" />
        <p
          style={{
            margin: 0,
            maxWidth: 560,
            textAlign: 'center',
            fontFamily: 'var(--font-brand)',
            fontSize: 19,
            fontStyle: 'italic',
            fontWeight: 400,
            color: 'var(--canon-graphite)',
            lineHeight: 1.5,
          }}
        >
          An institutional design system for a minimal B2B&nbsp;SaaS.
          Notion-quiet in the product. Serif-still in the brand.
        </p>
      </section>

      <div
        style={{
          marginBottom: 'var(--space-4)',
          fontSize: 11,
          textTransform: 'uppercase',
          letterSpacing: 1.2,
          color: 'var(--text-muted)',
          fontWeight: 500,
        }}
      >
        Overview
      </div>

      {/* Stats */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: 'var(--space-4)',
          marginBottom: 'var(--space-7)',
        }}
      >
        {statCards.map((c) => (
          <div
            key={c.label}
            style={{
              padding: 'var(--space-5)',
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-md)',
            }}
          >
            <div
              style={{
                fontSize: 11,
                textTransform: 'uppercase',
                letterSpacing: 0.6,
                color: 'var(--text-muted)',
                fontWeight: 500,
              }}
            >
              {c.label}
            </div>
            <div
              style={{
                marginTop: 8,
                fontSize: 28,
                fontWeight: 600,
                color: toneColor(c.tone),
                lineHeight: 1,
              }}
            >
              {c.value}
            </div>
          </div>
        ))}
      </div>

      {/* Quick links */}
      <h2
        style={{
          margin: '0 0 var(--space-4)',
          fontSize: 14,
          fontWeight: 600,
          color: 'var(--text-primary)',
          textTransform: 'uppercase',
          letterSpacing: 0.6,
        }}
      >
        Browse
      </h2>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: 'var(--space-3)',
        }}
      >
        {quickLinks.map((q) => {
          const Icon = q.icon
          return (
            <button
              key={q.label}
              onClick={() => onNavigate(q.route)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--space-4)',
                padding: 'var(--space-4) var(--space-5)',
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-md)',
                color: 'var(--text-primary)',
                textAlign: 'left',
                cursor: 'pointer',
                transition: 'background 100ms, border-color 100ms',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'var(--bg-hover)'
                e.currentTarget.style.borderColor = 'var(--border-default)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'var(--bg-surface)'
                e.currentTarget.style.borderColor = 'var(--border-subtle)'
              }}
            >
              <Icon size={16} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 600 }}>{q.label}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{q.desc}</div>
              </div>
              <StatusDot status={q.status} />
            </button>
          )
        })}
      </div>
    </div>
  )
}

function toneColor(tone: 'neutral' | 'ready' | 'inprogress' | 'draft') {
  switch (tone) {
    case 'ready':      return 'var(--status-ready)'
    case 'inprogress': return 'var(--status-inprogress)'
    case 'draft':      return 'var(--status-draft)'
    default:           return 'var(--text-primary)'
  }
}
