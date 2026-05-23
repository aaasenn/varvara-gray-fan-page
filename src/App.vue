<script setup lang="ts">
import varvaraPortrait from './assets/varvara-gray-portrait.png'

const lifeBlocks = [
  {
    period: 'Arrival',
    place: 'Ocean Docks',
    title: 'One suitcase, zero fear',
    copy: 'Varvara stepped off the night bus with borrowed boots, a cracked pager, and the terrible confidence of someone who has already survived worse weather than San Andreas.',
  },
  {
    period: 'Hustle',
    place: 'Market Station',
    title: 'Bottom of the ladder',
    copy: 'She washed glasses, fixed carburetors, translated angry phone calls, and somehow made every low-paying job look like reconnaissance.',
  },
  {
    period: 'Reputation',
    place: 'Las Venturas',
    title: 'Polite until impossible',
    copy: 'People learned that Varvara could negotiate a debt, calm a room, and reverse a bad deal with the same small smile.',
  },
  {
    period: 'Family',
    place: 'Red County',
    title: 'Made in gray',
    copy: 'By the time the Russian crews called her sister, she had already become the person drivers asked for when the road turned ugly.',
  },
]

const stats = [
  ['91%', 'bravery under pressure'],
  ['14', 'burner phones retired'],
  ['3', 'cities that owe her favors'],
]

const facts = [
  'Keeps emergency sunflower seeds in every car, because panic is easier on a full stomach.',
  'Claims she can identify a bad mechanic by the way he closes a hood.',
  'Once won a knife fight by politely asking everyone to leave first.',
]
</script>

<template>
  <main class="page-shell">
    <section class="hero" aria-labelledby="hero-title">
      <div class="hero-copy">
        <p class="eyebrow">San Andreas dossier / fan archive</p>
        <h1 id="hero-title">Varvara Gray</h1>
        <p class="lead">
          Brave by habit, calm by choice, and impossible to intimidate for longer than five seconds.
          From broke immigrant nights to a trusted Russian mafia seat, Varvara built her name one
          clean getaway at a time.
        </p>
        <div class="hero-actions" aria-label="Character highlights">
          <a href="#life">Life blocks</a>
          <a href="#facts">Funny facts</a>
        </div>
      </div>

      <figure class="portrait-card">
        <img
          :src="varvaraPortrait"
          alt="Illustrated portrait of Varvara Gray in a leather jacket at dusk"
        />
        <figcaption>
          <span>Known alias</span>
          <strong>Gray Winter</strong>
        </figcaption>
      </figure>
    </section>

    <section class="quick-file" aria-label="Varvara Gray profile">
      <div v-for="[value, label] in stats" :key="label" class="stat">
        <strong>{{ value }}</strong>
        <span>{{ label }}</span>
      </div>
    </section>

    <section id="life" class="life-section" aria-labelledby="life-title">
      <div class="section-heading">
        <p class="eyebrow">Rise through the state</p>
        <h2 id="life-title">Blocks of her San Andreas life</h2>
      </div>

      <div class="timeline">
        <article v-for="block in lifeBlocks" :key="block.title" class="life-card">
          <div class="card-topline">
            <span>{{ block.period }}</span>
            <small>{{ block.place }}</small>
          </div>
          <h3>{{ block.title }}</h3>
          <p>{{ block.copy }}</p>
        </article>
      </div>
    </section>

    <section id="facts" class="facts-section" aria-labelledby="facts-title">
      <div class="quote-block">
        <p>“Fear is useful. It tells you where to park the getaway car.”</p>
        <span>Varvara, allegedly, after a very tense burrito run</span>
      </div>

      <div class="facts-panel">
        <p class="eyebrow">Unofficial intelligence</p>
        <h2 id="facts-title">Small facts, big energy</h2>
        <ul>
          <li v-for="fact in facts" :key="fact">{{ fact }}</li>
        </ul>
      </div>
    </section>
  </main>
</template>

<style scoped>
:global(*) {
  box-sizing: border-box;
}

:global(body) {
  margin: 0;
  min-width: 320px;
  background: #171614;
  color: #f7f0e6;
  font-family:
    Inter,
    ui-sans-serif,
    system-ui,
    -apple-system,
    BlinkMacSystemFont,
    'Segoe UI',
    sans-serif;
}

:global(a) {
  color: inherit;
}

