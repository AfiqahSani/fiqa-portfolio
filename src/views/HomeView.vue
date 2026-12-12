<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'

type Project = {
  id: string
  title: string
  category: string
  type: 'Experiments' | 'Experience'
  status: string
  visual: 'archive' | 'workflow' | 'language' | 'enterprise'
  description: string
  challenge: string
  approach: string
  architecture: string[]
  technologies: string
  reflection: string
}

const navigation = ['Index', 'About', 'Work', 'Books', 'Contact', 'Games']
const active = ref('Index')
const dark = ref(false)
const menuOpen = ref(false)
const projectFilter = ref<'All' | 'Experiments' | 'Experience'>('All')
const selectedProject = ref<Project | null>(null)
const scrollProgress = ref(0)
const portraitUrl = `${import.meta.env.BASE_URL}images/hijabi-fit-check.jpg`

const projects: Project[] = [
  {
    id: '01',
    title: 'Heritage360',
    category: 'DATA ENGINEERING / RAG',
    type: 'Experiments',
    status: 'EXPLORATION',
    visual: 'archive',
    description: 'Historical catalogue data engineering and retrieval-augmented generation exploration.',
    challenge: 'How might a historical catalogue become easier to structure, search, and understand?',
    approach: 'A proposed study of source provenance, catalogue normalization, and grounded retrieval.',
    architecture: ['Catalogue', 'Normalize', 'Retrieve', 'Cited response'],
    technologies: 'Data processing · RAG exploration. Implementation stack to be confirmed.',
    reflection: 'Preserving context matters as much as retrieving an answer.',
  },
  {
    id: '02',
    title: 'Intelligent Meeting Workflow',
    category: 'WORKFLOW / AUTOMATION',
    type: 'Experiments',
    status: 'ONGOING EXPLORATION',
    visual: 'workflow',
    description: 'Exploring attendance, transcription, and documentation automation.',
    challenge: 'How might meeting administration become less repetitive without losing human oversight?',
    approach: 'A conceptual workflow connecting attendance records, consent-aware transcription, and reviewable documentation.',
    architecture: ['Attendance', 'Transcript', 'Draft notes', 'Human review'],
    technologies: 'Automation · Transcription · Document workflows. Tool selection to be confirmed.',
    reflection: 'Useful automation should leave a clear path for correction.',
  },
  {
    id: '03',
    title: 'Jawi Language API',
    category: 'LANGUAGE / REST API',
    type: 'Experiments',
    status: 'EXPERIMENTAL',
    visual: 'language',
    description: 'Rumi/Jawi language processing and REST API exploration.',
    challenge: 'How might language processing support a thoughtful exchange between Rumi and Jawi?',
    approach: 'A proposed exploration of text normalization, language rules, and a small, testable API surface.',
    architecture: ['Rumi input', 'Normalize', 'Language rules', 'Jawi output'],
    technologies: 'Language processing · REST API exploration. Framework and corpus to be confirmed.',
    reflection: 'Language carries nuance that a simple character mapping cannot fully capture.',
  },
  {
    id: '04',
    title: 'Enterprise Software Modernization',
    category: 'ENTERPRISE / ENGINEERING',
    type: 'Experience',
    status: 'PROFESSIONAL PERSPECTIVE',
    visual: 'enterprise',
    description: 'Enterprise deployment, automation, modernization, and data reporting experience at Dell Technologies.',
    challenge: 'Working within the complexity of enterprise software delivery and reporting.',
    approach: 'Experience spanning deployment automation, modernization, and data reporting.',
    architecture: ['Plan', 'Validate', 'Deploy', 'Observe'],
    technologies: 'Enterprise engineering · Deployment automation · Data reporting. No proprietary stack disclosed.',
    reflection: 'Reliable engineering depends on clear processes and an understanding of the wider system.',
  },
]

const toolkit = [
  ['Engineering', 'Python', 'TypeScript', 'Angular', 'PowerShell', 'SQL', 'Vue.js'],
  ['Automation', 'Intune', 'Power Automate', 'Google Apps Script'],
  ['Data & AI', 'Power BI', 'Data Processing', 'RAG Exploration'],
  ['Tools', 'Git', 'GitHub', 'VS Code', 'Microsoft SQL Server', 'DBeaver', 'Greenplum', 'Postman'],
]

