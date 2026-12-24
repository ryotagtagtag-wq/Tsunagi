import { readFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { execSync } from 'node:child_process'

const NATION_DIR = '/Users/ryotagtagtag/projects/Tsunagi/nation'

export default defineEventHandler(async (event) => {
  const currencyLawPath = join(NATION_DIR, 'currency_law.md')
  const genesisPath = join(NATION_DIR, 'mint_genesis.json')
  const genesisAscPath = join(NATION_DIR, 'mint_genesis.json.asc')
  const publicKeyPath = join(NATION_DIR, 'fed_public.asc')

  const result: any = {
    success: true,
    currency: {
      name: 'ツナギ',
      code: 'TNS',
      symbol: '₸',
      totalSupply: 1000000000,
      issuer: 'Tsunagi連邦準備制度（Tsunagi Federal Reserve System）'
    },
    currencyLaw: null,
    genesis: null,
    genesisAsc: null,
    publicKey: null,
    gpgVerification: null
  }

  // 通貨法
  if (existsSync(currencyLawPath)) {
    result.currencyLaw = {
      title: '通貨法',
      content: readFileSync(currencyLawPath, 'utf-8')
    }
  }

  // 初回発行データ（JSON）
  if (existsSync(genesisPath)) {
    const genesisContent = readFileSync(genesisPath, 'utf-8')
    result.genesis = {
      title: '初回発行データ（mint_genesis.json）',
      content: genesisContent,
      parsed: JSON.parse(genesisContent)
    }
  }

  // 初回発行データ（GPG署名済み）
  if (existsSync(genesisAscPath)) {
    result.genesisAsc = {
      title: '初回発行データ（GPG署名済み）',
      content: readFileSync(genesisAscPath, 'utf-8')
    }
  }

  // 公開鍵
  if (existsSync(publicKeyPath)) {
    result.publicKey = {
      title: '創設者 game_ryo 公開鍵',
      content: readFileSync(publicKeyPath, 'utf-8')
    }
  }

  // GPG 検証
  if (existsSync(genesisAscPath) && existsSync(genesisPath)) {
    try {
      const verifyOutput = execSync(
        `gpg --verify "${genesisAscPath}" "${genesisPath}"`,
        { encoding: 'utf-8', maxBuffer: 10 * 1024 * 1024 }
      )
      result.gpgVerification = {
        verified: true,
        output: verifyOutput,
        message: '創設者 game_ryo による公式認証済み（GPG Verified）'
      }
    } catch (err: any) {
      result.gpgVerification = {
        verified: false,
        output: err.stderr || err.message,
        message: 'GPG 検証に失敗しました'
      }
    }
  }

  return result
})