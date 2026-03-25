<template>
  <section class="rounded-xl border border-slate-700/70 bg-slate-900/70 p-4 shadow-game">
    <h2 class="mb-3 text-lg font-semibold text-cyan-300">Characters</h2>
    <div class="space-y-3">
      <button
        v-for="character in characters"
        :key="character.name"
        class="w-full rounded-lg border px-3 py-3 text-left transition"
        :class="selectedCharacter?.name === character.name
          ? 'border-cyan-400 bg-cyan-900/20'
          : 'border-slate-700 bg-slate-800/60 hover:border-cyan-700 hover:bg-slate-800'"
        @click="$emit('select-character', character)"
      >
        <div class="flex items-center justify-between">
          <h3 class="font-medium">{{ character.name }}</h3>
          <span class="text-xs uppercase tracking-wide text-slate-400">{{ character.preferredScaling.length }} prefs</span>
        </div>
        <div class="mt-2 flex flex-wrap gap-2">
          <span
            v-for="pref in character.preferredScaling"
            :key="pref"
            class="rounded-full bg-cyan-950/70 px-2 py-1 text-xs text-cyan-200"
          >
            {{ pref }}
          </span>
        </div>
      </button>
    </div>
  </section>
</template>

<script setup>
defineProps({
  characters: { type: Array, required: true },
  selectedCharacter: { type: Object, default: null }
})

defineEmits(['select-character'])
</script>
