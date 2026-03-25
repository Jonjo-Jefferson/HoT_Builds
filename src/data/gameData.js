export const stats = [
  'damage',
  'crit',
  'critBonus',
  'attackSpeed',
  'multistrike',
  'area',
  'range',
  'force',
  'movementSpeed',
  'summonDamage'
]

export const characters = [
  {
    name: 'Archer',
    baseStats: { attackSpeed: 1.2, critChance: 10, critBonus: 50, movementSpeed: 1.05 },
    preferredScaling: ['crit', 'multistrike', 'attackSpeed']
  },
  {
    name: 'Sorceress',
    baseStats: { damage: 1.15, area: 1.1, critChance: 6, attackSpeed: 1.0 },
    preferredScaling: ['damage', 'area', 'critBonus']
  },
  {
    name: 'Shield Maiden',
    baseStats: { damage: 1.0, force: 1.25, attackSpeed: 0.95, range: 0.9 },
    preferredScaling: ['force', 'damage', 'area']
  },
  {
    name: 'Warlock',
    baseStats: { summonDamage: 1.2, attackSpeed: 1.0, movementSpeed: 1.0, critChance: 5 },
    preferredScaling: ['summonDamage', 'multistrike', 'movementSpeed']
  },
  {
    name: 'Cleric',
    baseStats: { damage: 1.05, range: 1.15, movementSpeed: 1.1, attackSpeed: 1.0 },
    preferredScaling: ['range', 'damage', 'attackSpeed']
  }
]

export const abilities = [
  {
    name: 'Phantom Needles',
    tags: ['projectile', 'physical'],
    scaling: { primary: ['crit', 'multistrike'], secondary: ['attackSpeed', 'range'] }
  },
  {
    name: 'Arcane Splinters',
    tags: ['projectile', 'magic'],
    scaling: { primary: ['crit', 'multistrike'], secondary: ['attackSpeed', 'damage'] }
  },
  {
    name: "Astronomer's Orbs",
    tags: ['summon', 'persistent', 'arcane'],
    scaling: { primary: ['movementSpeed', 'multistrike'], secondary: ['attackSpeed', 'summonDamage'] }
  },
  {
    name: 'Lightning Strike',
    tags: ['magic', 'aoe'],
    scaling: { primary: ['damage', 'area'], secondary: ['critBonus', 'multistrike'] }
  },
  {
    name: 'Flame Strike',
    tags: ['fire', 'aoe'],
    scaling: { primary: ['area', 'damage'], secondary: ['attackSpeed', 'force'] }
  },
  {
    name: 'Summon Golem',
    tags: ['summon', 'persistent'],
    scaling: { primary: ['summonDamage', 'multistrike'], secondary: ['damage', 'movementSpeed'] }
  },
  {
    name: 'Ring Blades',
    tags: ['persistent', 'physical'],
    scaling: { primary: ['movementSpeed', 'multistrike'], secondary: ['damage', 'area'] }
  },
  {
    name: "Dragon's Breath",
    tags: ['fire', 'aoe', 'persistent'],
    scaling: { primary: ['area', 'damage'], secondary: ['range', 'movementSpeed'] }
  },
  {
    name: 'Frost Nova',
    tags: ['aoe', 'magic'],
    scaling: { primary: ['area', 'damage'], secondary: ['force', 'critBonus'] }
  },
  {
    name: 'Spirit Daggers',
    tags: ['projectile', 'summon'],
    scaling: { primary: ['multistrike', 'summonDamage'], secondary: ['crit', 'attackSpeed'] }
  }
]
