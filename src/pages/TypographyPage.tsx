import { Card } from '../components/Card'
import { typography } from '../data/assetRegistry'
import type { DocContent } from '../components/DocPanel'
import { PageIntro } from './ColorsPage'

export function TypographyPage({ onOpenDocs }: { onOpenDocs: (d: DocContent) => void }) {
  return (
    <div style={{ padding: 32 }}>
      <PageIntro
        title="Typography"
        description="Type scales for headings, body, and code. Every text style is defined as a CSS variable in index.css."
        count={typography.length}
      />
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: 16,
        }}
      >
        {typography.map((t) => (
          <Card
            key={t.id}
            title={t.name}
            status={t.status}
            placeholder={t.placeholder}
            copyValue={`font-size: ${t.size}; font-weight: ${t.weight}; line-height: ${t.lineHeight};`}
            onOpenDocs={() =>
              onOpenDocs({
                title: t.name,
                description: t.description,
                usage: `Use for: ${t.purpose}.`,
                examples: [
                  {
                    label: 'CSS',
                    code: `.heading {\n  font-family: ${t.family};\n  font-size: ${t.size};\n  font-weight: ${t.weight};\n  line-height: ${t.lineHeight};\n}`,
                  },
                ],
              })
            }
          >
            <div
              style={{
                padding: 12,
                background: 'var(--bg-surface-alt)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-subtle)',
                fontFamily: t.family,
                fontSize: t.size,
                fontWeight: Number(t.weight),
                lineHeight: t.lineHeight,
                color: 'var(--text-primary)',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {t.sample}
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 4,
                fontSize: 11,
                color: 'var(--text-muted)',
                fontFamily: 'var(--font-mono)',
              }}
            >
              <div>size: {t.size}</div>
              <div>weight: {t.weight}</div>
              <div>line: {t.lineHeight}</div>
              <div>{t.purpose}</div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
