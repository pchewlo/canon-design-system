import { useState } from 'react'
import { Search, Trash2, Plus } from 'lucide-react'
import { Card } from '../components/Card'
import { TextInput } from '../components/TextInput'
import { Textarea } from '../components/Textarea'
import { Select } from '../components/Select'
import { Button } from '../components/Button'
import { Badge } from '../components/Badge'
import { Avatar } from '../components/Avatar'
import { Field } from '../components/Field'
import { Table } from '../components/Table'
import { Modal } from '../components/Modal'
import { CanonWordmark } from '../components/CanonWordmark'
import { CMark } from '../components/CMark'
import { components, type ComponentAsset } from '../data/assetRegistry'
import { PageIntro } from './ColorsPage'
import type { DocContent } from '../components/DocPanel'

const SECTIONS: ComponentAsset['section'][] = [
  'Buttons',
  'Inputs',
  'Feedback',
  'Data Display',
  'Navigation',
  'Overlay',
]

export function ComponentsPage({ onOpenDocs }: { onOpenDocs: (d: DocContent) => void }) {
  return (
    <div style={{ padding: 32 }}>
      <PageIntro
        title="Components"
        description="Canon's component library. Every piece composes from semantic tokens — change a token and everything downstream follows."
        count={components.length}
      />
      {SECTIONS.map((section) => {
        const items = components.filter((c) => c.section === section)
        if (items.length === 0) return null
        return (
          <section key={section} style={{ marginBottom: 40 }}>
            <h2
              style={{
                margin: '0 0 12px 0',
                fontSize: 12,
                fontWeight: 600,
                color: 'var(--text-secondary)',
                textTransform: 'uppercase',
                letterSpacing: 0.8,
              }}
            >
              {section}
            </h2>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                gap: 16,
              }}
            >
              {items.map((c) => (
                <Card
                  key={c.id}
                  title={c.name}
                  status={c.status}
                  placeholder={c.placeholder}
                  copyValue={`<${toPascal(c.name)} />`}
                  onOpenDocs={() =>
                    onOpenDocs({
                      title: c.name,
                      description: c.description,
                      usage: `Import from src/components/. Compose with other Canon primitives.`,
                      examples: [
                        {
                          label: 'Usage',
                          code: `import { ${toPascal(c.name)} } from './components/${toPascal(c.name)}'\n\n<${toPascal(c.name)} />`,
                        },
                      ],
                    })
                  }
                >
                  <ComponentPreview component={c} />
                </Card>
              ))}
            </div>
          </section>
        )
      })}
    </div>
  )
}

function toPascal(s: string) {
  return s.replace(/(?:^|\s)(\w)/g, (_, c) => c.toUpperCase()).replace(/\s+/g, '')
}

function PreviewStage({ children, height = 80 }: { children: React.ReactNode; height?: number }) {
  return (
    <div
      style={{
        minHeight: height,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 12,
        background: 'var(--bg-sunk)',
        borderRadius: 'var(--radius-sm)',
        border: '1px solid var(--border-subtle)',
        gap: 8,
        flexWrap: 'wrap',
      }}
    >
      {children}
    </div>
  )
}

function ComponentPreview({ component: c }: { component: ComponentAsset }) {
  switch (c.id) {
    case 'comp-button-primary':
      return <PreviewStage><Button variant="primary" leading={<Plus size={14} />}>New document</Button></PreviewStage>
    case 'comp-button-secondary':
      return <PreviewStage><Button variant="secondary">Cancel</Button></PreviewStage>
    case 'comp-button-ghost':
      return <PreviewStage><Button variant="ghost">View all</Button></PreviewStage>
    case 'comp-button-danger':
      return <PreviewStage><Button variant="danger" leading={<Trash2 size={14} />}>Delete</Button></PreviewStage>

    case 'comp-input-text':
      return (
        <PreviewStage>
          <div style={{ width: '100%' }}>
            <TextInput placeholder="Search…" leading={<Search size={14} />} style={{ height: 36 }} />
          </div>
        </PreviewStage>
      )
    case 'comp-input-textarea':
      return (
        <PreviewStage height={120}>
          <div style={{ width: '100%' }}>
            <Textarea placeholder="Write a comment…" />
          </div>
        </PreviewStage>
      )
    case 'comp-input-select':
      return (
        <PreviewStage>
          <div style={{ width: '100%' }}>
            <Select options={[{ label: 'Member', value: 'm' }, { label: 'Admin', value: 'a' }]} />
          </div>
        </PreviewStage>
      )
    case 'comp-input-field':
      return (
        <PreviewStage height={100}>
          <div style={{ width: '100%' }}>
            <Field label="Workspace name" hint="Shown in the top-left of every page." required>
              <TextInput defaultValue="Canon HQ" style={{ height: 32 }} />
            </Field>
          </div>
        </PreviewStage>
      )

    case 'comp-feedback-badge':
      return (
        <PreviewStage>
          <Badge>Draft</Badge>
          <Badge tone="success">Published</Badge>
          <Badge tone="warning">In review</Badge>
          <Badge tone="danger">Blocked</Badge>
          <Badge tone="brand">Canon</Badge>
        </PreviewStage>
      )

    case 'comp-data-avatar':
      return (
        <PreviewStage>
          <Avatar name="Ada Lovelace" />
          <Avatar name="Grace Hopper" />
          <Avatar name="Alan Turing" />
          <Avatar name="Katherine Johnson" />
        </PreviewStage>
      )

    case 'comp-data-table':
      return (
        <PreviewStage height={140}>
          <div style={{ width: '100%' }}>
            <Table
              columns={[
                { key: 'n', header: 'Name',   render: (r: any) => r.name },
                { key: 's', header: 'Status', render: (r: any) => <Badge tone={r.tone}>{r.status}</Badge>, align: 'right' },
              ]}
              data={[
                { name: 'Q3 roadmap', status: 'Published', tone: 'success' },
                { name: 'Pricing v2', status: 'In review', tone: 'warning' },
              ]}
              getRowKey={(r: any) => r.name}
            />
          </div>
        </PreviewStage>
      )

    case 'comp-overlay-modal':
      return <ModalPreview />

    case 'comp-brand-wordmark':
      return (
        <PreviewStage height={110}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
            <CanonWordmark size="lg" />
            <CanonWordmark size="sm" />
          </div>
        </PreviewStage>
      )
    case 'comp-brand-cmark':
      return (
        <PreviewStage height={110}>
          <CMark size={24} />
          <CMark size={40} />
          <CMark size={56} />
          <CMark size={40} variant="inverse" />
        </PreviewStage>
      )

    default:
      return (
        <div
          style={{
            height: 72,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'var(--bg-sunk)',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--border-subtle)',
            fontSize: 12,
            color: 'var(--text-muted)',
          }}
        >
          {c.section} preview
        </div>
      )
  }
}

function ModalPreview() {
  const [open, setOpen] = useState(false)
  return (
    <PreviewStage>
      <Button onClick={() => setOpen(true)}>Open modal</Button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Confirm action"
        description="This cannot be undone."
        footer={
          <>
            <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
            <Button variant="danger" onClick={() => setOpen(false)}>Delete</Button>
          </>
        }
      >
        <p style={{ margin: 0, fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
          Are you sure you want to delete this document? All members will lose access immediately.
        </p>
      </Modal>
    </PreviewStage>
  )
}
