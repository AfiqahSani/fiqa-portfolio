<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import Interests from './Interests.vue'
import Library from './Library.vue'

const menuOpen = ref(false)
const currentPage = ref(window.location.hash.slice(1) || 'home')

const updatePage = () => {
  currentPage.value = window.location.hash.slice(1) || 'home'
  menuOpen.value = false
}

onMounted(() => window.addEventListener('hashchange', updatePage))
onUnmounted(() => window.removeEventListener('hashchange', updatePage))
</script>

<template>
  <Interests v-if="currentPage === 'interests'" />
  <Library v-else-if="currentPage === 'library'" />
  <div v-else class="min-h-screen overflow-hidden bg-ink text-paper selection:bg-lime selection:text-ink">
    <header class="border-b border-paper/20">
      <div class="site-container flex min-h-20 items-center justify-between gap-6">
        <a class="flex items-center gap-3 font-bold tracking-tight" href="#top" @click="menuOpen = false">
          <span class="grid size-8 place-items-center rounded-full border border-paper font-mono text-[10px]">AS</span>
          <span>Afiqah Sani</span>
        </a>
        <button class="menu-toggle rounded-full border border-paper/30 px-4 py-2 font-mono text-[10px] uppercase tracking-wider md:hidden" type="button" @click="menuOpen = !menuOpen">
          {{ menuOpen ? 'Close' : 'Menu' }}
        </button>
        <nav class="hidden items-center gap-8 font-mono text-[10px] uppercase tracking-wider text-paper/60 md:flex" aria-label="Main navigation">
          <a class="transition hover:text-coral" href="#work">Work</a>
          <a class="transition hover:text-coral" href="#interests">Interests</a>
          <a class="transition hover:text-coral" href="#library">Library</a>
        </nav>
        <span class="hidden items-center gap-3 font-mono text-[9px] uppercase tracking-wider text-paper/60 lg:flex"><i class="spinner-grow" role="status" aria-label="Availability status"></i> Not Sure Yet</span>
      </div>
      <nav v-if="menuOpen" class="site-container flex flex-col gap-4 pb-6 font-mono text-xs uppercase tracking-wider text-paper/70 md:hidden" aria-label="Mobile navigation">
        <a href="#work" @click="menuOpen = false">Work</a>
        <a href="#interests" @click="menuOpen = false">Interests</a>
        <a href="#library" @click="menuOpen = false">Library</a>
      </nav>
    </header>

    <main id="top">
      <section class="site-container grid items-center gap-14 py-20 md:min-h-[720px] md:grid-cols-[1.1fr_.9fr] md:py-24">
        <div class="reveal">
          <p class="eyebrow">Just a soft girl in tech world <span>Based in Malaysia</span></p>
          
        </div>
        
      </section>

      <section id="work" class="site-container py-24 md:py-36">
        <div class="section-rule reveal">
          <p class="eyebrow">01 — Selected work</p>
          <h2>A few things<br><span class="font-display italic text-lime">I've made.</span></h2>
        </div>
      </section>

    </main>

    <footer class="site-container flex flex-col gap-4 border-t border-paper/20 py-7 font-mono text-[9px] uppercase tracking-wider text-paper/45 sm:flex-row sm:items-center sm:justify-between">
      <span>© 2026 Afiqah Sani</span>
      <span>Designed with intent / Built with care</span>
      <a class="text-paper transition hover:text-coral" href="#top">Back to top ↑</a>
    </footer>
  </div>
</template>
