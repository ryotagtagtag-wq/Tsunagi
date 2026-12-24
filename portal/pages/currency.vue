<template>
  <div class="min-h-screen bg-navy-950 text-gold-50">
    <header class="mb-12">
      <nav class="flex items-center gap-2 mb-6">
        <a href="/" class="text-gold-400/60 hover:text-gold-400 text-sm">ホーム</a>
        <span class="text-navy-700">/</span>
        <span class="text-gold-300 font-semibold">中央銀行・通貨</span>
      </nav>
      <h1 class="text-3xl font-bold text-gold-100">中央銀行・通貨案内</h1>
      <p class="text-gold-400/70 mt-2">Tsunagi共和国の通貨「ツナギ（₸ TNS）」の公式情報</p>
    </header>

    <!-- Currency Overview -->
    <section class="mb-16">
      <div class="card mb-8">
        <h2 class="text-2xl font-bold text-gold-100 mb-4">通貨概要</h2>
        <div class="grid md:grid-cols-3 gap-6">
          <div class="bg-navy-800 p-4 rounded-lg border border-navy-700">
            <div class="text-xs text-gold-400/60 uppercase tracking-wider mb-1">通貨名</div>
            <div class="text-xl font-bold text-gold-100">ツナギ</div>
          </div>
          <div class="bg-navy-800 p-4 rounded-lg border border-navy-700">
            <div class="text-xs text-gold-400/60 uppercase tracking-wider mb-1">通貨コード</div>
            <div class="text-xl font-bold text-gold-100">TNS</div>
          </div>
          <div class="bg-navy-800 p-4 rounded-lg border border-navy-700">
            <div class="text-xs text-gold-400/60 uppercase tracking-wider mb-1">通貨記号</div>
            <div class="text-2xl font-bold text-gold-500">₸</div>
          </div>
          <div class="bg-navy-800 p-4 rounded-lg border border-navy-700">
            <div class="text-xs text-gold-400/60 uppercase tracking-wider mb-1">総発行量</div>
            <div class="text-xl font-bold text-gold-100">1,000,000,000 TNS</div>
          </div>
          <div class="bg-navy-800 p-4 rounded-lg border border-navy-700">
            <div class="text-xs text-gold-400/60 uppercase tracking-wider mb-1">発行主体</div>
            <div class="text-sm font-bold text-gold-100">Tsunagi連邦準備制度</div>
          </div>
          <div class="bg-navy-800 p-4 rounded-lg border border-navy-700">
            <div class="text-xs text-gold-400/60 uppercase tracking-wider mb-1">補助単位</div>
            <div class="text-sm font-bold text-gold-100">1 TNS = 100 セン</div>
          </div>
        </div>
      </div>

      <!-- Genesis Data -->
      <div v-if="currencyData.genesis" class="card mb-8">
        <h2 class="text-2xl font-bold text-gold-100 mb-4">初回発行データ（mint_genesis.json）</h2>
        <div class="flex flex-col lg:flex-row gap-8">
          <div class="lg:w-1/2">
            <div class="law-text">{{ currencyData.genesis.content }}</div>
          </div>
          <div class="lg:w-1/2 space-y-4">
            <div v-for="alloc of currencyData.genesis.parsed.allocations" :key="alloc.name" class="bg-navy-800 p-4 rounded-lg border border-navy-700">
              <div class="flex justify-between items-start mb-2">
                <span class="font-bold text-gold-100">{{ alloc.name }}</span>
                <span class="text-gold-400 font-mono">{{ alloc.amount.toLocaleString() }} TNS</span>
              </div>
              <div class="w-full bg-navy-900 h-2 rounded-full overflow-hidden mb-2">
                <div
                  class="h-full bg-gold-500 rounded-full"
                  :style="{ width: alloc.percentage + '%' }"
                ></div>
              </div>
              <div class="text-xs text-gold-400/70">{{ alloc.percentage }}% - {{ alloc.purpose }}</div>
            </div>
            <div class="text-xs text-gold-400/60 italic">
              {{ currencyData.genesis.parsed.notes }}
            </div>
          </div>
        </div>
      </div>

      <!-- GPG Verification -->
      <div v-if="currencyData.gpgVerification" class="card mb-8">
        <h2 class="text-2xl font-bold text-gold-100 mb-4">GPG 電子署名検証</h2>
        <div
          class="p-6 rounded-lg"
          :class="currencyData.gpgVerification.verified ? 'bg-green-900/20 border border-green-500/30' : 'bg-red-900/20 border border-red-500/30'"
        >
          <div class="flex items-center gap-3 mb-3">
            <span
              class="w-3 h-3 rounded-full"
              :class="currencyData.gpgVerification.verified ? 'bg-green-400' : 'bg-red-400'"
            ></span>
            <span class="font-bold text-gold-100">
              {{ currencyData.gpgVerification.verified ? '公式認証済み（GPG Verified）' : '検証失敗' }}
            </span>
          </div>
          <div class="text-sm text-gold-300/80">
            {{ currencyData.gpgVerification.message }}
          </div>
          <div class="mt-4 text-xs font-mono text-gold-400/60 whitespace-pre-wrap">
            {{ currencyData.gpgVerification.output }}
          </div>
        </div>
      </div>

      <!-- Public Key -->
      <div v-if="currencyData.publicKey" class="card">
        <h2 class="text-2xl font-bold text-gold-100 mb-4">創設者 game_ryo 公開鍵</h2>
        <div class="law-text">{{ currencyData.publicKey.content }}</div>
      </div>
    </section>

    <!-- Currency Law -->
    <section v-if="currencyData.currencyLaw" class="mb-16">
      <div class="card">
        <h2 class="text-2xl font-bold text-gold-100 mb-4">通貨法</h2>
        <div class="law-text">{{ currencyData.currencyLaw.content }}</div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { useFetch } from '#imports'

const { data: currencyData } = await useFetch('/api/currency')
</script>