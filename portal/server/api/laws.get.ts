import { readFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { execSync } from 'node:child_process'

const NATION_DIR = '/Users/ryotagtagtag/projects/Tsunagi/nation'

export default defineEventHandler(async (event) => {
  const laws: Record<string, { title: string; content: string; path: string }> = {}

  const lawFiles = [
    { id: 'constitution', title: '憲法', path: join(NATION_DIR, 'constitution.md') },
    { id: 'government', title: '統治機構・政府', path: join(NATION_DIR, 'government.md') },
    { id: 'currency_law', title: '通貨法', path: join(NATION_DIR, 'currency_law.md') },
    { id: 'criminal_law', title: '刑法（けいほう）', path: join(NATION_DIR, 'keiho.md') },
    { id: 'civil_law', title: '民法（みんほう）', path: join(NATION_DIR, 'minpo.md') },
    { id: 'criminal_procedure', title: '刑事訴訟法', path: join(NATION_DIR, 'keiji_sosho.md') },
    { id: 'civil_procedure', title: '民事訴訟法', path: join(NATION_DIR, 'minji_sosho.md') }
  ]

  for (const law of lawFiles) {
    if (existsSync(law.path)) {
      laws[law.id] = {
        title: law.title,
        content: readFileSync(law.path, 'utf-8'),
        path: law.path
      }
    }
  }

  return {
    success: true,
    laws: Object.entries(laws).map(([id, law]) => ({
      id,
      title: law.title,
      path: law.path
    })),
    lawById: (id: string) => laws[id] || null
  }
})