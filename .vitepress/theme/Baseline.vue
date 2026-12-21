<script setup lang="ts">
import { computed } from 'vue'
import { data } from './baseline.data.mts'

const props = defineProps<{ id: string }>()
const info = computed(() => data[props.id])

const status = computed(() => {
  const i = info.value
  if (i.baseline === 'high') return { cls: 'high', text: 'Widely available' }
  if (i.baseline === 'low') return { cls: 'low', text: `Newly available ${i.lowDate?.slice(0, 4) ?? ''}`.trim() }
  return { cls: 'limited', text: 'Limited availability' }
})

const browsers = computed(() =>
  (['chrome', 'firefox', 'safari'] as const).map(b => ({
    name: b === 'chrome' ? 'Chrome' : b === 'firefox' ? 'Firefox' : 'Safari',
    version: info.value.support[b]
  }))
)
</script>

<template>
  <a
    class="baseline"
    :class="status.cls"
    :href="`https://webstatus.dev/features/${id}`"
    target="_blank"
    rel="noopener"
    :title="`Browser support for ${info.name} on webstatus.dev`"
  >
    <span class="baseline__name">{{ info.name }}</span>
    <span class="baseline__status">{{ status.text }}</span>
    <span class="baseline__browsers">
      <span v-for="b in browsers" :key="b.name" :class="{ missing: !b.version }">
        {{ `${b.name} ${b.version ?? '–'}` }}
      </span>
    </span>
  </a>
</template>

<style scoped>
.baseline {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: .25rem .6rem;
  margin: 0 .5rem .5rem 0;
  padding: .2rem .6rem;
  border: 1px solid;
  border-radius: 999px;
  font-size: .8rem;
  line-height: 1.5;
  text-decoration: none;
  color: inherit;
}

.baseline:hover {
  text-decoration: none;
  filter: brightness(1.05);
}

.baseline__name {
  font-weight: 600;
}

.baseline__status::before {
  content: "●";
  margin-right: .3rem;
}

.baseline__browsers {
  display: inline-flex;
  gap: .5rem;
  opacity: .8;
}

.missing {
  text-decoration: line-through;
  opacity: .7;
}

.high {
  border-color: light-dark(#86efac, #166534);
  background: light-dark(#f0fdf4, #052e16);
}
.high .baseline__status::before { color: #22c55e; }

.low {
  border-color: light-dark(#93c5fd, #1e3a8a);
  background: light-dark(#eff6ff, #172554);
}
.low .baseline__status::before { color: #3b82f6; }

.limited {
  border-color: light-dark(#fcd34d, #78350f);
  background: light-dark(#fffbeb, #2a1a05);
}
.limited .baseline__status::before { color: #f59e0b; }
</style>
