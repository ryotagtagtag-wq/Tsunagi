<template>
  <div class="min-h-screen bg-navy-950 text-gold-50">
    <header class="mb-12">
      <nav class="flex items-center gap-2 mb-6">
        <a href="/" class="text-gold-400/60 hover:text-gold-400 text-sm">ホーム</a>
        <span class="text-navy-700">/</span>
        <span class="text-gold-300 font-semibold">司法・確定判例</span>
      </nav>
      <h1 class="text-3xl font-bold text-gold-100">司法・確定判例</h1>
      <p class="text-gold-400/70 mt-2">連邦裁判所の案内と、これまでの刑事訴訟・民事訴訟の確定判決記録アーカイブ</p>
    </header>

    <div class="grid lg:grid-cols-12 gap-8">
      <!-- Sidebar: Court Info -->
      <aside class="lg:col-span-3 space-y-4">
        <div class="sticky top-6">
          <div class="card">
            <h3 class="text-lg font-bold text-gold-100 mb-3">連邦裁判所</h3>
            <div class="space-y-3 text-sm text-gold-300/70">
              <p><span class="font-semibold text-gold-400">最高裁判所：</span>連邦裁判所の最高裁判所</div>
              <div class="font-semibold text-gold-400">控訴裁判所：</div>
              <div class="pl-4 text-gold-400/70">地方裁判所の判決に対する控訴を審理</div>
              <div class="font-semibold text-gold-400">地方裁判所：</div>
              <div class="pl-4 text-gold-400/70">第一審の連邦裁判所</div>
            </div>
            <div class="mt-4 pt-4 border-t border-navy-700">
              <div class="text-xs text-gold-400/60 uppercase tracking-wider mb-2">司法の原則</div>
              <ul class="text-sm text-gold-400/70 space-y-1 list-disc pl-4">
                <li>公正な裁判を受ける権利（憲法第22条）</li>
                <li>弁明の機会と連邦裁判所救済請求権（憲法第23条）</li>
                <li>二重危険禁止</li>
                <li>自己対罪拒絶権</li>
              </ul>
            </div>
          </div>
        </div>
      </aside>

      <!-- Main: Case List -->
      <main class="lg:col-span-9 space-y-6">
        <div v-for="caseItem of cases" :key="caseItem.id" class="card">
          <div class="flex justify-between items-start mb-4">
            <div>
              <h3 class="text-xl font-bold text-gold-100">{{ caseItem.title }}</h3>
              <div class="flex gap-2 mt-1">
                <span class="badge" :class="caseItem.type === 'judgment' ? 'bg-green-900/20 text-green-400 border-green-500/30' : 'bg-blue-900/20 text-blue-400 border-blue-500/30'">
                  {{ caseItem.typeLabel }}
                </span>
              </div>
            </div>
          </div>
          <div class="law-text">{{ caseItem.content }}</div>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup>
import { useFetch } from '#imports'

const { data: justiceData } = await useFetch('/api/justice')
const cases = justiceData.value?.cases || []

const typeLabels = {
  judgment: '判決',
  complaint: '訴状',
  answer: '答弁書',
  statement: '意見陳述',
  other: 'その他'
}
</script>