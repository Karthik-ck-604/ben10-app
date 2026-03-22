import type { AlienData } from '../types'

export const classicAliens: AlienData[] = [
  {
    name: 'Heatblast', image: '/aliens/classic/heatblast.png', season: 'classic', hasUltimate: false,
    species: 'Pyronite', homePlanet: 'Pyros',
    description: 'A magma-based life form whose body burns at extreme temperatures. Ben\'s very first alien transformation and one of his most iconic.',
    powers: ['Pyrokinesis', 'Fire blasts', 'Heat immunity', 'Fire flight'],
    weakness: 'Water and ice attacks', firstAppearance: 'And Then There Were 10',
    dialogue: 'You want hot? I\'ll give you hot!',
    attackPower: 9, strength: 7, speed: 6, intelligence: 5, cinematicDesc: 'Pure fire zero mercy'
  },
  {
    name: 'Diamondhead', image: '/aliens/classic/diamondhead.png', season: 'classic', hasUltimate: false,
    species: 'Petrosapien', homePlanet: 'Petropia',
    description: 'A silicon-based lifeform with a body of indestructible crystals. Can reshape his form into razor-sharp weapons and deflect energy blasts.',
    powers: ['Crystal projectiles', 'Diamond hard body', 'Crystal constructs', 'Light refraction'],
    weakness: 'Sonic vibrations shatter crystals', firstAppearance: 'And Then There Were 10',
    dialogue: 'Time to cut this short!',
    attackPower: 8, strength: 9, speed: 4, intelligence: 6, cinematicDesc: 'Unbreakable and unstoppable'
  },
  {
    name: 'XLR8', image: '/aliens/classic/xlr8.png', season: 'classic', hasUltimate: false,
    species: 'Kineceleran', homePlanet: 'Kinet',
    description: 'A velociraptor-like alien capable of speeds exceeding 500mph. Can create powerful tornados by running in tight circles.',
    powers: ['Super speed', 'Tornado creation', 'Wall running', 'Instant acceleration'],
    weakness: 'Electrical attacks and slippery surfaces', firstAppearance: 'And Then There Were 10',
    dialogue: 'Speed is the only language I speak!',
    attackPower: 6, strength: 5, speed: 10, intelligence: 6, cinematicDesc: 'Faster than your eyes'
  },
  {
    name: 'Four Arms', image: '/aliens/classic/four_arms.png', season: 'classic', hasUltimate: false,
    species: 'Tetramand', homePlanet: 'Khoros',
    description: 'A massive four-armed powerhouse from the warrior planet Khoros. One of the physically strongest aliens in the Omnitrix.',
    powers: ['Super strength', 'Enhanced durability', 'Shockwave clap', 'Powerful leaping'],
    weakness: 'Slowness and can be outmaneuvered', firstAppearance: 'Washington B.C.',
    dialogue: 'Now you\'re gonna get it!',
    attackPower: 10, strength: 10, speed: 3, intelligence: 4, cinematicDesc: 'Four fists one outcome'
  },
  {
    name: 'Grey Matter', image: '/aliens/classic/graymatter.png', season: 'classic', hasUltimate: false,
    species: 'Galvan', homePlanet: 'Galvan Prime',
    description: 'A tiny genius alien standing only 5 inches tall. What he lacks in size, he makes up for in intelligence — the smartest being in 5 galaxies.',
    powers: ['Super intelligence', 'Tech manipulation', 'Small infiltration', 'Analytical mind'],
    weakness: 'Extremely small and physically weak', firstAppearance: 'Washington B.C.',
    dialogue: 'Size doesn\'t matter when you\'re this smart!',
    attackPower: 2, strength: 1, speed: 4, intelligence: 10, cinematicDesc: 'Genius in tiny form'
  },
  {
    name: 'Wildmutt', image: '/aliens/classic/wildmutt.png', season: 'classic', hasUltimate: false,
    species: 'Vulpimancer', homePlanet: 'Vulpin',
    description: 'A feral beast without eyes, relying purely on enhanced senses that far exceed any creature on Earth. Raw aggression personified.',
    powers: ['Enhanced smell', 'Super agility', 'Porcupine quills', 'Expert tracking'],
    weakness: 'Strong smells overwhelm all senses', firstAppearance: 'And Then There Were 10',
    dialogue: '*growls ferociously*',
    attackPower: 7, strength: 8, speed: 8, intelligence: 2, cinematicDesc: 'All instinct all aggression'
  },
  {
    name: 'Upgrade', image: '/aliens/classic/upgrade.png', season: 'classic', hasUltimate: false,
    species: 'Mechamorph', homePlanet: 'Galvan B',
    description: 'A techno-organic alien that can merge with and enhance any technology. Upgrades machines into powerful alien weapons.',
    powers: ['Tech merge', 'Machine upgrade', 'Optic beam', 'Shapeshifting'],
    weakness: 'EMPs and electrical surges', firstAppearance: 'Permanent Retirement',
    dialogue: 'Time for an upgrade!',
    attackPower: 7, strength: 6, speed: 5, intelligence: 8, cinematicDesc: 'Technology evolved beyond limits'
  },
  {
    name: 'Ghostfreak', image: '/aliens/classic/ghostfreak.png', season: 'classic', hasUltimate: false,
    species: 'Ectonurite', homePlanet: 'Anur Phaetos',
    description: 'A ghostly alien with terrifying abilities. Can turn invisible, phase through solid matter, and possess other beings.',
    powers: ['Intangibility', 'Invisibility', 'Possession', 'Tentacle extension'],
    weakness: 'Direct sunlight is lethal', firstAppearance: 'Permanent Retirement',
    dialogue: 'You can\'t fight what you can\'t see!',
    attackPower: 6, strength: 4, speed: 7, intelligence: 7, cinematicDesc: 'Terror from beyond reality'
  },
  {
    name: 'Stinkfly', image: '/aliens/classic/stinkfly.png', season: 'classic', hasUltimate: false,
    species: 'Lepidopterran', homePlanet: 'Lepidopterra',
    description: 'A bug-like alien with large wings capable of high-speed flight. Shoots slime from his eye stalks and tail.',
    powers: ['Flight', 'Slime projectiles', 'Sharp tail', '360° vision'],
    weakness: 'Wings are fragile, water weighs them down', firstAppearance: 'Washington B.C.',
    dialogue: 'Prepare for a sticky situation!',
    attackPower: 5, strength: 4, speed: 8, intelligence: 5, cinematicDesc: 'Wings of pure mayhem'
  },
  {
    name: 'Ripjaws', image: '/aliens/classic/ripjaws.png', season: 'classic', hasUltimate: false,
    species: 'Piscciss Volann', homePlanet: 'Piscciss',
    description: 'An aquatic alien with razor-sharp teeth, powerful jaws, and a fish-like tail. Dominates in any underwater environment.',
    powers: ['Super swimming', 'Steel jaws', 'Underwater breathing', 'Tail whip'],
    weakness: 'Cannot survive long without water', firstAppearance: 'The Krakken',
    dialogue: 'Time to take a bite!',
    attackPower: 7, strength: 7, speed: 7, intelligence: 4, cinematicDesc: 'Terror of the deep'
  },
  {
    name: 'Cannonbolt', image: '/aliens/classic/cannonbolt.png', season: 'classic', hasUltimate: false,
    species: 'Arburian Pelarota', homePlanet: 'Arburia',
    description: 'A bulky alien that can curl into a near-indestructible ball and roll at incredible speeds, crushing everything in its path.',
    powers: ['Rolling ball form', 'Impact resistance', 'Gyroscopic spin', 'Ricocheting'],
    weakness: 'Slow and clumsy outside ball form', firstAppearance: 'The Big Tick',
    dialogue: 'Time to roll!',
    attackPower: 8, strength: 8, speed: 7, intelligence: 5, cinematicDesc: 'Unstoppable rolling force'
  },
  {
    name: 'Wildvine', image: '/aliens/classic/wildvine.png', season: 'classic', hasUltimate: false,
    species: 'Florauna', homePlanet: 'Flors Verdance',
    description: 'A plant-based alien with vine-like limbs. Can stretch, grow thorns, and merge with plant life to control it.',
    powers: ['Vine stretching', 'Seed bombs', 'Plant control', 'Regeneration'],
    weakness: 'Fire and cold temperatures', firstAppearance: 'Camp Fear',
    dialogue: 'Nature fights back!',
    attackPower: 6, strength: 6, speed: 5, intelligence: 6, cinematicDesc: 'Nature unleashed in fury'
  },
  {
    name: 'Blitzwolfer', image: '/aliens/classic/blitzwolfer.png', season: 'classic', hasUltimate: false,
    species: 'Loboan', homePlanet: 'Luna Lobo',
    description: 'A werewolf-like alien with incredible strength, agility, and a devastating sonic howl that can shatter objects.',
    powers: ['Sonic howl', 'Enhanced strength', 'Super agility', 'Night vision'],
    weakness: 'Sensitive ears can be exploited', firstAppearance: 'Benwolf',
    dialogue: 'AWOOOOO!',
    attackPower: 8, strength: 8, speed: 7, intelligence: 5, cinematicDesc: 'Howl of pure destruction'
  },
  {
    name: 'Snare-Oh', image: '/aliens/classic/snare-oh.png', season: 'classic', hasUltimate: false,
    species: 'Thep Khufan', homePlanet: 'Anur Khufos',
    description: 'A mummy-like alien wrapped in living bandages that can extend, reshape, and trap opponents.',
    powers: ['Bandage extension', 'Body reform', 'Constriction', 'Durability'],
    weakness: 'Fire burns bandages', firstAppearance: 'Under Wraps',
    dialogue: 'You\'re all wrapped up!',
    attackPower: 6, strength: 7, speed: 5, intelligence: 5, cinematicDesc: 'Ancient power reborn'
  },
  {
    name: 'Frankenstrike', image: '/aliens/classic/frankenstrike.png', season: 'classic', hasUltimate: false,
    species: 'Transylian', homePlanet: 'Anur Transyl',
    description: 'A Frankenstein monster-like alien that can generate and project powerful electrical blasts from the Tesla coils on his back.',
    powers: ['Electrokinesis', 'Super strength', 'Electromagnetic pulses', 'Conductivity'],
    weakness: 'Insulating materials block powers', firstAppearance: 'The Return',
    dialogue: 'Feel the power of lightning!',
    attackPower: 8, strength: 8, speed: 4, intelligence: 6, cinematicDesc: 'Lightning given monstrous form'
  },
  {
    name: 'Upchuck', image: '/aliens/classic/upchuck.png', season: 'classic', hasUltimate: false,
    species: 'Gourmand', homePlanet: 'Peptos XI',
    description: 'A small alien with multiple stomachs that can consume virtually any material and spit it back as explosive energy.',
    powers: ['Matter ingestion', 'Energy expulsion', 'Acid spit', 'Elastic tongue'],
    weakness: 'Small size, limited combat range', firstAppearance: 'The Visitor',
    dialogue: 'Lunch time!',
    attackPower: 7, strength: 3, speed: 4, intelligence: 5, cinematicDesc: 'Eats everything spits destruction'
  },
  {
    name: 'Ditto', image: '/aliens/classic/ditto.png', season: 'classic', hasUltimate: false,
    species: 'Splixson', homePlanet: 'Hathor',
    description: 'An alien that can duplicate himself into an unlimited number of copies. Each clone shares pain with the original.',
    powers: ['Self-duplication', 'Flexibility', 'Enhanced agility', 'Swarm tactics'],
    weakness: 'Clones share pain, destroying one hurts all', firstAppearance: 'Divided We Stand',
    dialogue: 'More of me means more fun!',
    attackPower: 5, strength: 4, speed: 6, intelligence: 5, cinematicDesc: 'Infinite copies infinite chaos'
  },
  {
    name: 'Eye Guy', image: '/aliens/classic/eye_guy.png', season: 'classic', hasUltimate: false,
    species: 'Opticoid', homePlanet: 'Sightra',
    description: 'An alien covered in eyes across his entire body. Each eye can fire different energy beams — fire, ice, electric.',
    powers: ['Optic beams', 'Fire rays', 'Freeze rays', '360° vision'],
    weakness: 'Chest eye is vulnerable weak point', firstAppearance: 'Ben 10 vs. the Negative 10',
    dialogue: 'I\'ve got my eye on you — all of them!',
    attackPower: 8, strength: 5, speed: 5, intelligence: 6, cinematicDesc: 'All seeing all destroying'
  },
  {
    name: 'Way Big', image: '/aliens/classic/way_big.png', season: 'classic', hasUltimate: false,
    species: 'To\'kustar', homePlanet: 'Cosmic Storms',
    description: 'A colossal alien standing over 100 feet tall. One of the most powerful aliens in the Omnitrix, capable of cosmic-level destruction.',
    powers: ['Immense strength', 'Cosmic ray', 'Gigantic size', 'Near invulnerability'],
    weakness: 'Fin on head is weak spot', firstAppearance: 'Ken 10',
    dialogue: 'You picked the wrong planet!',
    attackPower: 10, strength: 10, speed: 3, intelligence: 6, cinematicDesc: 'Cosmic titan planet destroyer'
  },
  {
    name: 'Spitter', image: '/aliens/classic/spitter.png', season: 'classic', hasUltimate: false,
    species: 'Spheroid', homePlanet: 'Scalpasc',
    description: 'A pufferfish-like alien that can inflate and spit powerful slime projectiles at high velocity.',
    powers: ['Slime spit', 'Body inflation', 'High pressure blasts', 'Water resistance'],
    weakness: 'Slow movement, limited range', firstAppearance: 'Ken 10',
    dialogue: 'Hope you like slime!',
    attackPower: 5, strength: 5, speed: 3, intelligence: 4, cinematicDesc: 'Slime cannon unleashed'
  },
  {
    name: 'Arctiguana', image: '/aliens/classic/arctiguana.png', season: 'classic', hasUltimate: false,
    species: 'Polar Manzardill', homePlanet: 'X\'Nelli',
    description: 'A lizard-like alien that can breathe powerful ice blasts and freeze everything in his path to absolute zero.',
    powers: ['Ice breath', 'Freeze ray', 'Cold immunity', 'Ice constructs'],
    weakness: 'Heat and fire attacks', firstAppearance: 'Ken 10',
    dialogue: 'Time to chill out!',
    attackPower: 7, strength: 5, speed: 5, intelligence: 5, cinematicDesc: 'Freeze everything in sight'
  },
  {
    name: 'Buzzshock', image: '/aliens/classic/buzzshock.png', season: 'classic', hasUltimate: false,
    species: 'Nosedeenian', homePlanet: 'Nosedeen Quasar',
    description: 'A tiny electrical alien that can generate massive amounts of electricity and duplicate by absorbing power.',
    powers: ['Electrokinesis', 'Self-duplication', 'Electrical absorption', 'Flight'],
    weakness: 'Insulating materials, water shorts circuits', firstAppearance: 'Ben 10 vs. the Negative 10',
    dialogue: 'Buzz buzz ZAP!',
    attackPower: 6, strength: 3, speed: 8, intelligence: 5, cinematicDesc: 'Living lightning bolt'
  }
]
