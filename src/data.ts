import { Resource } from './types';

export const INITIAL_RESOURCES: Resource[] = [
  {
    id: 'addon-furniture',
    name: 'Modern Furniture Add-on',
    description: 'Add over 150+ fully functional, beautifully modeled modern furniture pieces to your worlds.',
    detailedDescription: 'Transform your Minecraft houses into stunning modern homes! This add-on features highly detailed 3D models including smart TVs, luxury sofas, modern kitchen appliances, working ceiling fans, gaming setups, and vibrant outdoor patio sets. Most items are fully interactive—sit on chairs, turn on lamps, and store items in cabinets!',
    category: 'addons',
    images: [
      'https://images.unsplash.com/photo-1600121848594-d8644e57abab?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&auto=format&fit=crop&q=80'
    ],
    downloadUrl: 'https://mediafire.com/download/modern_furniture_v1.2',
    releaseDate: '2026-07-10T14:30:00Z',
    views: 1420,
    downloads: 854,
    author: 'MCMPDL Team',
    version: '1.2.0',
    size: '12.4 MB'
  },
  {
    id: 'shader-ultra-rtx',
    name: 'Ultra RTX Shaders (Sadders)',
    description: 'Hyper-realistic volumetric lighting, cinematic water reflections, and gorgeous waving foliage.',
    detailedDescription: 'Experience Minecraft like never before with breathtaking graphics. This shader package (locally known as "Sadders") introduces advanced ray-tracing techniques, highly realistic dynamic water waves with clear depth perception, wet surfaces during rainfall, volumetric clouds, and physics-based waving tree leaves. Optimized for high-end mobile and PC devices.',
    category: 'shaders',
    images: [
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1472214222541-d510753a4907?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&auto=format&fit=crop&q=80'
    ],
    downloadUrl: 'https://github.com/ncmpbn/rtx-shaders-release',
    releaseDate: '2026-07-11T18:00:00Z',
    views: 3120,
    downloads: 1980,
    author: 'RTX Developer Lab',
    version: '4.1.0',
    size: '8.1 MB'
  },
  {
    id: 'addon-dinosaurs',
    name: 'Jurassic Craft Expansion',
    description: 'Bring prehistoric life to your game with over 20+ realistic dinosaurs, fossils, and custom animations.',
    detailedDescription: 'Enter a world of giant predators and mighty herbivores. This addon lets you explore custom biomes where Tyrannosaurus Rex, Raptors, Triceratops, and Brachiosaurus roam. Excavate ancient fossils, extract DNA in high-tech laboratories, breed your own baby dinosaurs, and ride them across the landscape! Includes custom sound effects and boss battles.',
    category: 'addons',
    images: [
      'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1569003339405-ea396a5a8a90?w=800&auto=format&fit=crop&q=80'
    ],
    downloadUrl: 'https://mediafire.com/download/jurassic_craft_addon',
    releaseDate: '2026-07-08T09:15:00Z',
    views: 940,
    downloads: 512,
    author: 'Prehistoric Studios',
    version: '1.0.5',
    size: '22.8 MB'
  },
  {
    id: 'texture-faithful',
    name: 'Faithful 64x HD Texture Pack',
    description: 'Double the default vanilla texture resolution while preserving the core, nostalgic look of Minecraft.',
    detailedDescription: 'Enhance your visuals without changing the feel of the game! The Faithful 64x64 Texture Pack cleans up pixelated block edges, adds rich micro-details to items, makes armor and weapons look razor-sharp, and refines the environment while staying 100% true to the original vanilla artwork. Perfect for survival builders and PvP players alike.',
    category: 'texture_packs',
    images: [
      'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80'
    ],
    downloadUrl: 'https://drive.google.com/uc?export=download&id=faithful_64x_pack',
    releaseDate: '2026-07-12T05:00:00Z',
    views: 2450,
    downloads: 1530,
    author: 'VoxelArt Collective',
    version: '3.2.0',
    size: '18.2 MB'
  },
  {
    id: 'map-skyblock-evo',
    name: 'Skyblock Evolution Island',
    description: 'The ultimate Skyblock map featuring custom merchant shops, interactive quests, and 12 floating biomes.',
    detailedDescription: 'Start on a lone oak tree with a single chest of lava and ice, and expand your empire across 12 diverse floating islands! Each island features unique spawners, valuable hidden loot, and custom quest logs that unlock magic items. Challenge yourself with a built-in economic shop system where you trade blocks for epic gears.',
    category: 'builds_maps',
    images: [
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&auto=format&fit=crop&q=80'
    ],
    downloadUrl: 'https://mediafire.com/download/skyblock_evo_world',
    releaseDate: '2026-07-05T12:00:00Z',
    views: 1840,
    downloads: 1105,
    author: 'Blocky Builders Co.',
    version: '2.0.1',
    size: '15.9 MB'
  },
  {
    id: 'skin-neon-gamers',
    name: 'Neon Gamer Crew Skin Pack',
    description: 'A collection of 15 high-definition cybernetic skins with color-shifting neon highlights.',
    detailedDescription: 'Stand out in multiplayer servers and lobbies with this premium skin pack! Includes 15 distinct characters with sci-fi hoodies, glowing headphones, animated cyberware patches, and futuristic eyewear. All skins support 3D outer layers for extra volume and aesthetic flair.',
    category: 'skins',
    images: [
      'https://images.unsplash.com/photo-1616469829581-73993eb86b02?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1563089145-599997674d42?w=800&auto=format&fit=crop&q=80'
    ],
    downloadUrl: 'https://drive.google.com/uc?export=download&id=neon_gamers_skins',
    releaseDate: '2026-07-02T16:45:00Z',
    views: 730,
    downloads: 412,
    author: 'SkinArt Studio',
    version: '1.0.0',
    size: '1.5 MB'
  },
  {
    id: 'shader-aura-classic',
    name: 'Aura Classic Shaders (Sadders)',
    description: 'An ultra-lightweight shader pack providing vibrant warm lighting, subtle shadows, and soft ambient wind.',
    detailedDescription: 'Tired of laggy shaders but still want a gorgeous looking game? Aura Classic Shaders (Sadders) are designed from scratch for performance. Get cozy, high-quality golden hours, beautiful night skies filled with soft twinkling stars, waving plants, and clear translucent blue waters without compromising your framerate. Great for survival and casual play.',
    category: 'shaders',
    images: [
      'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&auto=format&fit=crop&q=80'
    ],
    downloadUrl: 'https://mediafire.com/download/aura_classic_shaders',
    releaseDate: '2026-07-06T10:00:00Z',
    views: 1560,
    downloads: 980,
    author: 'Aura Shader Labs',
    version: '1.4.2',
    size: '4.2 MB'
  },
  {
    id: 'map-medieval-castle',
    name: 'Medieval Kingdom & Castle Castle',
    description: 'A massive, highly realistic royal city with dynamic castle halls, dungeons, and hidden treasure quests.',
    detailedDescription: 'Step into the past with this beautifully crafted Medieval Kingdom. Explore a towering central castle complete with a throne room, grand library, massive dining halls, and deep mysterious dungeons. Surrounding the castle is a sprawling village with windmill farms, bustling markets, custom merchant NPCs, and a safe harbor.',
    category: 'builds_maps',
    images: [
      'https://images.unsplash.com/photo-1533105079780-92b9be482077?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1508193638397-1c4234db14d8?w=800&auto=format&fit=crop&q=80'
    ],
    downloadUrl: 'https://mediafire.com/download/medieval_kingdom_castle',
    releaseDate: '2026-06-25T08:00:00Z',
    views: 1280,
    downloads: 642,
    author: 'Castle Builders Collective',
    version: '1.0.0',
    size: '45.1 MB'
  }
];
