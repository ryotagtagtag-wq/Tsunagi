<template>
  <div class="min-h-screen bg-navy-950 text-gold-50">
    <!-- Navigation Header -->
    <header class="border-b border-navy-800 bg-navy-900/90 backdrop-blur-md sticky top-0 z-50">
      <nav class="container mx-auto px-6 py-4">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <!-- Logo -->
          <div class="flex items-center gap-3 cursor-pointer" :class="{ 'cursor-pointer': true }" @click="$to('/')">
            <div class="w-8 h-8 bg-gold-500 rounded flex items-center justify-center text-navy-900 font-bold text-xs tracking-widest">
              T
            </div>
            <div>
              <div class="text-lg font-bold tracking-tight leading-none">Tsunagi共和国</div>
              <div class="text-xs text-gold-400/70 tracking-wide uppercase">Republic of Tsunagi</div>
            </div>
          </div>

          <!-- Desktop Menu -->
          <div class="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="/" class="text-gold-300 hover:text-gold-400 transition-colors">ホーム</a>
            <a href="/laws" class="text-gold-300 hover:text-gold-400 transition-colors">法令データベース</a>
            <a href="/currency" class="text-gold-300 hover:text-gold-400 transition-colors">中央銀行・通貨</a>
            <a href="/justice" class="text-gold-300 hover:text-gold-400 transition-colors">司法・判例</a>
          </div>

          <!-- Mobile Menu Button -->
          <div class="md:hidden">
            <button class="text-gold-300 hover:text-gold-400">
              <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </nav>
    </header>

    <!-- Main Content -->
    <main class="container mx-auto px-6 py-8 max-w-7xl">
      <slot />
    </main>

    <!-- Footer -->
    <footer class="border-t border-navy-800 bg-navy-900 mt-auto py-12">
      <div class="container mx-auto px-6">
        <div class="border-b border-navy-800 pb-8 mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <div class="text-lg font-bold tracking-tight leading-none">Tsunagi共和国</div>
            <div class="text-sm text-gold-400/70 tracking-wide uppercase mt-2">Republic of Tsunagi</div>
          </div>
          <div class="flex gap-6 text-sm text-gold-400/60">
            <a href="/" class="hover:text-gold-300 transition-colors">ホーム</a>
            <a href="/laws" class="hover:text-gold-300 transition-colors">法令データベース</a>
            <a href="/currency" class="hover:text-gold-300 transition-colors">中央銀行・通貨</a>
            <a href="/justice" class="hover:text-gold-300 transition-colors">司法・判例</a>
          </div>
        </div>

        <!-- Constitutional Disclaimer -->
        <div class="bg-navy-900 border border-navy-700 rounded-lg p-6 mt-8">
          <div class="flex items-start gap-3">
            <div class="w-6 h-6 rounded-full bg-gold-500/20 text-gold-400 flex items-center justify-center text-xs font-bold mt-0.5">
              ℹ
            </div>
            <div class="text-sm text-gold-300/80 leading-relaxed">
              <strong class="text-gold-400">憲法第26条：</strong>
              本国はアメリカ合衆国をモデルとした連邦・大統領制の仮想国家であり、現実の法的効力を持たない。
              本サイトの情報は、Tsunagi共和国（仮想国家）内における規範範囲に限定される。
            </div>
          </div>
        </div>

        <div class="mt-8 text-center text-xs text-gold-500/60">
          Tsunagi共和国 公式ポータルサイト &copy; 2026 game_ryo / kai
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
// Page title can be set by child pages
definePageMeta({
  layout: 'default'
})
</script>