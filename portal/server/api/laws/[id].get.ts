import { readFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const NATION_DIR = '/Users/ryotagtagtag/projects/Tsunagi/nation'

export default defineEventHandler(async (event) => {
  const id = event.context.params?.id as string

  const lawMap: Record<string, string> = {
    constitution: join(NATION_DIR, 'constitution.md'),
    government: join(NATION_DIR, 'government.md'),
    currency_law: join(NATION_DIR, 'currency_law.md'),
    criminal_law: join(NATION_DIR, 'keiho.md'),
    civil_law: join(NATION_DIR, 'minpo.md'),
    criminal_procedure: join(NATION_DIR, 'keiji_sosho.md'),
    civil_procedure: join(NATION_DIR, 'minji_sosho.md')
  }

  const path = lawMap[id]

  if (!path || !existsSync(path)) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Law not found'
    })
  }

  const content = readFileSync(path, 'utf-8')

  return {
    success: true,
    id,
    title: getLawTitle(id),
    content,
    path
  }
})

function getLawTitle(id: string): string {
  const titles: Record<string, string> = {
    constitution: '憲法',
    government: '統治機構・政府',
    currency_law: '通貨法',
    criminal_law: '刑法（けいほう）',
    civil_law: '民法（みんほう）',
    criminal_procedure: '刑事訴訟法',
    civil_procedure: '民事訴訟法'
  }
  return titles[id] || id
}