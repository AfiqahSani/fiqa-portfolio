<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import Interests from './Interests.vue'
import Library from './Library.vue'

const menuOpen = ref(false)
const currentPage = ref(window.location.hash.slice(1) || 'home')
const navItems = [
  { name: 'Selected Projects', href: '#work', iconClass: 'work' },
  { name: 'Interests', href: '#interests', iconClass: 'interests' },
  { name: 'Library', href: '#library', iconClass: 'library' },
]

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
    <div class="flex min-h-screen flex-col md:flex-row">
      <aside class="hidden min-h-screen w-52 shrink-0 border-r border-paper/20 bg-[#1d1d1d] px-5 py-7 md:flex md:flex-col md:justify-between">
        <div class="flex flex-col gap-10">
          <div class="flex flex-col gap-2">
            <a class="flex items-center gap-3 font-bold tracking-tight" href="#top" @click="menuOpen = false">
              <span class="grid size-8 place-items-center rounded-full border border-paper font-mono text-[10px]">AS</span>
              <span>Afiqah Sani</span>
            </a>
            <span class="flex items-center gap-3 pl-11 font-mono text-[9px] uppercase tracking-wider text-paper/60"><i class="spinner-grow" role="status" aria-label="Availability status"></i> Not Sure Yet</span>
          </div>

          <nav class="pixel-nav" aria-label="Main navigation">
            <a v-for="item in navItems" :key="item.name" :href="item.href" class="pixel-nav-item" :class="item.iconClass" @click="menuOpen = false">
              <span class="pixel-icon" aria-hidden="true"></span>
              <span>{{ item.name }}</span>
            </a>
          </nav>
        </div>
      </aside>

      <div class="flex flex-1 flex-col">
        <header class="border-b border-paper/20 md:hidden">
          <div class="site-container flex min-h-20 items-center justify-between gap-6 py-6">
            <a class="flex items-center gap-3 font-bold tracking-tight" href="#top" @click="menuOpen = false">
              <span class="grid size-8 place-items-center rounded-full border border-paper font-mono text-[10px]">AS</span>
              <span>Afiqah Sani</span>
            </a>
            <button class="menu-toggle rounded-full border border-paper/30 px-4 py-2 font-mono text-[10px] uppercase tracking-wider" type="button" @click="menuOpen = !menuOpen">
              {{ menuOpen ? 'Close' : 'Menu' }}
            </button>
          </div>

          <nav v-if="menuOpen" class="site-container pixel-nav mobile-pixel-nav" aria-label="Mobile navigation">
            <a v-for="item in navItems" :key="item.name" :href="item.href" class="pixel-nav-item" :class="item.iconClass" @click="menuOpen = false">
              <span class="pixel-icon" aria-hidden="true"></span>
              <span>{{ item.name }}</span>
            </a>
          </nav>
        </header>

        <main id="top" class="flex-1">
          <section class="site-container hero-spotlight grid items-center gap-4 py-30 md:min-h-[720px] md:grid-cols-[1.15fr_.85fr] md:py-34">
            <div class="reveal hero-copy">
              <p class="hero-line"><span class="wave-hand" aria-label="Waving hand" role="img">👋</span> Hello there!</p>
              <h1 class="hero-name">I'm Afiqah Sani. I was a Software Engineer for almost 4 years at Dell Technologies, then moved into a different sector :D. Currently, I am an IT Officer focusing on <span class="typing-text">Digital Transformation.</span></h1>
            </div>
          </section>

          <section id="work" class="site-container py-24 md:py-36">
            <div class="section-rule reveal">
              <p class="eyebrow">Achievements and past projects</p>
              <h2>A few things<br><span class="font-display italic text-lime">Selected Projects</span></h2>
            </div>
          </section>
        </main>

        <footer class="site-container flex flex-col gap-4 border-t border-paper/20 py-7 font-mono text-[9px] uppercase tracking-wider text-paper/45 sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 AS</span>
          <span>Passionate About Data, Driven by Impact</span>
          <a class="text-paper transition hover:text-coral" href="#top">Back to top ↑</a>
        </footer>
      </div>
    </div>
  </div>
</template>