const books = [
  { title: 'Pride and Prejudice', author: 'Jane Austen', theme: 'CLASSICS', note: "It's always 'wyd' and never 'yhbmbasaililily.inwtbpfytdo'" },
  { title: 'Atomic Habits', author: 'James Clear', theme: 'SYSTEMS / PRACTICE', note: 'Small changes, repeated.' },
  { title: 'Powerless', author: 'Lauren Roberts', theme: 'FANTASY', note: 'Whats your favourite color? Mine is blue. (iykyk)' },
  { title: 'All The Bright Places', author: 'Jennifer Niven', theme: 'CONNECTION / PEOPLE', note: 'DO,IWATYAMTF.' },
]

const filteredProjects = computed(() =>
  projects.filter(project => projectFilter.value === 'All' || project.type === projectFilter.value),
)

function toggleTheme() {
  dark.value = !dark.value
  localStorage.setItem('portfolio-theme', dark.value ? 'dark' : 'light')
}

function handleScroll() {
  const height = document.documentElement.scrollHeight - window.innerHeight
  scrollProgress.value = height > 0 ? window.scrollY / height : 0
}

let sectionObserver: IntersectionObserver | null = null
let revealObserver: IntersectionObserver | null = null

onMounted(() => {
  dark.value = localStorage.getItem('portfolio-theme') === 'dark'
  window.addEventListener('scroll', handleScroll, { passive: true })
  sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        active.value = entry.target.id.charAt(0).toUpperCase() + entry.target.id.slice(1)
      }
    })
  }, { rootMargin: '-15% 0px -55% 0px' })
  navigation.forEach(item => {
    const section = document.getElementById(item.toLowerCase())
    if (section) sectionObserver?.observe(section)
  })
  revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible')
        revealObserver?.unobserve(entry.target)
      }
    })
  }, { threshold: 0.08 })
  document.querySelectorAll('.reveal').forEach(element => revealObserver?.observe(element))
  handleScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  sectionObserver?.disconnect()
  revealObserver?.disconnect()
})

function closeModal(event: KeyboardEvent) {
  if (event.key === 'Escape') selectedProject.value = null
}

function closeModalBackdrop(event: MouseEvent) {
  if (event.target === event.currentTarget) selectedProject.value = null
}

onMounted(() => window.addEventListener('keydown', closeModal))
onUnmounted(() => window.removeEventListener('keydown', closeModal))
</script>

