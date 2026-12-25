import { execSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { join } from 'node:path'

const NATION_DIR = '/Users/ryotagtagtag/projects/Tsunagi/nation'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { filePath, dataPath } = body

  if (!filePath) {
    throw createError({
      statusCode: 400,
      statusMessage: 'filePath is required'
    })
  }

  const fullPath = join(NATION_DIR, filePath)
  const fullDataPath = dataPath ? join(NATION_DIR, dataPath) : null

  if (!existsSync(fullPath)) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Signature file not found'
    })
  }

  try {
    const args = [`"${fullPath}"`]
    if (fullDataPath && existsSync(fullDataPath)) {
      args.push(`"${fullDataPath}"`)
    }

    const output = execSync(`gpg --verify ${args.join(' ')}`, {
      encoding: 'utf-8',
      maxBuffer: 10 * 1024 * 1024
    })

    return {
      success: true,
      verified: true,
      output,
      message: '創設者 game_ryo による公式認証済み（GPG Verified）',
      filePath
    }
  } catch (err: any) {
    return {
      success: false,
      verified: false,
      output: err.stderr || err.message || String(err),
      message: 'GPG 検証に失敗しました',
      filePath
    }
  }
})