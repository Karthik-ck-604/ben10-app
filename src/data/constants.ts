import type { SeasonConfig } from './types'

export const ULTIMATE_ALIENS = [
  'big_chill', 'cannonbolt', 'echo_echo', 'humungousaur',
  'spidermonkey', 'swampfire', 'way_big', 'wildmutt'
]

export const SEASONS: SeasonConfig[] = [
  {
    id: 'classic',
    label: 'Classic',
    years: '2005 – 2008',
    folder: 'classic',
    benImage: '/aliens/main_page/classic_ben.png',
    watchImage: '/aliens/main_page/classic_ben_watch.png',
    posterImage: '/aliens/main_page/ben_classic_poster.jpg',
    videoSrc: '/aliens/all_seasons_video/classic_ben10.mp4',
    heroTitle: 'BEN 10',
    heroSubtitle: 'A boy. A watch. A universe of aliens.',
    watchName: 'Omnitrix',
    alienCount: 22,
    benTitle: 'Ben Tennyson — Age 10',
    benOrigin: 'On a camping trip with Grandpa Max and cousin Gwen, 10-year-old Ben discovers the Omnitrix — a mysterious alien device that permanently attaches to his wrist, granting him the power to transform into 10 alien heroes.',
    benEvolution: 'Ben grows from a selfish, video game-obsessed kid into a genuine hero. Every battle teaches him that power without responsibility means nothing.',
    benPersonality: 'Cocky, impulsive, and always the first to charge into danger. Ben\'s heart is in the right place even when his methods are chaotic.',
    benVillains: 'Vilgax, Kevin 11, The Forever Knights, Dr. Animo, Hex, Charmcaster, Zombozo, Clancy'
  },
  {
    id: 'alien-force',
    label: 'Alien Force',
    years: '2008 – 2010',
    folder: 'alien_force',
    benImage: '/aliens/main_page/alien_force_ben.png',
    watchImage: '/aliens/main_page/aline_force_watch.png',
    posterImage: '/aliens/main_page/alien_force_poster.jpg',
    videoSrc: '/aliens/all_seasons_video/alien_force.mp4',
    heroTitle: 'BEN 10: ALIEN FORCE',
    heroSubtitle: 'The universe needed a hero. It got something better.',
    watchName: 'Omnitrix Mark II',
    alienCount: 13,
    benTitle: 'Ben Tennyson — Age 15',
    benOrigin: 'Five years after removing the Omnitrix, Ben reattaches a new version to battle the Highbreed invasion threatening Earth and the entire galaxy.',
    benEvolution: 'Teenage Ben is calmer, more strategic, and genuinely mature. He leads a team with Gwen and Kevin, showing real leadership for the first time.',
    benPersonality: 'More serious and tactical than his younger self. Ben has grown into a true leader who thinks before he acts — most of the time.',
    benVillains: 'Highbreed, DNAliens, Vilgax, Kevin 11 (turned villain), Albedo, Darkstar'
  },
  {
    id: 'ultimate-alien',
    label: 'Ultimate Alien',
    years: '2010 – 2012',
    folder: 'ultimate_alien',
    benImage: '/aliens/main_page/ultimate_ben.png',
    watchImage: '/aliens/main_page/ultimate_watch.png',
    posterImage: '/aliens/main_page/ultimate_alien_poster.jpg',
    videoSrc: '/aliens/all_seasons_video/ultimate_alien.mp4',
    heroTitle: 'BEN 10: ULTIMATE ALIEN',
    heroSubtitle: 'Every alien. Ultimate power. Ultimate responsibility.',
    watchName: 'Ultimatrix',
    alienCount: 18,
    benTitle: 'Ben Tennyson — Age 16',
    benOrigin: 'Now a worldwide celebrity after his secret identity is exposed, Ben wields the Ultimatrix — a device that can push his aliens to their evolutionary limits.',
    benEvolution: 'Ben faces the weight of fame and near-godlike power. He must balance being a teenager with being the universe\'s most powerful hero.',
    benPersonality: 'Confident but humble. Ben has finally found the balance between his heroic duty and personal life, though fame constantly tests that balance.',
    benVillains: 'Aggregor, Ultimate Kevin, Diagon, Esoterica, Dagon\'s servants, Vilgax'
  },
  {
    id: 'omniverse',
    label: 'Omniverse',
    years: '2012 – 2014',
    folder: 'omniverse',
    benImage: '/aliens/main_page/omniverse_ben.png',
    watchImage: '/aliens/main_page/omniverse_watch.png',
    posterImage: '/aliens/main_page/omniverse_poster.jpg',
    videoSrc: '/aliens/all_seasons_video/omniverse.mp4',
    heroTitle: 'BEN 10: OMNIVERSE',
    heroSubtitle: 'All of time. All of space. One watch.',
    watchName: 'New Omnitrix',
    alienCount: 16,
    benTitle: 'Ben Tennyson — Age 16',
    benOrigin: 'Working with the Plumbers and new partner Rook, Ben patrols Bellwood and beyond with a rebuilt Omnitrix featuring over 60 accessible aliens.',
    benEvolution: 'Ben explores his past, present, and future across multiple timelines. He confronts who he was and who he\'s becoming as a hero and a person.',
    benPersonality: 'Relaxed, confident, and funny again. Ben has fully accepted his role as a hero and leans into it with humor and style.',
    benVillains: 'Malware, Khyber, Albedo, Vilgax (multiple timelines), Zs\'Skayr, Dr. Psychobos'
  }
]