<template>
  <div class="portfolio" :class="{ 'theme-dark': dark }">
    <header class="site-header">
      <div class="header-inner">
        <a href="#index" class="brand" aria-label="Afiqah Sani home">
          <span>AS<span class="brand-dot">.</span></span>
          <span class="brand-detail">AFIQAH SANI<br>TECH ENTHUSIAST</span>
        </a>
        <div class="header-actions">
          <nav class="desktop-nav" aria-label="Main navigation">
            <a v-for="item in navigation" :key="item" :href="`#${item.toLowerCase()}`" :aria-current="active === item ? 'page' : undefined" @click="active = item">
              <span v-if="active === item" class="nav-dot"></span>{{ item }}
            </a>
          </nav>
          <button class="theme-toggle" type="button" :aria-label="`Switch to ${dark ? 'light' : 'dark'} theme`" :aria-pressed="dark" @click="toggleTheme">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16Z"/></svg>
          </button>
          <button class="menu-toggle" type="button" :aria-expanded="menuOpen" @click="menuOpen = !menuOpen">{{ menuOpen ? 'Close −' : 'Menu +' }}</button>
        </div>
      </div>
      <nav v-if="menuOpen" class="mobile-nav" aria-label="Mobile navigation">
        <a v-for="item in navigation" :key="item" :href="`#${item.toLowerCase()}`" @click="menuOpen = false">{{ item }}</a>
      </nav>
      <div class="reading-progress" :style="{ transform: `scaleX(${scrollProgress})` }"></div>
    </header>

    <main>
      <section id="index" class="hero">
        <div class="hero-backdrop" aria-hidden="true">LOGIC/IMAGINATION</div>
        <div class="hero-accent" aria-hidden="true"></div>
        <div class="hero-meta">
          <span class="status"><i></i>A work in progress. Always.</span>
          <span class="volume">Personal portfolio — Vol. 03</span>
        </div>
        <div class="hero-grid">
          <div class="hero-copy">
            <!-- <p class="hero-kicker"><i></i></p> -->
            <h1>Somewhere between<br><em>logic</em> &amp; <em>imagination.</em></h1>
            <div class="hero-description">
              <span>(01)</span>
              <div>
                <p>I enjoy design systems, explore intelligence, and turn complex ideas into meaningful digital experiences.</p>
                <a class="text-link" href="#work">Explore my world <span>↗</span></a>
              </div>
            </div>
          </div>
        </div>
        <div class="hero-footer">
          <p>SOFTWARE ENGINEERING <b>/</b> DIGITAL TRANSFORMATION <b>/</b> AI EXPLORATION</p>
          <span>◎ BASED IN MALAYSIA</span>
          <a href="#about">SCROLL TO EXPLORE <span>↓</span></a>
        </div>
      </section>

      <section id="about" class="about-section reveal">
        <div class="about-word" aria-hidden="true">HUMAN / SYSTEM</div>
        <div class="section-inner about-grid">
          <div class="portrait-column">
            <p class="section-label"><span>02</span><i></i>ABOUT / THE HUMAN ELEMENT</p>
            <div class="portrait" role="img" aria-label="Portrait of Afiqah Sani">
              <img :src="portraitUrl" alt="Afiqah Sani wearing a hijab" />
            </div>
          </div>
          <div class="about-copy">
            <h2>Tech by profession.<br><em>A curious mind by nature.</em></h2>
            <div class="about-body">
              <p>Yoohoo! I'm Afiqah Sani, a Malaysian tech enthusiast, currently working in digital transformation field. I'm interested in understanding complexity and finding a clearer, more considered way through it. Also, a HUUUGEE fan or Artemis II :3</p>
              <p>From designing better systems to exploring intelligent technologies, I follow the questions that connect people, ideas, and possibility. AI, architecture, mathematics, and space keep that curiosity in motion.</p>
            </div>
            <dl class="profile-list">
              <div><dt>Current Focus</dt><dd>Digital Transformation</dd></div>
              <div><dt>Foundation</dt><dd>Information Technology</dd></div>
              <div><dt>Interests</dt><dd>AI, Architecture, Mathematics, Space</dd></div>
              <div><dt>Approach</dt><dd>Observe / Question / Engineer / Refine</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <section id="experience" class="section-pad reveal">
        <div class="section-inner">
          <p class="section-label"><span>03</span><i></i>EXPERIENCE / A CONTINUING THREAD</p>
          <div class="experience-grid">
            <h2>Experience,<br><em>translated into perspective.</em></h2>
            <div class="timeline">
              <article>
                <i class="timeline-dot active"></i>
                <span>2025 — PRESENT</span>
                <h3>Digital Solutions/ Solutions Architect</h3>
                <p>National Digital Department (Placement at Ministry)</p>
                <p class="muted">Digital transformation, Data Analysis and automation.</p>
              </article>
              <article>
                <i class="timeline-dot"></i>
                <span>2022 — 2025</span>
                <h3>Software Engineer</h3>
                <p>Dell Technologies</p>
                <p class="muted">Enterprise engineering, software deployment automation, modernization, and data reporting.</p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <div class="marquee" aria-hidden="true"><div><span v-for="n in 6" :key="n">Observe <b>/</b> Question <b>/</b> Engineer <b>/</b> Refine <b>→</b></span></div></div>

      <section id="work" class="section-pad reveal">
        <div class="section-inner">
          <p class="section-label"><span>04</span><i></i>SELECTED WORK / IDEAS INTO SYSTEMS</p>
          <div class="work-heading">
            <h2>Built with <em>intention.</em></h2>
            <div class="filters" aria-label="Filter projects">
              <button v-for="filter in (['All', 'Experiments', 'Experience'] as const)" :key="filter" type="button" :aria-pressed="projectFilter === filter" @click="projectFilter = filter">{{ filter }}</button>
            </div>
          </div>
          <div class="project-grid">
            <article v-for="(project, index) in filteredProjects" :key="project.id" class="project-card" :class="{ offset: index % 2 === 1 }">
              <button type="button" class="project-visual" :aria-label="`Open ${project.title} case study`" @click="selectedProject = project">
                <span class="visual-label">FIG. {{ project.id }} / CONCEPT STUDY</span>
                <div v-if="project.visual === 'archive'" class="archive-study">
                  <div class="archive-head">HERITAGE360 — CATALOGUE / 001</div>
                  <svg viewBox="0 0 300 120" fill="none" aria-hidden="true"><path d="M20 105h260M40 105V60l110-45 110 45v45M30 60h240M60 60v45m30-45v45m30-45v45m30-45v45m30-45v45m30-45v45m30-45v45M115 30h70"/></svg>
                  <div class="archive-foot"><span>A record of belonging.</span><span>↗</span></div>
                </div>
                <div v-else-if="project.visual === 'workflow'" class="workflow-study">
                  <div class="workflow-head"><span>MEETING / WORKFLOW</span><span>CONCEPT</span></div>
                  <p v-for="(step, stepIndex) in ['Capture attendance', 'Transcribe with consent', 'Review & document']" :key="step"><span>0{{ stepIndex + 1 }}</span>{{ step }}<b>{{ stepIndex === 2 ? '↗' : '↓' }}</b></p>
                </div>
                <div v-else-if="project.visual === 'language'" class="language-study">
                  <div><span>Bahasa</span><b>⇄</b><span lang="ms-Arab" dir="rtl">بهاس</span></div>
                  <pre><i>// Illustrative API contract</i><br>POST /v1/convert<br>{'{ "text": "bahasa" }'}</pre>
                  <small>RUMI ↔ JAWI / A LANGUAGE EXPLORATION</small>
                </div>
                <svg v-else viewBox="0 0 360 230" class="enterprise-study" fill="none" aria-hidden="true">
                  <g transform="translate(180 116) rotate(-30)" stroke="currentColor">
                    <path v-for="n in 9" :key="`v${n}`" :d="`M${-80 + n * 20} -75v150`"/>
                    <path v-for="n in 9" :key="`h${n}`" :d="`M-80 ${-75 + n * 19}h160`"/>
                  </g>
                </svg>
              </button>
              <div class="project-meta"><span>{{ project.category }}</span><span>{{ project.status }}</span></div>
              <h3>{{ project.title }}</h3>
              <p>{{ project.description }}</p>
              <button type="button" class="text-link" @click="selectedProject = project">Read case study <span>↗</span></button>
            </article>
          </div>
        </div>
      </section>

      <div class="marquee reverse" aria-hidden="true"><div><span v-for="n in 6" :key="n">Observe <b>/</b> Question <b>/</b> Engineer <b>/</b> Refine <b>→</b></span></div></div>

      <section id="toolkit" class="section-pad reveal">
        <div class="section-inner">
          <p class="section-label"><span>05</span><i></i>SKILLS / A WORKING VOCABULARY</p>
          <h2 class="toolkit-heading">Skills are learnable.<br><em>Thinking is foundational.</em></h2>
          <div class="toolkit-grid">
            <div v-for="(group, index) in toolkit" :key="group[0]">
              <span>0{{ index + 1 }} / {{ group[0].toUpperCase() }}</span>
              <ul><li v-for="tool in group.slice(1)" :key="tool">{{ tool }}</li></ul>
            </div>
          </div>
          <p class="toolkit-note">A vocabulary for building and exploring, not a ranking of expertise. The right tool follows the problem.</p>
        </div>
      </section>

      <section id="books" class="books-section reveal">
        <div class="books-word" aria-hidden="true">BOOKS / BOOKS</div>
        <div class="section-inner section-pad">
          <p class="section-label"><span>06</span><i></i>BOOKS / A PORTABLE LIBRARY</p>
          <div class="books-heading">
            <h2>Books that I<br><em>carried with me.</em></h2>
            <p>Some books become more than references. They leave behind a question, a way of seeing, or a language for something previously unnamed.</p>
          </div>
          <div class="book-grid">
            <article v-for="(book, index) in books" :key="book.title" :class="{ alternate: index % 2 === 1 }">
              <div class="book-top"><span>BOOK / 0{{ index + 1 }}</span><i></i></div>
              <div><p>{{ book.theme }}</p><h3>{{ book.title }}</h3><span>{{ book.author }}</span></div>
              <p class="book-note">{{ book.note }}</p>
            </article>
          </div>
        </div>
      </section>

      <section id="philosophy" class="philosophy-section reveal">
        <div class="philosophy-word" aria-hidden="true">POSSIBILITY / POSSIBILITY</div>
        <div class="section-inner">
          <div class="philosophy-meta"><span>07 / JUST RANDOMW QUOTES</span><span>∴</span></div>
          <blockquote>“To understand a system<br>is to imagine what it<br><em>could become.</em>”</blockquote>
          <p><i></i>AN ONGOING PRACTICE OF CURIOSITY</p>
        </div>
      </section>

      <section id="contact" class="section-pad contact-section reveal">
        <div class="section-inner">
          <p class="section-label"><span>08</span><i></i>CONTACT / AN OPEN INVITATION</p>
          <div class="contact-grid">
            <div><h2>Have an interesting<br><em>problem to solve?</em></h2><p>A shared curiosity. A better way of doing things. An idea that doesn’t quite fit in a box. Let’s begin there.</p></div>
            <div class="contact-links">
              <a href="https://github.com/AfiqahSani">GitHub (I shall tell you, I barely push :/)<small></small><span>↗</span></a>
              <a href="https://www.linkedin.com/in/afiqahsani/">LinkedIn <small></small><span>↗</span></a>
              <a href="mailto:afiqahSani088@gmail.com">Email <small></small><span>↗</span></a>
              <a href="#contact">Resume <small>can't this be consider as my resume? 🙏</small><span>↗</span></a>
            </div>
          </div>
        </div>
      </section>

      <section id="games" class="games-section reveal">
        <div class="section-inner section-pad">
          <p class="section-label"><span>09</span><i></i>THE CASE FILES</p>
          <div class="games-heading">
            <div>
              <h2>A little room<br><em>to investigate.</em></h2>
              <p>An interactive mystery-solving experience where every discovered word brings you closer to the truth.</p>
            </div>
            <span>CASE NO. 001<br>THE LAST BLOOM</span>
          </div>
          <div class="case-files-box">
            <div class="case-files-preview" aria-label="Preview of The Case Files game">
              <div class="case-files-preview-head"><span>CASE FILE / 001</span><span>INTERMEDIATE</span></div>
              <div class="case-files-preview-body">
                <span class="case-files-mark">THE<br>CASE FILES</span>
                <div><p>AN INTERACTIVE MYSTERY</p><h3>The Last Bloom</h3><p>Every clue matters.<br>Every word has a purpose.</p></div>
              </div>
              <div class="case-files-preview-foot"><span>INVESTIGATE</span><span>DEDUCE</span><span>RESOLVE</span></div>
            </div>
            <div class="case-files-intro">
              <p class="game-label">DEDICATED GAME PAGE</p>
              <h3>Follow the clues.<br><em>Find the truth.</em></h3>
              <p>Search the evidence, connect contradictions, and submit your final verdict in a standalone browser-based investigation.</p>
              <RouterLink class="case-files-cta" to="/games/the-case-files">Play The Case Files <span>↗</span></RouterLink>
            </div>
          </div>
          <footer><span>© {{ new Date().getFullYear() }} AFIQAH SANI</span><span>Designed with intention. Built with curiosity.</span><a href="#index">BACK TO TOP ↑</a></footer>
        </div>
      </section>
    </main>

    <div v-if="selectedProject" class="modal-backdrop" role="presentation" @click="closeModalBackdrop">
      <div class="case-modal" role="dialog" aria-modal="true" :aria-labelledby="'case-title'">
        <div class="modal-head"><span>CASE STUDY / {{ selectedProject.id }}</span><button type="button" @click="selectedProject = null">CLOSE ×</button></div>
        <p class="modal-status">{{ selectedProject.status }}</p>
        <h2 id="case-title">{{ selectedProject.title }}</h2>
        <p class="modal-note">Editorial case-study draft based on supplied information. Diagrams are conceptual, not representations of deployed or confidential systems.</p>
        <dl class="case-details">
          <div><dt>Overview</dt><dd>{{ selectedProject.description }}</dd></div>
          <div><dt>Challenge</dt><dd>{{ selectedProject.challenge }}</dd></div>
          <div><dt>Approach</dt><dd>{{ selectedProject.approach }}<p class="architecture"><span v-for="(node, index) in selectedProject.architecture" :key="node">{{ node }}<b v-if="index < selectedProject.architecture.length - 1">→</b></span></p></dd></div>
          <div><dt>Technologies</dt><dd>{{ selectedProject.technologies }}</dd></div>
          <div><dt>Outcomes</dt><dd>{{ selectedProject.type === 'Experience' ? 'No quantitative results or confidential deliverables are published. This entry describes areas of professional experience only.' : 'Exploratory work. Implementation status, evaluation results, and measurable outcomes have not been supplied; none are claimed.' }}</dd></div>
          <div><dt>Reflection</dt><dd>{{ selectedProject.reflection }}</dd></div>
        </dl>
        <button type="button" class="modal-back" @click="selectedProject = null">Back to selected work ↗</button>
      </div>
    </div>
  </div>
</template>
