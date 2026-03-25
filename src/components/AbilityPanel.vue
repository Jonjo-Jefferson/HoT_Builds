<template>
  <section class="rounded-xl border border-slate-700/70 bg-slate-900/70 p-4 shadow-game">
    <div class="mb-3 flex flex-wrap items-center justify-between gap-2">
      <h2 class="text-lg font-semibold text-violet-300">Abilities</h2>
      <select
        :value="activeTag"
        class="rounded-md border border-slate-700 bg-slate-800 px-2 py-1 text-sm"
        @change="$emit('set-tag', $event.target.value)"
      >
        <option value="all">All tags</option>
        <option v-for="tag in availableTags" :key="tag" :value="tag">{{ tag }}</option>
      </select>
    </div>
    <div class="grid gap-3 md:grid-cols-2">
      <button
        v-for="ability in filteredAbilities"
        :key="ability.name"
        class="rounded-lg border p-3 text-left transition duration-200"
        :class="isSelected(ability.name)
          ? 'border-violet-400 bg-violet-900/20'
          : 'border-slate-700 bg-slate-800/60 hover:border-violet-600 hover:bg-slate-800'"
        @click="$emit('toggle-ability', ability)"
      >
        <h3 class="font-medium">{{ ability.name }}</h3>
        <div class="mt-2 flex flex-wrap gap-2">
          <span v-for="tag in ability.tags" :key="`${ability.name}-${tag}`" class="rounded-full bg-slate-700 px-2 py-0.5 text-xs text-slate-200">
            {{ tag }}
          </span>
        </div>
      </button>
    </div>
  </section>
</template>

<script setup>
const props = defineProps({
  filteredAbilities: { type: Array, required: true },
  selectedAbilities: { type: Array, required: true },
  availableTags: { type: Array, required: true },
  activeTag: { type: String, required: true }
})

defineEmits(['toggle-ability', 'set-tag'])

const isSelected = (name) => props.selectedAbilities.some((ability) => ability.name === name)
</script>
