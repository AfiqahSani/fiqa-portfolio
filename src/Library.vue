<script setup lang="ts">
type Book = {
  title: string
  author: string
  year: string
  note: string
  color: string
  wide?: boolean
}

const books: Book[] = [
  { title: 'The Midnight Library', author: 'Matt Haig', year: '2020', note: 'For the doors we never opened.', color: 'book-coral', wide: true },
  { title: 'Atomic Habits', author: 'James Clear', year: '2018', note: 'Small changes, repeated.', color: 'book-lime' },
  { title: 'Tomorrow, and Tomorrow, and Tomorrow', author: 'Gabrielle Zevin', year: '2022', note: 'Friendship as a creative practice.', color: 'book-blue', wide: true },
  { title: 'The Creative Act', author: 'Rick Rubin', year: '2023', note: 'A gentle push to begin.', color: 'book-pink' },
  { title: 'Educated', author: 'Tara Westover', year: '2018', note: 'A life rebuilt through learning.', color: 'book-gold' },
  { title: 'The Alchemist', author: 'Paulo Coelho', year: '1988', note: 'Keep going towards the thing.', color: 'book-sage' },
  { title: 'The Little Prince', author: 'Antoine de Saint-Exupery', year: '1943', note: 'The things that matter are quiet.', color: 'book-violet' },
  { title: 'The Design of Everyday Things', author: 'Don Norman', year: '1988', note: 'Good design disappears into use.', color: 'book-sky' },
]
</script>

<template>
  <div class="min-h-screen overflow-hidden bg-ink text-paper selection:bg-lime selection:text-ink">
    <header class="border-b border-paper/20">
      <div class="site-container flex min-h-20 items-center justify-between gap-6">
        <a class="flex items-center gap-3 font-bold tracking-tight" href="#top">
          <span class="grid size-8 place-items-center rounded-full border border-paper font-mono text-[10px]">AS</span>
          <span>Afiqah Sani</span>
        </a>
        <a class="font-mono text-[10px] uppercase tracking-wider text-paper/60 transition hover:text-coral" href="#top">Back home <span class="text-coral">↗</span></a>
      </div>
    </header>

    <main id="library" class="site-container py-20 md:py-32">
      <section class="section-rule reveal">
        <p class="eyebrow">03 — Library</p>
        <div>
          <h1>Books I've<br><span class="font-display italic text-lime">carried with me.</span></h1>
          <p class="mt-8 max-w-md text-base leading-7 text-paper/60">A little virtual shelf of stories, ideas, and pages that have stayed with me after I closed the book.</p>
        </div>
      </section>

      <section class="library-shelf mt-20 md:mt-28" aria-label="Bookshelf">
        <div class="library-shelf-label flex items-end justify-between">
          <span class="font-mono text-[10px] uppercase tracking-wider text-paper/50">Afiqah's reading room</span>
          <span class="font-mono text-[10px] text-paper/50">{{ books.length }} books / and counting</span>
        </div>
        <div class="book-grid">
          <article v-for="(book, index) in books" :key="book.title" class="book-card reveal" :class="[book.color, { 'book-wide': book.wide }]">
            <div class="book-cover">
              <span class="book-index">0{{ index + 1 }}</span>
              <h2>{{ book.title }}</h2>
              <span class="book-author">{{ book.author }}</span>
            </div>
            <div class="book-info">
              <span>{{ book.year }}</span>
              <p>{{ book.note }}</p>
            </div>
          </article>
        </div>
        <div class="shelf-bottom"></div>
      </section>
    </main>

    <footer class="site-container flex flex-col gap-4 border-t border-paper/20 py-7 font-mono text-[9px] uppercase tracking-wider text-paper/45 sm:flex-row sm:items-center sm:justify-between">
      <span>© 2026 Afiqah Sani</span>
      <span>Designed with intent / Built with care</span>
      <a class="text-paper transition hover:text-coral" href="#top">Back to top ↑</a>
    </footer>
  </div>
</template>