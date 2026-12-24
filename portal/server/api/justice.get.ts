import { readFileSync, existsSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

const NATION_DIR = '/Users/ryotagtagtag/projects/Tsunagi/nation'
const TRIAL_DIR = join(NATION_DIR, 'trial')

export default defineEventHandler(async (event) => {
  const cases: Record<string, any> = {}

  if (existsSync(TRIAL_DIR)) {
    const files = readdirSync(TRIAL_DIR)

    for (const file of files) {
      const filePath = join(TRIAL_DIR, file)
      if (existsSync(filePath) && file.endsWith('.md')) {
        const content = readFileSync(filePath, 'utf-8')
        const id = file.replace('.md', '')

        cases[id] = {
          id,
          title: getCaseTitle(id),
          content,
          path: filePath,
          type: getCaseType(id)
        }
      }
    }
  }

  return {
    success: true,
    cases: Object.entries(cases).map(([id, caseData]) => ({
      id,
      title: caseData.title,
      type: caseData.type,
      path: caseData.path
    })),
    caseById: (id: string) => cases[id] || null
  }
})

function getCaseTitle(id: string): string {
  const titles: Record<string, string> = {
    judgment_091_rina_sato: '刑事判決：窃盗罪（リナ・サトウ被告）',
    defendant_statement_091_rina_sato: '被告人意見陳述（リナ・サトウ被告）',
    judgment_042_kenta_tanaka_vs_091_rina_sato: '民事判決：損害賠償請求（田中健太 vs リナ・サトウ）',
    complaint_042_kenta_tanaka: '民事訴訟状（田中健太原告）',
    answer_091_rina_sato: '民事答弁書（リナ・サトウ被告）'
  }
  return titles[id] || id
}

function getCaseType(id: string): string {
  if (id.includes('judgment')) return 'judgment'
  if (id.includes('complaint')) return 'complaint'
  if (id.includes('answer')) return 'answer'
  if (id.includes('defendant_statement')) return 'statement'
  return 'other'
}