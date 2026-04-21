import { useEffect, useState } from 'react'
import { Sidebar, type Route } from './components/Sidebar'
import { TopBar } from './components/TopBar'
import { DocPanel, type DocContent } from './components/DocPanel'
import { HomePage } from './pages/HomePage'
import { ColorsPage } from './pages/ColorsPage'
import { TypographyPage } from './pages/TypographyPage'
import { IconsPage } from './pages/IconsPage'
import { ComponentsPage } from './pages/ComponentsPage'
import { PatternPage, getPatternBySlug } from './pages/PatternPage'
import { PrototypeFullScreen } from './prototypes/WebAppPrototype'
import { prototypes, rollupStatus, colors, typography, icons, components, patterns } from './data/assetRegistry'
import type { Status } from './data/assetRegistry'

export default function App() {
  const [route, setRoute] = useState<Route>({ type: 'home' })
  const [collapsed, setCollapsed] = useState(false)
  const [theme, setTheme] = useState<'dark' | 'light'>('light')
  const [doc, setDoc] = useState<DocContent | null>(null)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  // Escape key — exit prototype or close doc panel
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (route.type === 'prototype') setRoute({ type: 'home' })
        else if (doc) setDoc(null)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [route, doc])

  const navigate = (r: Route) => {
    setRoute(r)
    setDoc(null)
  }

  // PROTOTYPE: full-screen override — no sidebar, no top bar
  if (route.type === 'prototype') {
    const proto = prototypes.find((p) => p.slug === route.slug) ?? prototypes[0]
    return <PrototypeFullScreen proto={proto} onExit={() => navigate({ type: 'home' })} />
  }

  const { title, status, copyValue, pageDoc, content } = resolvePage(route, setDoc, navigate)

  return (
    <div style={{ display: 'flex', height: '100vh', width: '100vw', overflow: 'hidden' }}>
      <Sidebar
        route={route}
        onNavigate={navigate}
        collapsed={collapsed}
        onToggleCollapsed={() => setCollapsed(!collapsed)}
        theme={theme}
        onToggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      />
      <main
        style={{
          flex: 1,
          minWidth: 0,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        <TopBar
          title={title}
          status={status}
          copyValue={copyValue}
          onOpenDocs={pageDoc ? () => setDoc(pageDoc) : undefined}
        />
        <div style={{ flex: 1, overflow: 'auto', display: 'flex', flexDirection: 'column', minHeight: 0 }}>
          {content}
        </div>
      </main>
      <DocPanel doc={doc} onClose={() => setDoc(null)} />
    </div>
  )
}

function resolvePage(
  route: Route,
  setDoc: (d: DocContent) => void,
  navigate: (r: Route) => void,
): {
  title: string
  status?: Status
  copyValue?: string
  pageDoc?: DocContent
  content: React.ReactNode
} {
  switch (route.type) {
    case 'home':
      return {
        title: 'Home',
        status: rollupStatus([...colors, ...typography, ...icons, ...components, ...patterns]),
        pageDoc: {
          title: 'Design System Explorer',
          description:
            'An empty workspace ready to populate. Everything is driven by src/data/assetRegistry.ts.',
          usage:
            'Add items to the registry to make them appear. Replace placeholder content by updating files and setting placeholder: false.',
          examples: [
            {
              label: 'Add a color',
              code: `// src/data/assetRegistry.ts\nexport const colors: ColorAsset[] = [\n  {\n    id: 'color-brand',\n    name: 'Brand',\n    token: '--brand',\n    hex: '#ff5722',\n    status: 'ready',\n    placeholder: false,\n    description: 'Brand accent.',\n  },\n]`,
            },
          ],
        },
        content: <HomePage onNavigate={navigate} />,
      }
    case 'colors':
      return {
        title: 'Colors',
        status: rollupStatus(colors),
        copyValue: ':root { /* see index.css */ }',
        pageDoc: {
          title: 'Colors',
          description: 'Semantic color tokens used by every component in the system.',
          usage: 'Always reference colors via semantic tokens like var(--bg-surface), never raw hex values.',
          donts: ['Never hardcode colors in components.', 'Never reference raw palette variables.'],
        },
        content: <ColorsPage onOpenDocs={setDoc} />,
      }
    case 'typography':
      return {
        title: 'Typography',
        status: rollupStatus(typography),
        pageDoc: {
          title: 'Typography',
          description: 'Scales for display, heading, body, caption, and code.',
          usage: 'Apply font-size, weight, and line-height together — do not mix scales.',
        },
        content: <TypographyPage onOpenDocs={setDoc} />,
      }
    case 'icons':
      return {
        title: 'Icons',
        status: rollupStatus(icons),
        pageDoc: {
          title: 'Icons',
          description: 'Lucide icon set registered with categories for quick lookup.',
          usage: 'Import individual icons from lucide-react. Use size prop for scale, color prop for color.',
        },
        content: <IconsPage onOpenDocs={setDoc} />,
      }
    case 'components':
      return {
        title: 'Components',
        status: rollupStatus(components),
        copyValue: "import { Component } from './components/Component'",
        pageDoc: {
          title: 'Components',
          description: 'Single-source components used by all patterns and prototypes.',
          usage: 'One source file per component. Import it everywhere. Never duplicate.',
          donts: ['Do not copy component code into patterns.', 'Do not hardcode tokens inside a component.'],
        },
        content: <ComponentsPage onOpenDocs={setDoc} />,
      }
    case 'pattern': {
      const pat = getPatternBySlug(route.slug) ?? patterns[0]
      return {
        title: pat.name,
        status: pat.status,
        copyValue: `import { ${pat.name.replace(/\s+/g, '')} } from './patterns/${pat.name.replace(/\s+/g, '')}'`,
        pageDoc: {
          title: pat.name,
          description: pat.description,
          usage: `Patterns compose components. Build ${pat.name} by importing existing components from src/components/ — never duplicate markup.`,
          donts: [
            'Do not inline styles inside a pattern — use tokens.',
            'Do not create new components inside a pattern file.',
          ],
          examples: [
            {
              label: 'Composition',
              code: `import { Button } from '../components/Button'\nimport { Card } from '../components/Card'\n\nexport function ${pat.name.replace(/\s+/g, '')}() {\n  return (\n    <Card>\n      <Button>Primary action</Button>\n    </Card>\n  )\n}`,
            },
          ],
        },
        content: <PatternPage pattern={pat} />,
      }
    }
    default:
      return { title: 'Home', content: <div /> }
  }
}
