<template>
  <div class="min-h-screen bg-navy-950 text-gold-50">
    <header class="mb-12">
      <nav class="flex items-center gap-2 mb-6">
        <a href="/" class="text-gold-400/60 hover:text-gold-400 text-sm">ホーム</a>
        <span class="text-navy-700">/</span>
        <span class="text-gold-300 font-semibold">法令データベース</span>
      </nav>
      <h1 class="text-3xl font-bold text-gold-100">法令データベース</h1>
      <p class="text-gold-400/70 mt-2">Tsunagi共和国の公式法令を閲覧・検索できます。</p>
    </header>

    <div class="grid lg:grid-cols-12 gap-8">
      <!-- Sidebar: Law List -->
      <aside class="lg:col-span-3 space-y-4">
        <div class="sticky top-6">
          <h3 class="text-sm font-bold text-gold-400 uppercase tracking-wider mb-4">法令一覧</h3>
          <ul class="space-y-2">
            <li v-for="law in laws" :key="law.id">
              <a
                :href="`/laws?id=${law.id}`"
                class="block px-4 py-3 rounded-lg text-sm font-medium transition-colors"
                :class="selectedLawId === law.id ? 'bg-gold-500/10 text-gold-400 border border-gold-500/30' : 'text-gold-300/70 hover:bg-navy-800 hover:text-gold-400'"
              >
                {{ law.title }}
              </a>
            </li>
          </ul>
        </div>
      </aside>

      <!-- Main: Law Content -->
      <main class="lg:col-span-9">
        <div v-if="selectedLaw" class="card">
          <div class="flex justify-between items-start mb-6">
            <div>
              <h2 class="text-2xl font-bold text-gold-100 mb-1">{{ selectedLaw.title }}</h2>
              <div class="text-xs text-gold-400/60 uppercase tracking-wider">{{ selectedLaw.id }}</div>
            </div>
            <button
              class="text-sm font-semibold text-gold-400 hover:text-gold-300 flex items-center gap-1"
              @click="copyContent"
            >
              コピー <span>📋</span>
            </button>
          </div>
          <div class="law-text">{{ selectedLaw.content }}</div>
        </div>
        <div v-elseIf="laws.length > 0 && !selectedLawId" class="card py-20 text-center">
          <div class="text-gold-500 text-4xl mb-4">📜</div>
          <h3 class="text-xl font-bold text-gold-100 mb-2">法令を選択してください</h3>
          <p class="text-gold-400/70 text-sm">左側の一覧から閲覧したい法令を選択してください。</p>
        </div>
        <div v-else class="card py-20 text-center text-gold-400/60">
          法令データが見つかりません。
        </div>
      </main>
    </div>
  </div>
</template>

<script setup>
import { useFetch } from '#imports'

const { data: lawsData } = await useFetch('/api/laws')
const laws = lawsData.value?.laws || []

const selectedLawId = useState('selectedLawId', () => '')
const selectedLaw = useState('selectedLaw', () => null)

// URL パラメータから法令 ID を取得
const route = useRoute()
if (route.query.id && !selectedLawId.value) {
  selectedLawId.value = route.query.id as string
}

// 法令選択時のコンテンツ取得
watch(
  () => selectedLawId.value,
  async (newId) => {
    if (newId) {
      const { data } = await useFetch(`/api/laws/${newId}`)
      selectedLaw.value = data.value
    } else {
      selectedLaw.value = null
    }
  },
  { immediate: true }
)

const copyContent = () => {
  if (selectedLaw.value) {
    navigator.clipboard.writeText(selectedLaw.value.content)
  }
}
</script>