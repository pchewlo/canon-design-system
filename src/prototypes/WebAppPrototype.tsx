import { X, ArrowLeft, ArrowRight, RotateCw, Lock } from 'lucide-react'
import type { PrototypeAsset } from '../data/assetRegistry'

export function PrototypeFullScreen({
  proto,
  onExit,
}: {
  proto: PrototypeAsset
  onExit: () => void
}) {
  const isDesktop = proto.kind === 'desktop'
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'var(--bg-canvas)',
        zIndex: 100,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Escape button — always visible */}
      <button
        onClick={onExit}
        title="Exit prototype (Esc)"
        style={{
          position: 'fixed',
          top: 16,
          right: 16,
          zIndex: 110,
          display: 'inline-flex',
          alignItems: 'center',
          gap: 6,
          padding: '8px 14px',
          borderRadius: 999,
          background: 'var(--bg-surface)',
          border: '1px solid var(--border-default)',
          color: 'var(--text-primary)',
          fontSize: 12,
          fontWeight: 500,
          boxShadow: 'var(--shadow-md)',
        }}
      >
        <X size={14} />
        Exit prototype
      </button>

      <div
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 40,
          minHeight: 0,
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: isDesktop ? 1100 : 1200,
            height: '100%',
            maxHeight: 760,
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-default)',
            borderRadius: isDesktop ? 10 : 12,
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            boxShadow: 'var(--shadow-lg)',
          }}
        >
          {isDesktop ? <DesktopChrome /> : <BrowserChrome title={proto.name} />}
          <div
            style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'var(--bg-canvas)',
              padding: 40,
            }}
          >
            <div
              className="placeholder-border"
              style={{
                width: '100%',
                height: '100%',
                borderRadius: 'var(--radius-lg)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 12,
                textAlign: 'center',
                padding: 32,
              }}
            >
              <div
                style={{
                  fontSize: 10,
                  fontWeight: 600,
                  letterSpacing: 0.6,
                  textTransform: 'uppercase',
                  color: 'var(--text-muted)',
                  padding: '4px 10px',
                  borderRadius: 999,
                  background: 'var(--bg-surface-alt)',
                }}
              >
                Prototype Placeholder
              </div>
              <h2 style={{ margin: 0, fontSize: 22, fontWeight: 700, color: 'var(--text-primary)' }}>
                {proto.name}
              </h2>
              <p style={{ margin: 0, fontSize: 13, color: 'var(--text-secondary)', maxWidth: 460, lineHeight: 1.6 }}>
                {proto.description}
              </p>
              <p style={{ margin: 0, fontSize: 12, color: 'var(--text-muted)', maxWidth: 460, lineHeight: 1.6 }}>
                {proto.replaceHint ?? 'Build screens inside src/prototypes/ and compose them here.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function BrowserChrome({ title }: { title: string }) {
  return (
    <div
      style={{
        background: 'var(--bg-surface-alt)',
        borderBottom: '1px solid var(--border-subtle)',
        padding: '10px 14px',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        flexShrink: 0,
      }}
    >
      <div style={{ display: 'flex', gap: 6 }}>
        <span style={dot('#ef4444')} />
        <span style={dot('#f59e0b')} />
        <span style={dot('#22c55e')} />
      </div>
      <div style={{ display: 'flex', gap: 4, color: 'var(--text-muted)' }}>
        <ArrowLeft size={14} />
        <ArrowRight size={14} />
        <RotateCw size={14} />
      </div>
      <div
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          padding: '5px 10px',
          background: 'var(--bg-surface)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 999,
          color: 'var(--text-muted)',
          fontSize: 11,
          fontFamily: 'var(--font-mono)',
        }}
      >
        <Lock size={11} />
        acme.app / {title.toLowerCase().replace(/\s+/g, '-')}
      </div>
    </div>
  )
}

function DesktopChrome() {
  return (
    <div
      style={{
        background: 'var(--bg-surface-alt)',
        borderBottom: '1px solid var(--border-subtle)',
        padding: '8px 14px',
        display: 'flex',
        alignItems: 'center',
        flexShrink: 0,
      }}
    >
      <div style={{ display: 'flex', gap: 6 }}>
        <span style={dot('#ef4444')} />
        <span style={dot('#f59e0b')} />
        <span style={dot('#22c55e')} />
      </div>
      <div style={{ flex: 1, textAlign: 'center', fontSize: 11, color: 'var(--text-muted)' }}>
        Desktop App
      </div>
      <div style={{ width: 40 }} />
    </div>
  )
}

const dot = (bg: string): React.CSSProperties => ({
  width: 10,
  height: 10,
  borderRadius: '50%',
  background: bg,
  display: 'inline-block',
})
