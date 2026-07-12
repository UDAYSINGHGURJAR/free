export interface Resource {
  id: string;
  name: string;
  description: string;
  detailedDescription: string;
  category: 'addons' | 'shaders' | 'texture_packs' | 'builds_maps' | 'skins';
  images: string[];
  downloadUrl: string;
  releaseDate: string; // ISO format
  views: number;
  downloads: number;
  author: string;
  version: string;
  size: string;
}

export type CategoryFilter = 'infinite' | 'addons' | 'shaders' | 'texture_packs' | 'builds_maps' | 'skins' | 'favorites';

export type SortFilter = 'newest' | 'oldest' | 'name_asc' | 'name_desc';
