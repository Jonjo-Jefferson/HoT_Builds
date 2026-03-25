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
    name: 'Swordsman',
    baseStats: { damage: 1.15, attackSpeed: 1.0, range: 0.85, movementSpeed: 1.0 },
    preferredScaling: ['damage', 'attackSpeed', 'range']
  },
  {
    name: 'Archer',
    baseStats: { attackSpeed: 1.2, crit: 1.1, critBonus: 1.1, movementSpeed: 1.05 },
    preferredScaling: ['crit', 'multistrike', 'attackSpeed']
  },
  {
    name: 'Exterminator',
    baseStats: { damage: 1.15, area: 1.1, force: 1.15, attackSpeed: 0.95 },
    preferredScaling: ['area', 'damage', 'force']
  },
  {
    name: 'Cleric',
    baseStats: { damage: 1.05, range: 1.15, movementSpeed: 1.1, attackSpeed: 1.0 },
    preferredScaling: ['range', 'damage', 'attackSpeed']
  },
  {
    name: 'Warlock',
    baseStats: { summonDamage: 1.2, attackSpeed: 1.0, movementSpeed: 1.0, crit: 1.05 },
    preferredScaling: ['summonDamage', 'multistrike', 'movementSpeed']
  },
  {
    name: 'Sorceress',
    baseStats: { damage: 1.15, area: 1.1, crit: 1.06, attackSpeed: 1.0 },
    preferredScaling: ['damage', 'area', 'critBonus']
  },
  {
    name: 'Shield Maiden',
    baseStats: { damage: 1.0, force: 1.25, attackSpeed: 0.95, range: 0.9 },
    preferredScaling: ['force', 'damage', 'area']
  },
  {
    name: 'Beast Huntress',
    baseStats: { movementSpeed: 1.15, attackSpeed: 1.05, crit: 1.1, range: 1.1 },
    preferredScaling: ['movementSpeed', 'crit', 'multistrike']
  },
  {
    name: 'Norseman',
    baseStats: { damage: 1.2, force: 1.15, attackSpeed: 0.9, area: 1.05 },
    preferredScaling: ['damage', 'force', 'area']
  },
  {
    name: 'Landsknecht',
    baseStats: { damage: 1.1, attackSpeed: 1.1, crit: 1.05, multistrike: 1.05 },
    preferredScaling: ['attackSpeed', 'multistrike', 'damage']
  },
  {
    name: 'Sage',
    baseStats: { damage: 1.1, crit: 1.1, critBonus: 1.15, range: 1.05 },
    preferredScaling: ['crit', 'critBonus', 'damage']
  },
  {
    name: 'Bard',
    baseStats: { attackSpeed: 1.15, movementSpeed: 1.1, area: 1.05, range: 1.05 },
    preferredScaling: ['attackSpeed', 'movementSpeed', 'area']
  },
  {
    name: 'Crone',
    baseStats: { summonDamage: 1.15, damage: 1.05, area: 1.1, movementSpeed: 1.05 },
    preferredScaling: ['summonDamage', 'damage', 'area']
  },
  {
    name: 'Alchemist',
    baseStats: { damage: 1.1, area: 1.15, force: 1.1, attackSpeed: 1.0 },
    preferredScaling: ['area', 'damage', 'force']
  }
]

