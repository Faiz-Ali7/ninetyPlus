import React, { useState } from 'react';
import { motion, AnimatePresence, useSpring } from 'motion/react';
import { MENU_ITEMS } from '../data';
import { MenuItem } from '../types';
import { Flame, Compass, HelpCircle, CornerDownRight, Sparkles } from 'lucide-react';

export default function InteractiveMenu() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'espresso' | 'filter' | 'signature' | 'cold-brew'>('all');
  const [hoveredItem, setHoveredItem] = useState<MenuItem | null>(null);

  // Spring physics for the mouse tracker to lock into smooth floating movement
  const springX = useSpring(0, { stiffness: 120, damping: 20 });
  const springY = useSpring(0, { stiffness: 120, damping: 20 });
  const [glareRot, setGlareRot] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    // Offset standard floating distance to prevent blocking the cursor
    springX.set(e.clientX + 30);
    springY.set(e.clientY + 20);

    // Calculate generic rotational tilt for 3D reflections based on client movement
    const centerWidth = window.innerWidth / 2;
    const centerHeight = window.innerHeight / 2;
    const tiltX = (e.clientX - centerWidth) / 50;
    const tiltY = (e.clientY - centerHeight) / 50;
    setGlareRot({ x: tiltY, y: -tiltX });
  };

  const filteredItems = selectedCategory === 'all'
    ? MENU_ITEMS
    : MENU_ITEMS.filter(item => item.category === selectedCategory);

  return (
    <section
      id="menu"
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden bg-[#1a1614] py-24 px-6 md:px-12 selection:bg-[#c4a484]"
    >
      {/* Background soft ambient glare */}
      <div className="absolute top-0 right-10 w-[600px] h-[600px] ambient-glow pointer-events-none" />

      <div className="mx-auto max-w-7xl">
        {/* Header Title */}
        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#3e342a]/60">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#c4a484]/20 bg-[#2a2420] px-3.5 py-1 text-xs font-mono text-[#c4a484]">
              <Sparkles className="h-3 w-3" />
              <span>Rotational Micro-Lots</span>
            </div>
            <h2 className="mt-4 font-serif text-3xl font-extralight tracking-tight text-white sm:text-4xl md:text-5xl">
              The Sensory Menu
            </h2>
            <p className="mt-2.5 max-w-lg text-sm text-[#f5f2ed]/70 font-light font-sans">
              Every bean is calibrated manually. Hover over any origin coordinate to inspect the high-fidelity extraction model.
            </p>
          </div>

          {/* Filtering Categories Bar */}
          <div className="flex flex-wrap items-center gap-2">
            {(['all', 'espresso', 'cold-brew', 'signature'] as const).map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-lg px-4 py-2.5 text-[10px] font-mono uppercase tracking-widest transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#c4a484] text-[#1a1614] font-bold'
                    : 'bg-[#2a2420] text-stone-300 border border-[#3e3427]/40 hover:text-[#f5f2ed] hover:border-[#c4a484]'
                }`}
              >
                {cat === 'all' ? 'All Brews' : cat === 'cold-brew' ? 'Cold Extracts' : cat === 'signature' ? 'Gesha Reserve' : 'Espresso'}
              </button>
            ))}
          </div>
        </div>

        {/* Floating Custom 3D Product Image Model (Follows Mouse with high-end reflections) */}
        <AnimatePresence>
          {hoveredItem && (
            <motion.div
              style={{
                position: 'fixed',
                left: springX,
                top: springY,
                zIndex: 100,
                pointerEvents: 'none'
              }}
              initial={{ scale: 0.85, opacity: 0, rotateZ: -5 }}
              animate={{ scale: 1, opacity: 1, rotateZ: 0 }}
              exit={{ scale: 0.85, opacity: 0, rotateZ: 5 }}
              transition={{ type: 'spring', damping: 15, stiffness: 220 }}
              className="hidden lg:block w-72 overflow-hidden rounded-2xl border border-[#c4a484]/40 bg-[#2a2420]/95 p-4.5 shadow-[0_20px_50px_rgba(0,0,0,0.8)] backdrop-blur-md"
            >
              <div className="relative aspect-square w-full overflow-hidden rounded-xl border border-[#3e3427]/40 bg-[#1a1614]">
                {/* Simulated Realistic Reflections / Sunlight glare */}
                <motion.div
                  style={{
                    rotateX: glareRot.x,
                    rotateY: glareRot.y,
                  }}
                  className="absolute inset-0 pointer-events-none z-10 bg-gradient-to-tr from-transparent via-white/[0.045] to-white/[0.08]"
                />

                {/* Main 3D Isolated Cup Model Image */}
                <img
                  src="/src/assets/images/signature_cup_1779376703969.png"
                  alt="3D Ninety Plus Signature Cup"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover rounded-xl scale-105 filter brightness-[0.9] contrast-[1.05]"
                />

                {/* Soft ambient inner glow ring */}
                <div className="absolute inset-0 rounded-xl ring-1 ring-inset ring-white/10" />
              </div>

              {/* Extra Dynamic Notes inside mouse tooltip */}
              <div className="mt-3.5 space-y-1 text-center">
                <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#c4a484]">
                  Active Model Preview
                </span>
                <p className="font-serif text-base text-white tracking-wide">
                  {hoveredItem.name}
                </p>
                <div className="flex flex-wrap justify-center gap-1 pt-1.5">
                  {hoveredItem.notes.map(note => (
                    <span key={note} className="rounded bg-[#c4a484]/15 px-1.5 py-0.5 text-[8px] font-mono uppercase text-[#c4a484]">
                      • {note}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Menu Cards Grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              onMouseEnter={() => setHoveredItem(item)}
              onMouseLeave={() => setHoveredItem(null)}
              className="group relative flex flex-col justify-between rounded-2xl border border-[#3e3427]/40 bg-[#2a2420] p-5 shadow-lg hover:border-[#c4a484]/75 hover:shadow-2xl hover:shadow-black/50 transition-all duration-500 cursor-crosshair overflow-hidden"
            >
              {/* Dynamic light streak over background */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent to-[#c4a484]/[0.03] pointer-events-none" />

              <div>
                {/* Card Thumbnail Image (as fallback inside card) */}
                <div className="relative aspect-[3/2] w-full overflow-hidden rounded-xl border border-stone-800/80 bg-stone-900 mb-5">
                  <img
                    src={item.image}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover filter brightness-[0.8] contrast-[1.02] group-hover:scale-103 group-hover:brightness-[0.9] transition-all duration-700"
                  />
                  {/* Category Pill Tag */}
                  <span className="absolute top-3 left-3 rounded-full bg-stone-950/80 px-2.5 py-1 text-[8px] font-mono uppercase tracking-widest text-[#c4a484] border border-[#3d3029]">
                    {item.category === 'signature' ? 'Reserve' : item.category}
                  </span>
                </div>

                {/* Origin Location Detail */}
                <div className="flex items-center gap-1 font-mono text-[9px] uppercase tracking-wider text-[#c4a484]">
                  <Compass className="h-3 w-3 inline" />
                  <span>{item.origin}</span>
                </div>

                {/* Beverage Title Line */}
                <div className="mt-2.5 flex items-baseline justify-between">
                  <h3 className="font-serif text-xl font-medium text-white tracking-wide">
                    {item.name}
                  </h3>
                  <span className="font-serif text-base text-[#c4a484] font-semibold">
                    ${item.price.toFixed(2)}
                  </span>
                </div>

                {/* Substantive Description */}
                <p className="mt-3 text-xs leading-relaxed text-stone-300 font-sans font-light">
                  {item.description}
                </p>
              </div>

              {/* Bottom detail stats */}
              <div className="mt-6 border-t border-[#3d3029]/80 pt-4 items-center justify-between flex flex-row">
                {/* Sensory Notes Chip Grid */}
                <div className="flex flex-wrap gap-1.5 max-w-[70%]">
                  {item.notes.slice(0, 2).map((note, i) => (
                    <span
                      key={i}
                      className="rounded bg-[#1a1614] border border-[#3d3029] px-2 py-0.5 text-[8.5px] text-stone-400 font-sans tracking-wide"
                    >
                      {note}
                    </span>
                  ))}
                </div>

                {/* Intensity meters */}
                <div className="flex flex-col items-end text-right">
                  <span className="text-[7.5px] font-mono uppercase tracking-wider text-stone-500">
                    Extract Level
                  </span>
                  <div className="mt-1 flex gap-0.5">
                    {[1, 2, 3, 4, 5].map(dot => (
                      <div
                        key={dot}
                        className={`h-1.5 w-1.5 rounded-full ${
                          dot <= item.intensity ? 'bg-[#c4a484]' : 'bg-[#3d3029]'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dynamic CTA at base */}
        <div className="mt-12 flex items-center justify-center gap-2">
          <CornerDownRight className="h-4 w-4 text-[#c4a484]" />
          <span className="text-xs font-mono text-stone-500 uppercase tracking-widest">
            * Rotational beans score 90 SCAA grading or higher. Vegan milk substitutes are complimentary.
          </span>
        </div>
      </div>
    </section>
  );
}
