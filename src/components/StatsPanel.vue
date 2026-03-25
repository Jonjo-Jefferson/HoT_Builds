<template>
  <section class="rounded-xl border border-slate-700/70 bg-slate-900/70 p-4 shadow-game">
    <h2 class="mb-3 text-lg font-semibold text-emerald-300">Stats & Scaling</h2>

    <div class="mb-4 rounded-lg border border-slate-700 bg-slate-800/70 p-3">
      <p class="text-sm text-slate-300">Synergy Score</p>
      <p class="text-2xl font-bold text-emerald-300">{{ synergyScore }}</p>
      <p class="mt-1 text-xs text-slate-400">+2 primary, +1 secondary, +2 preferred-primary overlap</p>
    </div>

    <div class="mb-4 rounded-lg border border-slate-700 bg-slate-800/70 p-3">
      <h3 class="mb-2 text-sm font-medium text-slate-200">Build Summary · Top 3 stats</h3>
      <div class="flex flex-wrap gap-2">
        <span
          v-for="stat in topStats"
          :key="`top-${stat}`"
          class="rounded-full bg-emerald-900/40 px-2 py-1 text-xs text-emerald-200"
        >
          {{ stat }}
        </span>
        <span v-if="!topStats.length" class="text-xs text-slate-400">Pick abilities to see suggestions.</span>
      </div>
    </div>

    <div class="grid grid-cols-2 gap-2">
      <div
        v-for="stat in stats"
        :key="stat"
        class="rounded-md border px-3 py-2 text-sm capitalize transition"
        :class="statClass(stat)"
      >
        <div class="font-medium">{{ stat }}</div>
        <div class="text-xs opacity-80">{{ statLabel(stat) }}</div>
      </div>
    </div>
  </section>
</template>

<script setup>
const props = defineProps({
  stats: { type: Array, required: true },
  statStates: { type: Object, required: true },
  synergyScore: { type: Number, required: true },
  topStats: { type: Array, required: true }
})

const themeMap = {
  primary: 'border-emerald-400 bg-emerald-900/40 text-emerald-100',
  secondary: 'border-yellow-400 bg-yellow-900/30 text-yellow-100',
  common: 'border-green-300 bg-green-900/45 text-green-100',
  conflict: 'border-orange-300 bg-orange-900/45 text-orange-100',
  preferred: 'border-cyan-300 bg-cyan-900/35 text-cyan-100',
  unused: 'border-slate-700 bg-slate-800/50 text-slate-500'
}

const labelMap = {
  primary: 'Primary scaling',
  secondary: 'Secondary scaling',
  common: 'Common priority',
  conflict: 'Mixed priority',
  preferred: 'Character preferred',
  unused: 'Not used'
}

const statClass = (stat) => themeMap[props.statStates[stat] ?? 'unused']
const statLabel = (stat) => labelMap[props.statStates[stat] ?? 'unused']
</script>