export const abilities = [
  {
    name: 'Phantom Needles',
    tags: ['physical', 'projectile'],
    scaling: { primary: ['crit', 'multistrike'], secondary: ['attackSpeed', 'range'] }
  },
  {
    name: "Astronomer's Orbs",
    tags: ['physical', 'persistent', 'summon'],
    scaling: { primary: ['movementSpeed', 'multistrike'], secondary: ['attackSpeed', 'summonDamage'] }
  },
  {
    name: 'Ring Blades',
    tags: ['physical', 'persistent'],
    scaling: { primary: ['movementSpeed', 'multistrike'], secondary: ['damage', 'area'] }
  },
  {
    name: 'Clay Golem',
    tags: ['physical', 'summon', 'persistent'],
    scaling: { primary: ['summonDamage', 'damage'], secondary: ['movementSpeed', 'multistrike'] }
  },
  {
    name: 'Morning Star',
    tags: ['physical', 'projectile'],
    scaling: { primary: ['force', 'damage'], secondary: ['range', 'multistrike'] }
  },
  {
    name: 'Undergrowth',
    tags: ['physical', 'aoe', 'persistent'],
    scaling: { primary: ['area', 'damage'], secondary: ['force', 'movementSpeed'] }
  },
  {
    name: 'Arcane Splinters',
    tags: ['magic', 'projectile'],
    scaling: { primary: ['crit', 'multistrike'], secondary: ['attackSpeed', 'damage'] }
  },
  {
    name: 'Transfixion',
    tags: ['magic', 'projectile'],
    scaling: { primary: ['damage', 'range'], secondary: ['critBonus', 'multistrike'] }
  },
  {
    name: 'Radiant Aura',
    tags: ['magic', 'aoe', 'persistent'],
    scaling: { primary: ['area', 'damage'], secondary: ['movementSpeed', 'range'] }
  },
  {
    name: 'Arcane Rift',
    tags: ['magic', 'aoe'],
    scaling: { primary: ['damage', 'area'], secondary: ['crit', 'critBonus'] }
  },
  {
    name: 'Spirit Warrior',
    tags: ['magic', 'summon', 'persistent'],
    scaling: { primary: ['summonDamage', 'movementSpeed'], secondary: ['damage', 'multistrike'] }
  },
  {
    name: 'Spectral Fists',
    tags: ['magic', 'projectile'],
    scaling: { primary: ['attackSpeed', 'multistrike'], secondary: ['damage', 'force'] }
  },
  {
    name: 'Enlightenment',
    tags: ['magic', 'persistent'],
    scaling: { primary: ['crit', 'critBonus'], secondary: ['range', 'damage'] }
  },
  {
    name: 'Prismatic Cascade',
    tags: ['magic', 'projectile', 'aoe'],
    scaling: { primary: ['damage', 'area'], secondary: ['crit', 'multistrike'] }
  },
  {
    name: 'Flame Strike',
    tags: ['elemental', 'fire', 'aoe'],
    scaling: { primary: ['area', 'damage'], secondary: ['attackSpeed', 'force'] }
  },
  {
    name: "Dragon's Breath",
    tags: ['elemental', 'fire', 'aoe', 'persistent'],
    scaling: { primary: ['area', 'damage'], secondary: ['range', 'movementSpeed'] }
  },
  {
    name: 'Meteor Strike',
    tags: ['elemental', 'fire', 'aoe'],
    scaling: { primary: ['damage', 'area'], secondary: ['force', 'critBonus'] }
  },
  {
    name: 'Lightning Strikes',
    tags: ['elemental', 'lightning', 'aoe'],
    scaling: { primary: ['damage', 'area'], secondary: ['critBonus', 'multistrike'] }
  },
  {
    name: 'Kugelblitz',
    tags: ['elemental', 'lightning', 'persistent'],
    scaling: { primary: ['movementSpeed', 'area'], secondary: ['damage', 'multistrike'] }
  },
  {
    name: 'Frost Avalanche',
    tags: ['elemental', 'frost', 'aoe'],
    scaling: { primary: ['area', 'force'], secondary: ['damage', 'multistrike'] }
  },
  {
    name: 'Hailstorm',
    tags: ['elemental', 'frost', 'projectile'],
    scaling: { primary: ['attackSpeed', 'multistrike'], secondary: ['damage', 'area'] }
  },
  {
    name: 'Confetti Cannon',
    tags: ['bard', 'projectile'],
    scaling: { primary: ['attackSpeed', 'multistrike'], secondary: ['crit', 'damage'] }
  },
  {
    name: 'Kick Bass',
    tags: ['bard', 'aoe', 'physical'],
    scaling: { primary: ['force', 'area'], secondary: ['damage', 'movementSpeed'] }
  },
  {
    name: 'Killer Riff',
    tags: ['bard', 'projectile', 'magic'],
    scaling: { primary: ['crit', 'critBonus'], secondary: ['attackSpeed', 'range'] }
  },
  {
    name: 'Mosh Pit',
    tags: ['bard', 'aoe', 'persistent'],
    scaling: { primary: ['area', 'movementSpeed'], secondary: ['damage', 'force'] }
  },
  {
    name: 'Pyrotechnics',
    tags: ['bard', 'elemental', 'fire'],
    scaling: { primary: ['damage', 'area'], secondary: ['critBonus', 'multistrike'] }
  },
  {
    name: 'Wall of Death',
    tags: ['bard', 'aoe', 'persistent'],
    scaling: { primary: ['area', 'damage'], secondary: ['movementSpeed', 'force'] }
  }
]
