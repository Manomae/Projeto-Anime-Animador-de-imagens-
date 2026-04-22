/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import React, { useState, useEffect } from 'react';
import { AnimationType, ANIMATION_PRESETS } from '../constants';
import { Play, Pause, RefreshCw, Layers, Sliders, Zap } from 'lucide-react';

interface AnimatorProps {
  imageUrl: string;
  onImageChange: (url: string) => void;
}

export default function Animator({ imageUrl, onImageChange }: AnimatorProps) {
  const [activePreset, setActivePreset] = useState<AnimationType>('zoom-in');
  const [isPlaying, setIsPlaying] = useState(true);
  const [showOverlays, setShowOverlays] = useState(true);
  const [glitchIntensity, setGlitchIntensity] = useState(0.5);
  const [isHovering, setIsHovering] = useState(false);

  const preset = ANIMATION_PRESETS.find(p => p.id === activePreset) || ANIMATION_PRESETS[0];

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsHovering(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          onImageChange(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8 w-full max-w-7xl mx-auto p-4 md:p-8 min-h-screen items-start">
      {/* Viewport Area */}
      <div className="flex-1 w-full order-1 lg:order-2">
        <div 
          onDragOver={(e) => { e.preventDefault(); setIsHovering(true); }}
          onDragLeave={() => setIsHovering(false)}
          onDrop={handleDrop}
          className={`relative aspect-[9/16] md:aspect-video w-full bg-black rounded-3xl overflow-hidden shadow-2xl border transition-all duration-300 ${
            isHovering ? 'border-blue-500 ring-4 ring-blue-500/20 scale-[0.99]' : 'border-white/10'
          } group`}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activePreset}-${imageUrl}`}
              className="w-full h-full"
              initial={preset.variants.initial || {}}
              animate={isPlaying ? (preset.variants.animate || {}) : {}}
              exit={{ opacity: 0 }}
            >
              <img 
                src={imageUrl} 
                alt="Anime Scene" 
                className="w-full h-full object-cover select-none pointer-events-none"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </AnimatePresence>

          {/* Video Textures Overlay */}
          {showOverlays && (
            <div className="absolute inset-0 pointer-events-none mix-blend-overlay opacity-30">
               {/* Scanlines */}
              <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.5)_50%)] bg-[length:100%_4px]" />
               {/* Vignette */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)]" />
            </div>
          )}

          {/* Dust & Scratches Simulation */}
          {showOverlays && (
             <motion.div 
               animate={{ 
                 opacity: [0.1, 0.2, 0.15, 0.2],
                 x: [1, -2, 3, -1],
                 y: [-2, 1, -1, 2]
               }}
               transition={{ duration: 0.1, repeat: Infinity }}
               className="absolute inset-0 pointer-events-none mix-blend-screen opacity-20 bg-[url('https://www.transparenttextures.com/patterns/pinstriped-suit.png')]" 
             />
          )}

          {/* Controls Overlay (Bottom) */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-black/40 backdrop-blur-xl px-6 py-3 rounded-full border border-white/20 opacity-0 group-hover:opacity-100 transition-opacity">
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className="text-white hover:text-blue-400 transition-colors"
            >
              {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" />}
            </button>
            <div className="w-px h-6 bg-white/20" />
            <button 
              onClick={() => {
                setIsPlaying(false);
                setTimeout(() => setIsPlaying(true), 10);
              }}
              className="text-white hover:text-blue-400 transition-colors"
            >
              <RefreshCw size={20} />
            </button>
          </div>
        </div>
        
        <div className="mt-6 flex flex-wrap gap-3">
          {ANIMATION_PRESETS.map(p => (
            <button
              key={p.id}
              onClick={() => setActivePreset(p.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activePreset === p.id 
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30 ring-2 ring-blue-500/20' 
                : 'bg-white/5 text-gray-400 hover:bg-white/10 border border-white/10'
              }`}
            >
              {p.name}
            </button>
          ))}
        </div>
      </div>

      {/* Editor Controls Sidebar */}
      <div className="w-full lg:w-80 flex flex-col gap-6 order-2 lg:order-1">
        <div className="flex items-center gap-2 mb-2">
          <Zap className="text-blue-500" size={24} />
          <h1 className="text-3xl font-bold tracking-tight text-white">Animator<span className="text-blue-500">.</span></h1>
        </div>
        
        <p className="text-gray-400 text-sm leading-relaxed">
          Transform your static anime art into cinematic motion sequences. Choose effects, adjust intensities, and preview your masterpiece.
        </p>

        <div className="space-y-6 mt-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs uppercase tracking-widest text-gray-500 font-bold">
              <span>Scene Effects</span>
              <Layers size={14} />
            </div>
            
            <label className="flex items-center justify-between p-3 rounded-2xl bg-white/5 border border-white/10 cursor-pointer hover:bg-white/10 transition-colors">
              <span className="text-sm text-gray-300">Texture Overlays</span>
              <input 
                type="checkbox" 
                checked={showOverlays} 
                onChange={e => setShowOverlays(e.target.checked)}
                className="w-4 h-4 rounded border-white/20 bg-transparent text-blue-500 focus:ring-blue-500"
              />
            </label>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs uppercase tracking-widest text-gray-500 font-bold">
              <span>Intensity</span>
              <Sliders size={14} />
            </div>
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-xs text-gray-400">
                  <span>Motion Scale</span>
                  <span>{glitchIntensity * 100}%</span>
                </div>
                <input 
                  type="range" 
                  min="0.1" 
                  max="2" 
                  step="0.1"
                  value={glitchIntensity}
                  onChange={e => setGlitchIntensity(parseFloat(e.target.value))}
                  className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-blue-500"
                />
              </div>
            </div>
          </div>
          
          <button className="w-full py-4 bg-white text-black font-bold rounded-2xl hover:bg-blue-500 hover:text-white transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-xl">
            Export as MP4
          </button>
        </div>
      </div>
    </div>
  );
}
