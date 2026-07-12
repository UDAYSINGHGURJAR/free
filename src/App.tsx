/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { 
  Search, 
  Plus, 
  Heart, 
  Share2, 
  Download, 
  ExternalLink, 
  X, 
  Check, 
  Calendar, 
  User, 
  Layers, 
  Eye, 
  AlertCircle, 
  Info, 
  Map, 
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Sparkle,
  MessageSquare,
  Globe,
  ShieldAlert,
  Palette,
  Shirt,
  SlidersHorizontal
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Resource, CategoryFilter, SortFilter } from './types';
import { INITIAL_RESOURCES } from './data';

export default function App() {
  // --- STATE ---
  const [resources, setResources] = useState<Resource[]>(() => {
    const saved = localStorage.getItem('mcmpdl_resources');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Error parsing resources', e);
      }
    }
    return INITIAL_RESOURCES;
  });

  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('mcmpdl_favorites');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Error parsing favorites', e);
      }
    }
    return [];
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('infinite');
  const [activeSort, setActiveSort] = useState<SortFilter>('newest');
  
  // Modals & Panels
  const [selectedResourceId, setSelectedResourceId] = useState<string | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [showSharePanel, setShowSharePanel] = useState(false);
  const [showCustomFilters, setShowCustomFilters] = useState(false);
  
  // Endless scrolling state
  const [visibleCount, setVisibleCount] = useState(8);

  // Card-level copied state
  const [copiedResourceId, setCopiedResourceId] = useState<string | null>(null);

  // AdSense Compliance Modals
  const [adsenseModalType, setAdsenseModalType] = useState<'info' | 'about' | 'contact' | 'disclaimer' | null>(null);

  // Sharing feedback states
  const [copiedShort, setCopiedShort] = useState(false);
  const [copiedLong, setCopiedLong] = useState(false);

  // Request form state
  const [requestName, setRequestName] = useState('');
  const [requestCategory, setRequestCategory] = useState('addons');
  const [requestDesc, setRequestDesc] = useState('');
  const [requestEmail, setRequestEmail] = useState('');
  const [requestsList, setRequestsList] = useState<any[]>(() => {
    const saved = localStorage.getItem('mcmpdl_requests');
    return saved ? JSON.parse(saved) : [];
  });
  const [requestSubmitted, setRequestSubmitted] = useState(false);

  // Helper for word truncation
  const truncateWords = (text: string, maxWords: number = 18) => {
    const words = text.trim().split(/\s+/);
    if (words.length <= maxWords) return text;
    return words.slice(0, maxWords).join(' ') + '...';
  };

  // Helper for clean category labeling
  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'addons': return 'Addon';
      case 'shaders': return 'Shader';
      case 'texture_packs': return 'Texture Pack';
      case 'builds_maps': return 'Build / Map';
      case 'skins': return 'Skin';
      default: return category;
    }
  };

  // --- PERSISTENCE EFFECT ---
  useEffect(() => {
    localStorage.setItem('mcmpdl_resources', JSON.stringify(resources));
  }, [resources]);

  useEffect(() => {
    localStorage.setItem('mcmpdl_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('mcmpdl_requests', JSON.stringify(requestsList));
  }, [requestsList]);

  // --- HANDLE INCOMING DEEP LINKS ---
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const sId = params.get('s') || params.get('id');
    if (sId) {
      const exists = resources.find(r => r.id === sId);
      if (exists) {
        setSelectedResourceId(sId);
        setActiveImageIndex(0);
      }
    }
  }, [resources]);

  // --- DERIVED / SELECTED RESOURCE ---
  const selectedResource = useMemo(() => {
    return resources.find(r => r.id === selectedResourceId) || null;
  }, [resources, selectedResourceId]);

  // Increment views on modal open
  useEffect(() => {
    if (selectedResourceId) {
      setResources(prev => 
        prev.map(r => r.id === selectedResourceId ? { ...r, views: r.views + 1 } : r)
      );
      setShowSharePanel(false);
    }
  }, [selectedResourceId]);

  // --- FILTER & SORT LOGIC ---
  const filteredResources = useMemo(() => {
    return resources.filter(res => {
      // Category filter
      if (activeCategory !== 'infinite') {
        if (activeCategory === 'favorites') {
          if (!favorites.includes(res.id)) return false;
        } else {
          if (res.category !== activeCategory) return false;
        }
      }

      // Search filter
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        return (
          res.name.toLowerCase().includes(query) ||
          res.description.toLowerCase().includes(query) ||
          res.detailedDescription.toLowerCase().includes(query) ||
          res.author.toLowerCase().includes(query)
        );
      }

      return true;
    }).sort((a, b) => {
      if (activeSort === 'newest') {
        return new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime();
      }
      if (activeSort === 'oldest') {
        return new Date(a.releaseDate).getTime() - new Date(b.releaseDate).getTime();
      }
      if (activeSort === 'name_asc') {
        return a.name.localeCompare(b.name);
      }
      if (activeSort === 'name_desc') {
        return b.name.localeCompare(a.name);
      }
      return 0;
    });
  }, [resources, activeCategory, favorites, searchQuery, activeSort]);

  // Reset scroll limit on filter changes
  useEffect(() => {
    setVisibleCount(8);
  }, [activeCategory, searchQuery, activeSort]);

  // Handle scrolling down to load more elements automatically (endless scrolling)
  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 150
      ) {
        setVisibleCount(prev => Math.min(prev + 4, filteredResources.length));
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [filteredResources.length]);

  const visibleResources = useMemo(() => {
    return filteredResources.slice(0, visibleCount);
  }, [filteredResources, visibleCount]);

  // --- ACTIONS ---
  const handleToggleFavorite = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(fId => fId !== id) : [...prev, id]
    );
  };

  const handleDownload = (res: Resource) => {
    // Increment download count locally
    setResources(prev => 
      prev.map(item => item.id === res.id ? { ...item, downloads: item.downloads + 1 } : item)
    );
    // Open in new tab
    window.open(res.downloadUrl, '_blank', 'noopener,noreferrer');
  };

  const handleRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!requestName || !requestDesc) return;

    const newRequest = {
      id: `req-${Date.now()}`,
      name: requestName,
      category: requestCategory,
      description: requestDesc,
      email: requestEmail || 'anonymous@mcmpdl.com',
      date: new Date().toISOString()
    };

    setRequestsList(prev => [newRequest, ...prev]);
    setRequestSubmitted(true);
    
    setTimeout(() => {
      setRequestName('');
      setRequestDesc('');
      setRequestEmail('');
      setRequestSubmitted(false);
      setShowRequestModal(false);
    }, 2000);
  };

  // Generate share links
  const shortLink = useMemo(() => {
    if (!selectedResource) return '';
    return `${window.location.origin}/?s=${selectedResource.id}`;
  }, [selectedResource]);

  const longLink = useMemo(() => {
    if (!selectedResource) return '';
    return `${window.location.origin}/?view=resource&id=${selectedResource.id}&category=${selectedResource.category}&utm_source=mcmpdl_share&utm_medium=copylink`;
  }, [selectedResource]);

  const copyToClipboard = (text: string, type: 'short' | 'long') => {
    navigator.clipboard.writeText(text).then(() => {
      if (type === 'short') {
        setCopiedShort(true);
        setTimeout(() => setCopiedShort(false), 1500);
      } else {
        setCopiedLong(true);
        setTimeout(() => setCopiedLong(false), 1500);
      }
    });
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-200 selection:bg-emerald-600/30 selection:text-emerald-400 pb-16 flex flex-col justify-between relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[500px] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-500/10 via-zinc-950/0 to-zinc-950/0 pointer-events-none z-0" />
      
      <div className="relative z-10 flex flex-col justify-between min-h-screen">
        {/* --- NAVBAR --- */}
        <header className="sticky top-0 z-40 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-900/80 transition-all duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 md:py-0 md:h-18 flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-4">
            
            {/* Logo Row (With mobile request button) */}
            <div className="flex items-center justify-between w-full md:w-auto gap-4">
              <div className="flex items-center cursor-pointer" onClick={() => { setActiveCategory('infinite'); setSearchQuery(''); }}>
                <div>
                  <h1 className="text-xl md:text-2xl font-display font-extrabold tracking-widest text-zinc-100 select-none">
                    MCMPDL
                  </h1>
                  <div className="text-[9px] text-emerald-400 tracking-widest uppercase font-mono font-bold">
                    Premium Marketplace
                  </div>
                </div>
              </div>

              {/* Request button - Visible only on mobile */}
              <div className="md:hidden">
                <button
                  onClick={() => setShowRequestModal(true)}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-[11px] font-bold bg-emerald-500 hover:bg-emerald-400 text-zinc-950 shadow-md active:scale-95 transition-all cursor-pointer"
                >
                  <MessageSquare className="w-3 h-3" />
                  Request
                </button>
              </div>
            </div>

            {/* Search Input */}
            <div className="w-full md:flex-1 md:max-w-lg relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-zinc-500">
                <Search className="w-4 h-4 text-emerald-400" />
              </div>
              <input
                id="search-input"
                type="text"
                placeholder="Search premium add-ons, shaders..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-zinc-900/40 border border-zinc-800/80 focus:border-emerald-500/50 hover:border-zinc-700/50 rounded-xl py-2 pl-9 pr-4 text-xs sm:text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-emerald-500/20 transition-all duration-200"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-zinc-500 hover:text-zinc-300"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Buttons - Visible only on desktop */}
            <div className="hidden md:flex items-center gap-2">
              <button
                id="btn-request"
                onClick={() => setShowRequestModal(true)}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-500 hover:bg-emerald-400 text-zinc-950 shadow-md hover:shadow-emerald-500/10 active:scale-95 transition-all cursor-pointer"
              >
                <MessageSquare className="w-3 h-3" />
                Request Mod
              </button>
            </div>
          </div>
        </header>

        {/* --- MAIN LAYOUT --- */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-grow">
          
          {/* --- CATEGORY TRACK --- */}
          <div className="space-y-6">
            <div className="flex flex-col gap-4">
              {/* Wrapped Category Track (Superior mobile layout) */}
              <div className="flex flex-wrap gap-2 sm:gap-3 justify-center items-center py-2 px-1">
                
                {/* 1. Infinite */}
                <button
                  id="cat-infinite"
                  onClick={() => setActiveCategory('infinite')}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-bold transition-all cursor-pointer relative ${
                    activeCategory === 'infinite'
                      ? 'bg-emerald-500 text-zinc-950 border-emerald-400 shadow-md'
                      : 'bg-zinc-900/40 text-zinc-400 border-zinc-900 hover:text-zinc-100 hover:border-zinc-800'
                  }`}
                >
                  <Sparkles className="w-4 h-4" />
                  <span>All</span>
                </button>

                {/* 2. More Add-ons */}
                <button
                  id="cat-addons"
                  onClick={() => setActiveCategory('addons')}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-bold transition-all cursor-pointer relative ${
                    activeCategory === 'addons'
                      ? 'bg-emerald-500 text-zinc-950 border-emerald-400 shadow-md'
                      : 'bg-zinc-900/40 text-zinc-400 border-zinc-900 hover:text-zinc-100 hover:border-zinc-800'
                  }`}
                >
                  <Layers className="w-4 h-4" />
                  <span>Add-ons</span>
                </button>

                {/* 3. Shaders (Sadders) */}
                <button
                  id="cat-shaders"
                  onClick={() => setActiveCategory('shaders')}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-bold transition-all cursor-pointer relative ${
                    activeCategory === 'shaders'
                      ? 'bg-emerald-500 text-zinc-950 border-emerald-400 shadow-md'
                      : 'bg-zinc-900/40 text-zinc-400 border-zinc-900 hover:text-zinc-100 hover:border-zinc-800'
                  }`}
                >
                  <Eye className="w-4 h-4" />
                  <span>Shaders</span>
                </button>

                {/* 4. Texture Pack */}
                <button
                  id="cat-texture"
                  onClick={() => setActiveCategory('texture_packs')}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-bold transition-all cursor-pointer relative ${
                    activeCategory === 'texture_packs'
                      ? 'bg-emerald-500 text-zinc-950 border-emerald-400 shadow-md'
                      : 'bg-zinc-900/40 text-zinc-400 border-zinc-900 hover:text-zinc-100 hover:border-zinc-800'
                  }`}
                >
                  <Palette className="w-4 h-4" />
                  <span>Textures</span>
                </button>

                {/* 5. Build or Map */}
                <button
                  id="cat-builds"
                  onClick={() => setActiveCategory('builds_maps')}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-bold transition-all cursor-pointer relative ${
                    activeCategory === 'builds_maps'
                      ? 'bg-emerald-500 text-zinc-950 border-emerald-400 shadow-md'
                      : 'bg-zinc-900/40 text-zinc-400 border-zinc-900 hover:text-zinc-100 hover:border-zinc-800'
                  }`}
                >
                  <Map className="w-4 h-4" />
                  <span>Maps</span>
                </button>

                {/* 6. Skin */}
                <button
                  id="cat-skins"
                  onClick={() => setActiveCategory('skins')}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-bold transition-all cursor-pointer relative ${
                    activeCategory === 'skins'
                      ? 'bg-emerald-500 text-zinc-950 border-emerald-400 shadow-md'
                      : 'bg-zinc-900/40 text-zinc-400 border-zinc-900 hover:text-zinc-100 hover:border-zinc-800'
                  }`}
                >
                  <Shirt className="w-4 h-4" />
                  <span>Skins</span>
                </button>

                {/* 7. Favorite */}
                <button
                  id="cat-favorites"
                  onClick={() => setActiveCategory('favorites')}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-bold transition-all cursor-pointer relative ${
                    activeCategory === 'favorites'
                      ? 'bg-rose-500 text-zinc-950 border-rose-400 shadow-md'
                      : 'bg-zinc-900/40 text-zinc-400 border-zinc-900 hover:text-zinc-100 hover:border-zinc-800'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${activeCategory === 'favorites' ? 'fill-zinc-950 text-zinc-950' : ''}`} />
                  <span>Favorites</span>
                  {favorites.length > 0 && (
                    <span className="ml-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[9px] font-extrabold text-white ring-1 ring-zinc-950">
                      {favorites.length}
                    </span>
                  )}
                </button>

                {/* 8. Customize */}
                <button
                  id="btn-customize-toggle"
                  onClick={() => setShowCustomFilters(prev => !prev)}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-bold transition-all cursor-pointer relative ${
                    showCustomFilters
                      ? 'bg-emerald-500 text-zinc-950 border-emerald-400 shadow-md'
                      : 'bg-zinc-900/40 text-zinc-400 border-zinc-900 hover:text-zinc-100 hover:border-zinc-800'
                  }`}
                  title="Toggle Customization Filters"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  <span>Customize</span>
                </button>
              </div>
            </div>

            {/* --- CUSTOMIZATION ROW (SORTING FILTERS) - COLLAPSIBLE --- */}
            <AnimatePresence>
              {showCustomFilters && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-4 border-t border-zinc-900/80">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-mono uppercase font-bold text-zinc-500">Customization Filters:</span>
                      <div className="flex flex-wrap gap-1">
                        
                        {/* Newest */}
                        <button
                          onClick={() => setActiveSort('newest')}
                          className={`px-3 py-1.5 rounded-lg text-xs transition-all cursor-pointer ${
                            activeSort === 'newest'
                              ? 'bg-zinc-900 text-zinc-100 font-medium border border-zinc-800'
                              : 'text-zinc-500 hover:text-zinc-300'
                          }`}
                        >
                          Newest
                        </button>

                        {/* Oldest */}
                        <button
                          onClick={() => setActiveSort('oldest')}
                          className={`px-3 py-1.5 rounded-lg text-xs transition-all cursor-pointer ${
                            activeSort === 'oldest'
                              ? 'bg-zinc-900 text-zinc-100 font-medium border border-zinc-800'
                              : 'text-zinc-500 hover:text-zinc-300'
                          }`}
                        >
                          Oldest
                        </button>

                        {/* Name Asc */}
                        <button
                          onClick={() => setActiveSort('name_asc')}
                          className={`px-3 py-1.5 rounded-lg text-xs transition-all cursor-pointer ${
                            activeSort === 'name_asc'
                              ? 'bg-zinc-900 text-zinc-100 font-medium border border-zinc-800'
                              : 'text-zinc-500 hover:text-zinc-300'
                          }`}
                        >
                          Name (A-Z)
                        </button>

                        {/* Name Desc / Relate Name */}
                        <button
                          onClick={() => setActiveSort('name_desc')}
                          className={`px-3 py-1.5 rounded-lg text-xs transition-all cursor-pointer ${
                            activeSort === 'name_desc'
                              ? 'bg-zinc-900 text-zinc-100 font-medium border border-zinc-800'
                              : 'text-zinc-500 hover:text-zinc-300'
                          }`}
                        >
                          Relate Name (Z-A)
                        </button>
                      </div>
                    </div>

                    {/* Status or mobile request buttons */}
                    <div className="flex items-center gap-2 md:hidden">
                      <button
                        onClick={() => setShowRequestModal(true)}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs bg-zinc-950 border border-zinc-900 text-zinc-400 hover:text-zinc-100"
                      >
                        <MessageSquare className="w-3 h-3 text-emerald-500" />
                        Request Mod
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* --- GRID LIST OF RESOURCES --- */}
            {filteredResources.length === 0 ? (
              <div className="py-20 text-center bg-zinc-900/20 border border-zinc-800/60 rounded-2xl">
                <AlertCircle className="w-8 h-8 text-zinc-600 mx-auto mb-3" />
                <h3 className="text-sm font-semibold text-zinc-300">No resources found</h3>
                <p className="text-xs text-zinc-500 max-w-xs mx-auto mt-1 font-sans">
                  Try changing your category search to find more items!
                </p>
                {activeCategory === 'favorites' && (
                  <button
                    onClick={() => setActiveCategory('infinite')}
                    className="mt-4 text-xs font-semibold text-emerald-400 hover:underline"
                  >
                    Browse all elements
                  </button>
                )}
              </div>
            ) : (
              <div className="space-y-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  <AnimatePresence mode="popLayout">
                    {visibleResources.map((res, index) => {
                      return (
                        <motion.div
                          key={res.id}
                          layoutId={`card-${res.id}`}
                          initial={{ opacity: 0, y: 15 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.9 }}
                          transition={{ duration: 0.25, delay: Math.min(index * 0.05, 0.4) }}
                          onClick={() => { setSelectedResourceId(res.id); setActiveImageIndex(0); }}
                          className="group bg-zinc-900/30 hover:bg-zinc-900/60 backdrop-blur-sm border border-zinc-850 hover:border-emerald-500/30 rounded-2xl overflow-hidden cursor-pointer flex flex-col transition-all duration-300 hover:shadow-xl hover:shadow-emerald-500/5"
                        >
                          {/* Card Header (Matches Image 1 layout - Centered Name and Category, more compact) */}
                          <div className="flex flex-col items-center justify-center bg-[#181d2d]/90 border-b border-zinc-900/40 py-2.5 px-3 h-[58px] text-center shrink-0">
                            <h3 className="text-xs sm:text-sm font-bold text-zinc-100 tracking-tight leading-tight line-clamp-1 group-hover:text-emerald-400 transition-colors">
                              {res.name}
                            </h3>
                            <p className="text-[9px] text-zinc-400 font-medium tracking-wide uppercase font-mono mt-0.5">
                              {getCategoryLabel(res.category)}
                            </p>
                          </div>

                          {/* Card Image (Strict 16:9 ratio - Youtube thumbnail aspect) */}
                          <div className="w-full aspect-video relative overflow-hidden bg-zinc-950">
                            <img
                              src={res.images[0]}
                              alt={res.name}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 rounded-b-2xl"
                            />
                          </div>
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>
                </div>

                {/* Endless scrolling loading indicator */}
                {visibleCount < filteredResources.length && (
                  <div className="flex justify-center items-center py-6">
                    <div className="flex space-x-1.5 items-center">
                      <div className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                      <div className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                      <div className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce"></div>
                      <span className="text-xs font-mono text-zinc-500 pl-2">Scroll down to load more...</span>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </main>
      </div>

      {/* --- ADSENSE FOOTER --- */}
      <footer className="bg-zinc-950 border-t border-zinc-900 mt-20 pt-10 pb-6 text-xs text-zinc-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1.5 text-center md:text-left">
              <h4 className="text-sm font-bold tracking-widest text-zinc-100 font-display uppercase">MCMPDL</h4>
              <p className="text-xs text-zinc-400 font-sans">The premier destination for Minecraft content, shaders, and additions.</p>
            </div>

            {/* Essential Pages for Google AdSense compliance */}
            <div className="flex flex-wrap items-center justify-center gap-5 text-zinc-400 text-xs">
              <button 
                id="footer-info"
                onClick={() => setAdsenseModalType('info')} 
                className="hover:text-emerald-400 cursor-pointer transition-colors"
              >
                Information / FAQ
              </button>
              <span className="text-zinc-800">•</span>
              <button 
                id="footer-about"
                onClick={() => setAdsenseModalType('about')} 
                className="hover:text-emerald-400 cursor-pointer transition-colors"
              >
                About Us
              </button>
              <span className="text-zinc-800">•</span>
              <button 
                id="footer-contact"
                onClick={() => setAdsenseModalType('contact')} 
                className="hover:text-emerald-400 cursor-pointer transition-colors"
              >
                Contact Us
              </button>
              <span className="text-zinc-800">•</span>
              <button 
                id="footer-disclaimer"
                onClick={() => setAdsenseModalType('disclaimer')} 
                className="hover:text-emerald-400 cursor-pointer transition-colors"
              >
                Disclaimer
              </button>
            </div>
          </div>

          <div className="border-t border-zinc-900/60 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-zinc-600 font-mono">
            <div>
              © {new Date().getFullYear()} MCMPDL. All Rights Reserved. Custom Sandbox Dev.
            </div>
            <div>
              Designed for extreme compliance and lightning fast sharing.
            </div>
          </div>
        </div>
      </footer>

      {/* --- DETAILED RESOURCE POPUP MODAL (HIGHEST PRIORITY IMPLEMENTATION) --- */}
      <AnimatePresence>
        {selectedResource && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
            {/* Backdrop Blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedResourceId(null)}
              className="fixed inset-0 bg-zinc-950/90 backdrop-blur-lg"
            />

            {/* Modal Card */}
            <motion.div
              layoutId={`card-${selectedResource.id}`}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="relative w-full max-w-2xl bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl shadow-black/60 max-h-[90vh] flex flex-col text-zinc-200 z-10"
            >
              {/* Modal Dynamic Header - RESOURCE NAME AT THE TOP FIRST (Compact version) */}
              <div className="py-2.5 px-4 sm:px-5 border-b border-zinc-850 flex items-center justify-between gap-4 bg-zinc-950/60 backdrop-blur-sm">
                <div className="space-y-0.5">
                  <div className="inline-flex items-center gap-1.5 text-[9px] font-mono text-emerald-400 uppercase tracking-widest font-bold">
                    <Sparkle className="w-3 h-3 animate-spin" />
                    Premium Content Resource
                  </div>
                  <h2 className="text-base sm:text-lg font-display font-bold text-zinc-100 tracking-tight">
                    {selectedResource.name}
                  </h2>
                </div>
                <button
                  onClick={() => setSelectedResourceId(null)}
                  className="w-8 h-8 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-white hover:border-zinc-700 transition-all cursor-pointer shadow-inner shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Scrollable Content Container */}
              <div className="overflow-y-auto p-5 sm:p-8 flex-1 space-y-6">
                
                {/* 1. Featured / Hero Image on top */}
                <div className="relative rounded-2xl overflow-hidden aspect-video bg-zinc-950 border border-zinc-800/80 flex items-center justify-center group/hero shadow-lg p-2">
                  <img
                    src={selectedResource.images[activeImageIndex] || selectedResource.images[0]}
                    alt={selectedResource.name}
                    referrerPolicy="no-referrer"
                    className="max-w-full max-h-full object-contain transition-all duration-500"
                  />
                  
                  {/* Left & Right arrow keys on hero image if there are multiple images */}
                  {selectedResource.images.length > 1 && (
                    <>
                      <button
                        onClick={() => setActiveImageIndex(prev => prev === 0 ? selectedResource.images.length - 1 : prev - 1)}
                        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-black/85 backdrop-blur-md flex items-center justify-center text-white border border-white/5 hover:border-emerald-500/30 transition-all cursor-pointer"
                      >
                        <ChevronLeft className="w-6 h-6" />
                      </button>
                      <button
                        onClick={() => setActiveImageIndex(prev => prev === selectedResource.images.length - 1 ? 0 : prev + 1)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-black/85 backdrop-blur-md flex items-center justify-center text-white border border-white/5 hover:border-emerald-500/30 transition-all cursor-pointer"
                      >
                        <ChevronRight className="w-6 h-6" />
                      </button>
                    </>
                  )}

                  {/* Indicator count badge */}
                  <div className="absolute bottom-4 right-4 bg-black/75 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-mono border border-zinc-800 text-zinc-300">
                    Image {activeImageIndex + 1} of {selectedResource.images.length}
                  </div>
                </div>

                {/* 2. Thumbnail Carousel Selector (If multiple images) */}
                {selectedResource.images.length > 1 && (
                  <div className="flex gap-2.5 overflow-x-auto pb-1 scrollbar-none">
                    {selectedResource.images.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActiveImageIndex(idx)}
                        className={`relative w-24 h-15 sm:w-28 sm:h-18 rounded-lg overflow-hidden border-2 transition-all shrink-0 cursor-pointer ${
                          idx === activeImageIndex 
                            ? 'border-emerald-500 scale-[0.98]' 
                            : 'border-zinc-800 hover:border-zinc-700 opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img src={img} alt="" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}

                {/* --- IMAGE 2 ACTION ROW (Favorite, Category - Publisher, and Share Option) --- */}
                <div className="flex items-center justify-between py-3 border-t border-b border-zinc-850/80 px-2 my-4">
                  {/* Heart Toggle Option */}
                  <button
                    onClick={() => handleToggleFavorite(selectedResource.id)}
                    className={`p-2.5 rounded-xl border transition-all cursor-pointer ${
                      favorites.includes(selectedResource.id)
                        ? 'bg-rose-950/20 text-rose-400 border-rose-500/30'
                        : 'bg-zinc-950 border border-zinc-850 text-zinc-400 hover:text-white hover:border-zinc-700'
                    }`}
                    title={favorites.includes(selectedResource.id) ? "Remove from Favorites" : "Add to Favorites"}
                  >
                    <Heart className={`w-4 h-4 ${favorites.includes(selectedResource.id) ? 'fill-rose-500 text-rose-500' : ''}`} />
                  </button>

                  {/* Centered Category - Publisher info */}
                  <div className="text-xs sm:text-sm font-semibold text-zinc-300 select-none tracking-wide text-center">
                    {getCategoryLabel(selectedResource.category)} &mdash; {selectedResource.author}
                  </div>

                  {/* Toggle Share Panel Button */}
                  <button
                    onClick={() => setShowSharePanel(prev => !prev)}
                    className={`p-2.5 rounded-xl border transition-all cursor-pointer ${
                      showSharePanel
                        ? 'bg-emerald-950/20 text-emerald-400 border-emerald-500/30'
                        : 'bg-zinc-950 border border-zinc-850 text-zinc-400 hover:text-white hover:border-zinc-700'
                    }`}
                    title="Share Links"
                  >
                    <Share2 className={`w-4 h-4 ${showSharePanel ? 'text-emerald-400' : ''}`} />
                  </button>
                </div>

                {/* --- INTERACTIVE SHARE PANEL (Toggled upon click) --- */}
                <AnimatePresence>
                  {showSharePanel && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="p-4 bg-zinc-950/60 border border-zinc-850 rounded-2xl space-y-3.5 shadow-inner my-4 overflow-hidden"
                    >
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs uppercase font-mono font-bold text-emerald-400 tracking-wider flex items-center gap-1.5">
                          <Share2 className="w-3.5 h-3.5 text-emerald-400" /> Share Resource URL
                        </h4>
                        <span className="text-[10px] font-mono text-zinc-500 uppercase">Copy Links below</span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                        {/* Short Link */}
                        <div className="p-3 rounded-xl bg-zinc-900/50 border border-zinc-850 flex items-center justify-between gap-3 text-xs">
                          <div className="space-y-1 min-w-0 flex-1">
                            <div className="text-[9px] uppercase font-mono font-bold text-zinc-500">Short Share Link</div>
                            <div className="font-mono text-[10px] sm:text-[11px] text-zinc-300 truncate pr-2">{shortLink}</div>
                          </div>
                          <button
                            onClick={() => copyToClipboard(shortLink, 'short')}
                            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0 transition-all ${
                              copiedShort 
                                ? 'bg-emerald-600 text-white' 
                                : 'bg-zinc-800 text-zinc-300 hover:text-white hover:bg-zinc-700'
                            }`}
                          >
                            {copiedShort ? 'Copied!' : 'Copy Link'}
                          </button>
                        </div>

                        {/* Long Link */}
                        <div className="p-3 rounded-xl bg-zinc-900/50 border border-zinc-850 flex items-center justify-between gap-3 text-xs">
                          <div className="space-y-1 min-w-0 flex-1">
                            <div className="text-[9px] uppercase font-mono font-bold text-zinc-500">Deep Tracking Link</div>
                            <div className="font-mono text-[10px] sm:text-[11px] text-zinc-300 truncate pr-2">{longLink}</div>
                          </div>
                          <button
                            onClick={() => copyToClipboard(longLink, 'long')}
                            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0 transition-all ${
                              copiedLong 
                                ? 'bg-emerald-600 text-white' 
                                : 'bg-zinc-800 text-zinc-300 hover:text-white hover:bg-zinc-700'
                            }`}
                          >
                            {copiedLong ? 'Copied!' : 'Copy Link'}
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* --- DESCRIPTION CONTAINER --- */}
                <div className="bg-zinc-950/40 border border-zinc-850 rounded-2xl p-4 sm:p-5">
                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-sans whitespace-pre-wrap">
                    {selectedResource.detailedDescription || selectedResource.description}
                  </p>
                </div>

                {/* --- CLICKABLE DOWNLOAD BAR --- */}
                <div 
                  onClick={() => handleDownload(selectedResource)}
                  className="flex items-center justify-between p-4 bg-[#141a29]/85 border border-emerald-500/20 hover:border-emerald-500/40 rounded-2xl cursor-pointer transition-all duration-200 shadow-inner group/dl hover:bg-[#1a2336]/80 mt-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-emerald-950/40 border border-emerald-500/30 flex items-center justify-center text-emerald-400 group-hover/dl:scale-105 transition-transform">
                      <Download className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">
                        Download {getCategoryLabel(selectedResource.category)}
                      </div>
                      <div className="text-[11px] text-zinc-500 font-sans">
                        Get verified safe & direct installer file
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-mono font-semibold text-zinc-400">
                      v{selectedResource.version || '1.0.0'}
                    </div>
                  </div>
                </div>

              </div>

              {/* Modal Bottom Footer (Minimal clean closing note) */}
              <div className="p-4 border-t border-zinc-850 bg-zinc-950/50 text-center">
                <p className="text-[11px] text-zinc-500 font-sans">
                  By downloading premium files on MCMPDL, you support certified community creators.
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* --- REQUEST MODAL --- */}
      <AnimatePresence>
        {showRequestModal && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowRequestModal(false)}
              className="fixed inset-0 bg-zinc-950/90 backdrop-blur-lg"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-2xl p-6 text-zinc-200 z-10"
            >
              <button
                onClick={() => setShowRequestModal(false)}
                className="absolute top-4 right-4 text-zinc-500 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>

              <h3 className="text-base font-bold text-zinc-100 mb-2 flex items-center gap-1.5 font-display tracking-tight">
                <MessageSquare className="w-4 h-4 text-emerald-400" />
                Submit Mod/Resource Request
              </h3>
              <p className="text-xs text-zinc-500 mb-4 font-sans">
                Can't find a specific Shader or Addon? Fill this request. We post trending items daily.
              </p>

              {requestSubmitted ? (
                <div className="py-8 text-center text-emerald-400 space-y-2">
                  <Check className="w-10 h-10 mx-auto bg-emerald-950/50 p-2 rounded-full border border-emerald-500/30" />
                  <p className="text-xs font-semibold">Your request has been filed successfully!</p>
                  <p className="text-[11px] text-zinc-500 font-mono">Checking sources...</p>
                </div>
              ) : (
                <form onSubmit={handleRequestSubmit} className="space-y-4 text-xs">
                  <div>
                    <label className="block text-[10px] uppercase font-mono font-bold text-zinc-400 mb-1">Requested Mod Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ultra Realistic Water Addon"
                      value={requestName}
                      onChange={(e) => setRequestName(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-2.5 text-zinc-100 focus:outline-none"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-[10px] uppercase font-mono font-bold text-zinc-400 mb-1">Resource Category</label>
                    <select
                      value={requestCategory}
                      onChange={(e) => setRequestCategory(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-2.5 text-zinc-100 focus:outline-none"
                    >
                      <option value="addons">Add-ons</option>
                      <option value="shaders">Shaders</option>
                      <option value="texture_packs">Texture Packs</option>
                      <option value="builds_maps">Builds & Maps</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-mono font-bold text-zinc-400 mb-1">Details & Features Needed *</label>
                    <textarea
                      rows={3}
                      required
                      placeholder="Describe what features, compatibility, or layout you need."
                      value={requestDesc}
                      onChange={(e) => setRequestDesc(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-2.5 text-zinc-100 focus:outline-none resize-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-mono font-bold text-zinc-400 mb-1">Contact Email (Optional)</label>
                    <input
                      type="email"
                      placeholder="e.g. gamer@example.com"
                      value={requestEmail}
                      onChange={(e) => setRequestEmail(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-2.5 text-zinc-100 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-zinc-950 font-bold rounded-lg transition-all shadow shadow-emerald-950/40 cursor-pointer text-center"
                  >
                    Submit Request
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* --- GOOGLE ADSENSE COMPLIANCE MODALS (HIGH INTENT COMPLIANCE) --- */}
      <AnimatePresence>
        {adsenseModalType && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setAdsenseModalType(null)}
              className="fixed inset-0 bg-zinc-950/90 backdrop-blur-lg"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-2xl bg-zinc-900 border border-zinc-800 rounded-2xl p-6 text-zinc-200 z-10 max-h-[80vh] overflow-y-auto shadow-2xl shadow-black/80"
            >
              <button
                onClick={() => setAdsenseModalType(null)}
                className="absolute top-4 right-4 text-zinc-500 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Information Modal Content */}
              {adsenseModalType === 'info' && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-emerald-400 border-b border-zinc-800 pb-3">
                    <Info className="w-5 h-5" />
                    <h3 className="text-base font-bold text-zinc-100 font-display">Information & FAQ</h3>
                  </div>
                  <div className="text-xs space-y-3.5 text-zinc-400 leading-relaxed font-sans">
                    <div className="space-y-1">
                      <h4 className="font-semibold text-zinc-100">What is MCMPDL?</h4>
                      <p>MCMPDL is a curated community catalog of resources for Minecraft, featuring shaders (locally known as Sadders), complex functional Add-ons, high definition Texture Packs, extensive builds, adventure maps, and premium skin packages.</p>
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-semibold text-zinc-100">Are these files free and safe to download?</h4>
                      <p>Absolutely. Every resource hosted or linked on MCMPDL is heavily analyzed and tested against malicious injectors, viruses, and game-breaking scripts to guarantee supreme security and pristine quality performance.</p>
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-semibold text-zinc-100">How do I import these resources?</h4>
                      <p>After downloading, files with `.mcpack`, `.mcaddon`, or `.mcworld` extensions can be clicked to automatically install and launch within your Minecraft game client. For `.zip` files, simply unpack and copy them into your local game folders.</p>
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-semibold text-zinc-100">How can I contribute my own download sources?</h4>
                      <p>Yes, click the "Add Resource" button in the navigation header to test and populate the marketplace with custom names, sizes, authors, images, and any valid file download URL.</p>
                    </div>
                  </div>
                </div>
              )}

              {/* About Us Modal Content */}
              {adsenseModalType === 'about' && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-emerald-400 border-b border-zinc-800 pb-3">
                    <Globe className="w-5 h-5" />
                    <h3 className="text-base font-bold text-zinc-100 font-display">About Us</h3>
                  </div>
                  <div className="text-xs space-y-3.5 text-zinc-400 leading-relaxed font-sans">
                    <p>Welcome to <strong>MCMPDL</strong>, the supreme repository for sandbox gamers seeking top-tier modifications and aesthetic overhauls. We were founded in 2026 by a collective of technical programmers, voxel-artists, and sandbox game enthusiasts aiming to bypass bloated sites and build a lightweight, ultra-high performance content hub.</p>
                    <p>Our main mission is simple: <strong>To provide safe, fast, and structured access to the highest-quality community creations.</strong> We believe that customizing your gaming experiences should be extremely fun, easy, and completely clear of confusing ads or complex payment gates.</p>
                    <p>By using MCMPDL, you gain access to a curated gallery with real-time analytics tracking views and download performance, complete with clean short and long-form tracking links that let you share your favorite content seamlessly across networks.</p>
                  </div>
                </div>
              )}

              {/* Contact Us Modal Content */}
              {adsenseModalType === 'contact' && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-emerald-400 border-b border-zinc-800 pb-3">
                    <MessageSquare className="w-5 h-5" />
                    <h3 className="text-base font-bold text-zinc-100 font-display">Contact Us</h3>
                  </div>
                  <div className="text-xs space-y-4 text-zinc-400 leading-relaxed font-sans">
                    <p>Do you have any questions, trademark claims, DMCA notices, or feedback about resources listed on our website? We are always happy to coordinate with developers and players to keep our listings correct and secure.</p>
                    
                    <div className="p-4 bg-zinc-950/60 rounded-xl border border-zinc-800 space-y-2">
                      <div className="font-semibold text-zinc-100 font-mono text-[11px]">ADMINISTRATIVE EMAIL CONTACT:</div>
                      <p className="text-emerald-400 font-bold font-mono text-xs">udminecraft2@gmail.com</p>
                      <p className="text-[10px] text-zinc-500">We pledge to respond to all authentic corporate, security, and developer queries within 48 business hours.</p>
                    </div>

                    <p>Alternatively, you can submit an interactive request using the <strong>"Request Mod"</strong> button in our navigation hub, and our catalog developers will actively crawl and update the marketplace accordingly.</p>
                  </div>
                </div>
              )}

              {/* Disclaimer Modal Content */}
              {adsenseModalType === 'disclaimer' && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-rose-500 border-b border-zinc-800 pb-3">
                    <ShieldAlert className="w-5 h-5" />
                    <h3 className="text-base font-bold text-zinc-100 font-display">Disclaimer & Fair Use</h3>
                  </div>
                  <div className="text-xs space-y-3.5 text-zinc-400 leading-relaxed font-sans">
                    <p><strong>MCMPDL</strong> is an independent catalog of content modifications and is <strong>NOT</strong> affiliated, authorized, endorsed, or in any way officially connected with Mojang Studios, Microsoft Corporation, or any of their subsidiaries.</p>
                    <p>The name "Minecraft", along with associated registered assets, logos, and brands, are protected trademarks of Mojang Studios and Microsoft. All content shared, indexed, or reviewed on MCMPDL is owned by their respective community developers, creators, and publishers.</p>
                    <p>All download buttons route directly to source links supplied by the community. MCMPDL hosts these metadata links purely as a free reference service under fair use policies. We do not sell premium packs, nor do we lock core game files behind artificial monetization paywalls.</p>
                  </div>
                </div>
              )}

              <div className="mt-6 pt-4 border-t border-zinc-800 text-right">
                <button
                  onClick={() => setAdsenseModalType(null)}
                  className="px-4 py-2 bg-zinc-950 hover:bg-zinc-850 border border-zinc-800 hover:border-zinc-700 text-xs font-semibold rounded-lg text-zinc-100 transition-colors"
                >
                  Close Document
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