.page-shell {
  min-height: 100vh;
  overflow: hidden;
  background:
    radial-gradient(circle at 18% 12%, rgba(202, 53, 73, 0.24), transparent 30rem),
    radial-gradient(circle at 85% 8%, rgba(57, 137, 126, 0.18), transparent 26rem),
    linear-gradient(145deg, #171614 0%, #23201c 42%, #111111 100%);
}

.hero {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(18rem, 31rem);
  gap: clamp(2rem, 5vw, 5rem);
  align-items: center;
  width: min(72rem, calc(100% - 2rem));
  min-height: min(46rem, 92vh);
  margin: 0 auto;
  padding: clamp(2.5rem, 7vw, 6rem) 0 3rem;
}

.hero-copy {
  max-width: 42rem;
}

.eyebrow {
  margin: 0 0 0.9rem;
  color: #ffc96a;
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 0;
  text-transform: uppercase;
}

h1,
h2,
h3,
p {
  margin-top: 0;
}

h1 {
  margin-bottom: 1rem;
  color: #fff8ef;
  font-size: clamp(4rem, 11vw, 8.8rem);
  line-height: 0.86;
  letter-spacing: 0;
  text-transform: uppercase;
}

.lead {
  max-width: 39rem;
  margin-bottom: 1.6rem;
  color: #e6d8c8;
  font-size: clamp(1.05rem, 2vw, 1.35rem);
  line-height: 1.7;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
}

.hero-actions a {
  min-height: 2.9rem;
  padding: 0.82rem 1.1rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 8px;
  background: rgba(247, 240, 230, 0.1);
  color: #fff8ef;
  font-weight: 800;
  text-decoration: none;
  transition:
    background 160ms ease,
    transform 160ms ease;
}

.hero-actions a:first-child {
  border-color: #ffc96a;
  background: #ffc96a;
  color: #171614;
}

.hero-actions a:hover {
  transform: translateY(-2px);
  background: rgba(255, 255, 255, 0.18);
}

.hero-actions a:first-child:hover {
  background: #ffd98b;
}

.portrait-card {
  position: relative;
  margin: 0;
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 8px;
  background: #27221d;
  box-shadow: 0 2rem 4rem rgba(0, 0, 0, 0.34);
  overflow: hidden;
}

.portrait-card::before {
  position: absolute;
  inset: 1rem;
  border: 1px solid rgba(255, 255, 255, 0.18);
  content: '';
  pointer-events: none;
  z-index: 1;
}

.portrait-card img {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
}

.portrait-card figcaption {
  position: absolute;
  right: 1rem;
  bottom: 1rem;
  left: 1rem;
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  align-items: center;
  padding: 0.85rem 1rem;
  border-radius: 8px;
  background: rgba(17, 17, 17, 0.72);
  backdrop-filter: blur(12px);
}

.portrait-card span,
.quick-file span,
.quote-block span {
  color: #cabcae;
  font-size: 0.86rem;
}

.portrait-card strong {
  color: #ffc96a;
  text-align: right;
}

.quick-file,
.life-section,
.facts-section {
  width: min(72rem, calc(100% - 2rem));
  margin: 0 auto;
}

.quick-file {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.14);
}

.stat {
  min-height: 8rem;
  padding: 1.2rem;
  background: rgba(23, 22, 20, 0.86);
}

.stat strong {
  display: block;
  margin-bottom: 0.35rem;
  color: #78d8c5;
  font-size: clamp(2rem, 5vw, 3.6rem);
  line-height: 1;
}

.life-section {
  padding: clamp(4rem, 9vw, 7rem) 0;
}

.section-heading {
  max-width: 40rem;
  margin-bottom: 1.5rem;
}

h2 {
  margin-bottom: 0;
  color: #fff8ef;
  font-size: clamp(2.2rem, 5vw, 4.5rem);
  line-height: 0.95;
  letter-spacing: 0;
}

.timeline {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1rem;
}

.life-card {
  min-height: 22rem;
  padding: 1.15rem;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 8px;
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.02)),
    rgba(247, 240, 230, 0.04);
}

.card-topline {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  align-items: center;
  margin-bottom: 4.8rem;
}

.card-topline span {
  color: #ffc96a;
  font-size: 0.8rem;
  font-weight: 900;
  text-transform: uppercase;
}

.card-topline small {
  color: #8fded0;
  font-weight: 800;
}

h3 {
  margin-bottom: 0.7rem;
  color: #fff8ef;
  font-size: 1.45rem;
  line-height: 1.05;
}

.life-card p,
.facts-panel li {
  color: #d7cabb;
  line-height: 1.65;
}

.facts-section {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  gap: clamp(1.5rem, 5vw, 4rem);
  align-items: start;
  padding: 0 0 clamp(4rem, 8vw, 7rem);
}

.quote-block {
  padding-top: 0.4rem;
}

.quote-block p {
  margin-bottom: 1rem;
  color: #fff8ef;
  font-size: clamp(2rem, 4vw, 3.7rem);
  font-weight: 900;
  line-height: 1;
}

.facts-panel {
  border-left: 3px solid #ca3549;
  padding-left: clamp(1.2rem, 3vw, 2rem);
}

.facts-panel ul {
  display: grid;
  gap: 1rem;
  margin: 1.4rem 0 0;
  padding: 0;
  list-style: none;
}

.facts-panel li {
  padding: 1rem 0;
  border-top: 1px solid rgba(255, 255, 255, 0.14);
}

@media (max-width: 860px) {
  .hero,
  .facts-section {
    grid-template-columns: 1fr;
  }

  .hero {
    min-height: auto;
  }

  .portrait-card {
    width: min(100%, 28rem);
  }

  .quick-file,
  .timeline {
    grid-template-columns: 1fr;
  }

  .stat,
  .life-card {
    min-height: auto;
  }

  .card-topline {
    margin-bottom: 2.5rem;
  }
}

@media (max-width: 520px) {
  .hero-actions a {
    width: 100%;
    text-align: center;
  }

  .portrait-card figcaption {
    position: static;
    border-radius: 0;
  }
}
</style>
