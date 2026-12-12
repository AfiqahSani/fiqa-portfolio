<template>
  <div class="space-page min-h-screen overflow-hidden bg-ink text-paper selection:bg-lime selection:text-ink">
    <header class="border-b border-paper/20">
      <div class="site-container flex min-h-20 items-center justify-between gap-6">
        <a class="flex items-center gap-3 font-bold tracking-tight" href="#top">
          <span class="grid size-8 place-items-center rounded-full border border-paper font-mono text-[10px]">AS</span>
          <span>Afiqah Sani</span>
        </a>
        <a class="font-mono text-[10px] uppercase tracking-wider text-paper/60 transition hover:text-coral" href="#top">Back home <span class="text-coral">↗</span></a>
      </div>
    </header>

    <main id="interests" class="site-container py-20 md:py-32">
      <section class="section-rule reveal">
          <p class="eyebrow">My Interests with the Space</p>
        <div>
          <h1>Always looking<br>up at the <span class="font-display italic text-lime">moon.</span></h1>
          <p class="mt-8 max-w-md text-base leading-7 text-paper/60">A space for the subjects that pull me beyond the everyday: NASA missions, lunar landscapes, and the beautiful scale of what we still do not know.</p>
        </div>
      </section>

      <section class="space-hero mt-20 md:mt-28" aria-label="Moon mission visual">
        <div class="space-stars"></div>
        <div class="moon"></div>
        <div class="moon-label font-mono text-[9px] uppercase">Earth's companion<br><span>Distance: 384,400 km</span></div>
        <div class="orbit orbit-one"></div>
        <div class="orbit orbit-two"></div>
        <span class="mission-stamp">LOOK<br>BEYOND</span>
      </section>

      <section class="space-interest-grid mt-5 md:mt-8" aria-label="Space interests">
        <article class="space-interest-card reveal">
          <span class="font-mono text-[10px] text-lime">01 / NASA</span>
          <h2>Humanity's<br>curious <em>reach.</em></h2>
          <p>Following missions, astronauts, and the people turning impossible distances into a series of careful next steps.</p>
        </article>
        <article class="space-interest-card reveal-delay">
          <span class="font-mono text-[10px] text-coral">02 / MOON</span>
          <h2>A quiet world<br>of <em>detail.</em></h2>
          <p>Craters, phases, tides, and the strange comfort of looking up at something that has watched every version of us.</p>
        </article>
        <article class="space-interest-card reveal">
          <span class="font-mono text-[10px] text-lime">03 / FUTURE</span>
          <h2>There is still<br>so much <em>out there.</em></h2>
          <p>Space makes room for wonder, patience, and better questions. That feeling is something I want to keep close.</p>
        </article>
      </section>

      <section class="space-facts mt-24 md:mt-36" aria-labelledby="moon-facts-title">
        <div class="space-section-heading">
          <p class="eyebrow">Moon facts / Field notes</p>
          <h2 id="moon-facts-title">Our nearest<br><span class="font-display italic text-lime">neighbour.</span></h2>
        </div>
        <div class="fact-grid">
          <article><strong>384,400</strong><span>kilometres is the Moon's average distance from Earth.</span></article>
          <article><strong>27.3</strong><span>Earth days for the Moon to orbit us once.</span></article>
          <article><strong>1 / 6</strong><span>of Earth's gravity is what you would feel on the lunar surface.</span></article>
          <article><strong>4.5B</strong><span>years old, approximately the same age as Earth.</span></article>
        </div>
      </section>

      <section class="mission-grid mt-24 md:mt-36" aria-label="Artemis missions">
        <article class="mission-panel artemis-two">
          <div class="mission-panel-top"><span class="font-mono text-[10px] text-lime">MISSION BRIEF / 01</span><span class="font-mono text-[10px] text-paper/45">ARTEMIS II</span></div>
          <h2>Four humans.<br>One lunar <em>flyby.</em></h2>
          <p>Artemis II is NASA's first crewed Artemis mission. The Orion spacecraft carries four astronauts around the Moon and back, testing the systems that future lunar missions will depend on.</p>
          <ul><li>First crewed flight of NASA's SLS rocket and Orion spacecraft</li><li>Tests life support, navigation, communications, and heat-shield performance</li><li>Travels farther from Earth than any humans since Apollo</li></ul>
          <a href="https://www.nasa.gov/mission/artemis-ii/" target="_blank" rel="noreferrer">Read NASA's Artemis II brief <span>↗</span></a>
        </article>
        <article class="mission-panel artemis-three">
          <div class="mission-panel-top"><span class="font-mono text-[10px] text-coral">NEWS WATCH / 02</span><span class="font-mono text-[10px] text-paper/45">ARTEMIS III</span></div>
          <h2>The next step<br>is back to the <em>surface.</em></h2>
          <p>Artemis III is planned as the first crewed Artemis lunar landing mission. NASA's focus is on landing near the lunar South Pole, studying the region, and demonstrating the systems needed for a lasting human presence.</p>
          <div class="news-note"><span class="news-pulse"></span><strong>Live mission status</strong><span>Plans can change as NASA completes testing and works with its commercial partners.</span></div>
          <a href="https://www.nasa.gov/artemis-iii/" target="_blank" rel="noreferrer">Follow NASA's latest Artemis III news <span>↗</span></a>
        </article>
      </section>

      <section class="more-space-facts mt-24 md:mt-36" aria-labelledby="more-facts-title">
        <div class="space-section-heading">
          <p class="eyebrow">More space facts / Archive</p>
          <h2 id="more-facts-title">The universe is<br><span class="font-display italic text-coral">full of firsts.</span></h2>
        </div>
        <div class="archive-fact-grid">
          <article><span class="fact-number">01</span><h3>One face to Earth</h3><p>The Moon rotates once in the same time it takes to orbit Earth, so we always see nearly the same side.</p></article>
          <article><span class="fact-number">02</span><h3>Long lunar days</h3><p>One day-night cycle on the Moon lasts about 29.5 Earth days, bringing roughly two weeks of daylight and two weeks of night.</p></article>
          <article><span class="fact-number">03</span><h3>Sunlight, reflected</h3><p>The Moon does not make its own light. Its bright phases are sunlight reflected from the lunar surface.</p></article>
          <article><span class="fact-number">04</span><h3>A historic first</h3><p>Apollo 11 landed humans on the Moon in 1969. Artemis is designed to build on that legacy with longer-term exploration.</p></article>
        </div>
      </section>
    </main>

    <footer class="site-container flex flex-col gap-4 border-t border-paper/20 py-7 font-mono text-[9px] uppercase tracking-wider text-paper/45 sm:flex-row sm:items-center sm:justify-between">
      <span>© 2026 AS</span>
      <span>Passionate About Data, Driven by Impact</span>
      <a class="text-paper transition hover:text-coral" href="#top">Back to top ↑</a>
    </footer>
  </div>
</template>