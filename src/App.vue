<template>
  <main class="min-h-screen p-4 md:p-6">
    <div class="mx-auto max-w-7xl">
      <header class="mb-5 rounded-xl border border-slate-700 bg-slate-900/70 p-4 shadow-game">
        <h1 class="text-2xl font-bold tracking-wide text-slate-100">Halls of Torment · Build Synergy Explorer</h1>
        <p class="mt-1 text-sm text-slate-400">Choose a character and abilities to visualize scaling synergy.</p>
      </header>

      <div class="grid gap-4 lg:grid-cols-12">
        <div class="lg:col-span-3">
          <CharacterPanel
            :characters="characters"
            :selected-character="selectedCharacter"
            @select-character="selectedCharacter = $event"
          />
        </div>

        <div class="lg:col-span-5">
          <AbilityPanel
            :filtered-abilities="filteredAbilities"
            :selected-abilities="selectedAbilities"
            :available-tags="availableTags"
            :active-tag="activeTag"
            @toggle-ability="toggleAbility"
            @set-tag="activeTag = $event"
          />
        </div>

        <div class="lg:col-span-4">
          <StatsPanel
            :stats="stats"
            :stat-states="statStates"
            :synergy-score="synergyScore"
            :top-stats="topStats"
          />
        </div>
      </div>
    </div>
  </main>
</template>

<script setup>
import { computed, ref } from 'vue'
import CharacterPanel from './components/CharacterPanel.vue'
import AbilityPanel from './components/AbilityPanel.vue'
import StatsPanel from './components/StatsPanel.vue'
import { abilities, characters, stats } from './data/gameData'

const selectedCharacter = ref(characters[0])
const selectedAbilities = ref([])
const activeTag = ref('all')

const availableTags = computed(() => {
  const tags = new Set(abilities.flatMap((ability) => ability.tags))
  return [...tags].sort()
})

const filteredAbilities = computed(() => {
  if (activeTag.value === 'all') return abilities
  return abilities.filter((ability) => ability.tags.includes(activeTag.value))
})

const toggleAbility = (ability) => {
  const exists = selectedAbilities.value.find((item) => item.name === ability.name)
  if (exists) {
    selectedAbilities.value = selectedAbilities.value.filter((item) => item.name !== ability.name)
    return
  }
  selectedAbilities.value = [...selectedAbilities.value, ability]
}

const statWeights = computed(() => {
  const map = Object.fromEntries(stats.map((stat) => [stat, { primary: 0, secondary: 0 }]))
  selectedAbilities.value.forEach((ability) => {
    ability.scaling.primary.forEach((stat) => {
      map[stat].primary += 1
    })
    ability.scaling.secondary.forEach((stat) => {
      map[stat].secondary += 1
    })
  })
  return map
})

const statStates = computed(() => {
  const output = {}
  stats.forEach((stat) => {
    const { primary, secondary } = statWeights.value[stat]

    if (selectedAbilities.value.length === 1) {
      if (primary > 0) output[stat] = 'primary'
      else if (secondary > 0) output[stat] = 'secondary'
      else output[stat] = 'unused'
      return
    }

    if (primary > 1) output[stat] = 'common'
    else if (primary > 0 && secondary > 0) output[stat] = 'conflict'
    else if (primary === 1) output[stat] = 'primary'
    else if (secondary > 0) output[stat] = 'secondary'
    else output[stat] = 'unused'
  })

  if (selectedCharacter.value) {
    selectedCharacter.value.preferredScaling.forEach((stat) => {
      if (output[stat] === 'unused') output[stat] = 'preferred'
    })
  }

  return output
})

const synergyScore = computed(() => {
  if (!selectedAbilities.value.length) return 0

  const preferred = selectedCharacter.value?.preferredScaling ?? []
  let score = 0

  selectedAbilities.value.forEach((ability) => {
    ability.scaling.primary.forEach((stat) => {
      score += 2
      if (preferred.includes(stat)) score += 2
    })
    ability.scaling.secondary.forEach((stat) => {
      score += 1
    })
  })

  return score
})

const topStats = computed(() => {
  return stats
    .map((stat) => {
      const { primary, secondary } = statWeights.value[stat]
      const preferredBonus = selectedCharacter.value?.preferredScaling.includes(stat) ? 1 : 0
      return { stat, weight: primary * 2 + secondary + preferredBonus }
    })
    .filter((item) => item.weight > 0)
    .sort((a, b) => b.weight - a.weight)
    .slice(0, 3)
    .map((item) => item.stat)
})
</script>
