<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { withBase } from 'vitepress'
// The snippets of the example pages, so the slides always match them
import SquishyButtons from '../../showcase/squishy-buttons/squishy-buttons.md'
import TreeView from '../../components/tree-view/tree-view.md'
import ItemWheel from '../../showcase/item-wheel/item-wheel.md'
import PropertyGrid from '../../components/property-grid/property-grid.md'
import RetroToolbar from '../../showcase/retro-toolbar/retro-toolbar.md'

const slides = [
  { title: 'Squishy Buttons', link: '/showcase/squishy-buttons', example: SquishyButtons },
  { title: 'Tree View', link: '/components/tree-view', example: TreeView, plain: true },
  { title: 'Item Wheel', link: '/showcase/item-wheel', example: ItemWheel },
  { title: 'Property Grid', link: '/components/property-grid', example: PropertyGrid, plain: true },
  { title: 'Retro Toolbar', link: '/showcase/retro-toolbar', example: RetroToolbar }
]

const current = ref(0)
const playing = ref(false)
const stage = ref<HTMLElement>()
let timer: ReturnType<typeof setInterval> | undefined

function stop() {
  clearInterval(timer)
  playing.value = false
}

function play() {
  clearInterval(timer)
  playing.value = true
  timer = setInterval(() => {
    // Do not take an example away from somebody who is looking at it closely
    if (stage.value?.matches(':hover, :focus-within')) return
    current.value = (current.value + 1) % slides.length
  }, 5000)
}

function show(index: number) {
  stop()
  current.value = index
}

onMounted(() => {
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) play()
})
onUnmounted(stop)
</script>

<template>
  <section class="slideshow" aria-label="Examples">
    <!-- Using an example ends the slideshow -->
    <div ref="stage" class="home-slides" @pointerdown="stop" @keydown="stop">
      <div
        v-for="(slide, index) in slides"
        :key="slide.link"
        class="home-slide vp-doc"
        :class="{ current: index === current, plain: slide.plain }"
      >
        <component :is="slide.example" />
      </div>
    </div>
    <div class="slideshow-bar">
      <a :href="withBase(slides[current].link)">{{ slides[current].title }} →</a>
      <button
        v-for="(slide, index) in slides"
        :key="slide.link"
        type="button"
        class="slide-dot"
        :aria-label="slide.title"
        :title="slide.title"
        :aria-current="index === current"
        @click="show(index)"
      ></button>
      <button
        type="button"
        class="slide-play"
        :aria-label="playing ? 'Pause slideshow' : 'Play slideshow'"
        :title="playing ? 'Pause slideshow' : 'Play slideshow'"
        @click="playing ? stop() : play()"
      >
        <span class="material-icons" aria-hidden="true">{{ playing ? 'pause' : 'play_arrow' }}</span>
      </button>
    </div>
  </section>
</template>

<style scoped>
.slideshow {
  width: 100%;
  min-width: 0;
  text-align: start;
}

/* All slides lie on top of each other, so the tallest sets the height */
.home-slides {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  border-radius: 1rem;
  container-type: inline-size;
  overflow: clip;
}

.home-slide {
  grid-area: 1 / 1;
  display: grid;
  /* Also keeps hidden slides out of the tab order */
  visibility: hidden;
  opacity: 0;
  transition: opacity .6s, visibility .6s;
}

.home-slide.current {
  visibility: visible;
  opacity: 1;
}

/* The wrapper that VitePress puts around a snippet, and the example in it */
.home-slide > :deep(div) {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
}

.home-slide > :deep(div > *) {
  margin-block: 0;
  border-radius: 0;
}

.home-slide.plain {
  padding: 2rem;
  background: var(--vp-c-bg-soft);
}

.home-slide.plain > :deep(div) {
  align-content: center;
  grid-template-columns: minmax(0, 24rem);
  justify-content: center;
}

/* The paper of the retro window fills the slide */
.home-slide :deep(.retro-window) {
  display: flex;
  flex-direction: column;
}

.home-slide :deep(.retro-desk) {
  flex: 1 0 17rem;
}

/* Two buttons side by side, or this slide gets much taller than the others */
@container (max-width: 28rem) {
  .home-slide :deep(.squishy:not(.big)) {
    font-size: 1.25rem;
  }
}

.slideshow-bar {
  display: flex;
  align-items: center;
  margin-top: .5rem;
}

.slideshow-bar a {
  margin-inline-end: auto;
  color: var(--vp-c-brand-1);
  font-weight: 500;
}

.slide-dot {
  display: grid;
  place-items: center;
  width: 1.5rem;
  height: 1.5rem;
}

.slide-dot::before {
  content: "";
  width: .6rem;
  height: .6rem;
  border-radius: 50%;
  background: var(--vp-c-text-3);
}

.slide-dot[aria-current="true"]::before {
  background: var(--vp-c-brand-1);
  scale: 1.3;
}

.slide-play {
  display: grid;
  place-items: center;
  width: 2rem;
  height: 2rem;
  color: var(--vp-c-text-2);
}

.slideshow-bar :focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  border-radius: 4px;
}

@media (prefers-reduced-motion: reduce) {
  .home-slide {
    transition: none;
  }
}
</style>
