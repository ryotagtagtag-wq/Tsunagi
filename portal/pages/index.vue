<template>
  <div class="min-h-screen bg-navy-950 text-gold-50">
    <!-- Hero Section -->
    <section class="relative bg-navy-900 border-b border-navy-800 py-20 md:py-32 overflow-hidden">
      <div class="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1920&q=80')] opacity-10"></div>
      <div class="container mx-auto px-6 relative z-10 text-center">
        <div class="official-seal inline-block mb-6">
          Tsunagi共和国 公式ポータル
        </div>
        <h1 class="text-5xl md:text-7xl font-bold leading-tight mb-6 text-gold-100">
          Tsunagi共和国
        </h1>
        <div class="text-xl md:text-2xl font-light text-gold-300 mb-8 max-w-2xl mx-auto">
          国是：<span class="italic text-gold-400">自由と調和</span>
        </div>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="/laws" class="btn-primary">法令データベース</a>
          <a href="/currency" class="bg-navy-800 border border-gold-500 text-gold-400 hover:bg-gold-500 hover:text-navy-900 px-8 py-3 font-bold rounded-lg transition-colors duration-300">中央銀行・通貨</a>
        </div>
      </div>
    </section>

    <!-- Government Branches -->
    <section class="container mx-auto px-6 py-20">
      <h2 class="text-center mb-12">連邦政府の公式機関</h2>
      <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <CardItem
          title="行政府（大統領・内閣）"
          icon="🏛"
          description="大統領が行政府を統率し、7つの官庁（国務・財務・国防・法務・内務・商務・労働）を所掌します。"
          href="/laws?id=government"
        />
        <CardItem
          title="立法府（連邦議会）"
          icon="🏛"
          description="上院（構成員各2名）と下院（人口比例）の二院制。法律の制定と予算審議を行います。"
          href="/laws?id=government"
        />
        <CardItem
          title="司法府（連邦裁判所）"
          icon="⚖"
          description="最高裁判所・控訴裁判所・地方裁判所の三級。民事・刑事の審理を行います。"
          href="/justice"
        />
        <CardItem
          title="中央銀行（連邦準備制度）"
          icon="🏦"
          description="独自通貨「ツナギ（₸ TNS）」の発行・流通・管理を行う独立機関です。"
          href="/currency"
        />
      </div>
    </section>

    <!-- Latest News -->
    <section class="bg-navy-900 border-t border-navy-800 py-20">
      <div class="container mx-auto px-6">
        <div class="flex justify-between items-end mb-8">
          <h2 class="text-2xl font-bold">連邦官報・最新ニュース</h2>
          <a href="/laws" class="text-sm text-gold-400 hover:text-gold-300 underline">一覧を見る</a>
        </div>
        <div class="grid md:grid-cols-3 gap-6">
          <NewsItem
            title="通貨法が成立"
            date="2026-12-24"
            excerpt="通貨法が両院で可決・公布されました。Tsunagi連邦準備制度による独自通貨「ツナギ（₸ TNS）」の発行・管理体制が整備されました。"
            href="/currency"
          />
          <NewsItem
            title="初回造幣（mint_genesis）が発行"
            date="2026-12-24"
            excerpt="総発行量1,000,000,000 TNSの初回発行データが創設者 game_ryo の GPG 電子署名により正式発行されました。"
            href="/currency"
          />
          <NewsItem
            title="民事訴訟が確定"
            date="2026-12-24"
            excerpt="田中健太 vs リナ・サトウ 損害賠償請求訴訟の控訴審判決が確定しました。賠償額60,000 TNSの支払命令が出ました。"
            href="/justice"
          />
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
const CardItem = {
  props: ['title', 'icon', 'description', 'href'],
  template: `
    <div class="card group">
      <div class="text-gold-500 text-4xl mb-4">{{ icon }}</div>
      <h3 class="text-xl font-bold text-gold-100 mb-2">{{ title }}</h3>
      <p class="text-gold-300/70 text-sm mb-4">{{ description }}</p>
      <a :href="href" class="text-sm font-semibold text-gold-400 hover:text-gold-300 flex items-center gap-1">
        詳細を見る <span>→</span>
      </a>
    </div>
  `
}

const NewsItem = {
  props: ['title', 'date', 'excerpt', 'href'],
  template: `
    <div class="card">
      <div class="flex justify-between items-start mb-3">
        <span class="badge">{{ date }}</span>
      </div>
      <h3 class="text-lg font-bold text-gold-100 mb-2">{{ title }}</h3>
      <p class="text-gold-300/70 text-sm mb-4">{{ excerpt }}</p>
      <a :href="href" class="text-sm font-semibold text-gold-400 hover:text-gold-300 flex items-center gap-1">
        詳細を見る <span>→</span>
      </a>
    </div>
  `
}
</script>