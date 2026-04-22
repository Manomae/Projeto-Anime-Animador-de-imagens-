/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import Animator from './components/Animator';

export default function App() {
  // Using the provided anime image as default (simulated via placeholder if not found)
  // The user can also change this.
  const [imageUrl, setImageUrl] = useState("https://images.unsplash.com/photo-1578632292335-df3abbb0d586?auto=format&fit=crop&q=80&w=1080");

  return (
    <main className="min-h-screen bg-neutral-950 font-sans text-neutral-200 overflow-x-hidden">
      {/* Dynamic Background Gradient */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-900/10 blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-900/10 blur-[120px] animate-pulse [animation-delay:2s]" />
      </div>

      <div className="relative z-10">
        <Animator imageUrl={imageUrl} onImageChange={setImageUrl} />
      </div>

      {/* Footer / Meta */}
      <footer className="fixed bottom-0 left-0 w-full p-4 border-t border-white/5 bg-black/20 backdrop-blur-md flex justify-between items-center z-20">
        <div className="flex gap-4 text-[10px] uppercase tracking-tighter text-gray-500 font-bold">
          <span>Ver 1.2.0</span>
          <span>GPU Accelerated</span>
          <span>Studio 4K Ready</span>
        </div>
        <div className="flex gap-4">
          <input 
            type="text" 
            placeholder="Paste Image URL..." 
            className="bg-white/5 border border-white/10 rounded-lg px-3 py-1 text-xs focus:ring-1 focus:ring-blue-500 outline-none w-48 transition-all hover:w-64"
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                setImageUrl((e.target as HTMLInputElement).value);
              }
            }}
          />
        </div>
      </footer>
    </main>
  );
}
