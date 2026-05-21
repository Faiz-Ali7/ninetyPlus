import { motion } from 'motion/react';
import { ArrowDown, Calendar, Compass } from 'lucide-react';

interface HeroProps {
  onOpenReservation: () => void;
  onExploreMenu: () => void;
}

export default function Hero({ onOpenReservation, onExploreMenu }: HeroProps) {
  // SVG paths for realistic organic steam rising
  const steamPaths = [
    "M10 80 Q 25 50, 10 30 T 30 0",
    "M15 80 Q 5 50, 20 30 T 10 0",
    "M20 80 Q 30 55, 15 35 T 25 0"
  ];

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#1a1614] px-6 pt-20 selection:bg-[#c4a484]"
    >
      {/* Background Cinematic Image with custom overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src="/src/assets/images/hero_coffee_shop_1779376606748.png"
          alt="Cinematic Ninety Plus café ambiance"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center opacity-40 scale-102 filter brightness-[0.65] contrast-[1.05]"
        />
        {/* Soft custom color Vignette Layer to enrich dark cinematic mood */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a1614] via-transparent to-[#1a1614]/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1a1614]/95 via-transparent to-[#1a1614]/95" />
      </div>

      {/* Embedded Ambient Glow Rings */}
      <div className="absolute top-1/3 left-1/4 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#c4a484]/8 blur-[120px] pointer-events-none" />

      {/* Main Hero Container */}
      <div className="relative z-10 mx-auto max-w-5xl text-center flex flex-col items-center">
        {/* Upper Micro-Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="inline-flex items-center gap-2 rounded-full border border-[#c4a484]/30 bg-[#2a2420]/80 px-3.5 py-1.5 backdrop-blur-xs"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#c4a484] animate-pulse" />
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#c4a484]">
            Est. 2016 • Micro-Lot Coffee Roasters
          </span>
        </motion.div>

        {/* Cinematic Floating Steam */}
        <div className="relative mt-8 h-20 w-32 flex justify-center pointer-events-none">
          {steamPaths.map((path, index) => (
            <svg
              key={index}
              className="absolute bottom-0 h-20 w-12 text-[#c4a484]/15"
              viewBox="0 0 40 80"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            >
              <motion.path
                d={path}
                initial={{ pathLength: 0, opacity: 0, y: 10, scaleY: 0.8 }}
                animate={{
                  pathLength: [0, 1, 1],
                  opacity: [0, 0.5, 0],
                  y: [-10, -50],
                  scaleY: [0.8, 1.2, 0.9]
                }}
                transition={{
                  duration: 4.5 + index * 0.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: index * 1.5
                }}
              />
            </svg>
          ))}
        </div>

        {/* Core Tagline Display */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.4 }}
          className="mt-2 text-center"
        >
          <h1 className="font-serif text-5xl font-extralight tracking-tight text-white sm:text-7xl md:text-8xl [&>span]:font-serif [&>span]:italic leading-none">
            Every Cup <br />
            <span className="text-[#c4a484] font-light">Has a Story.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-[#f5f2ed]/80 text-sm md:text-base font-sans tracking-wide leading-relaxed font-light">
            Ninety Plus represents the zenith of specialty harvest. We cultivate rare botanicals, precision fermentation coordinates, and slow brewing dialogues in unison.
          </p>
        </motion.div>

        {/* Elegant Call to Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-10 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto px-6 sm:px-0"
        >
          {/* Main Action to Menu */}
          <button
            onClick={onExploreMenu}
            className="group relative flex w-full sm:w-auto items-center justify-center gap-2.5 bg-[#c4a484] text-[#1a1614] px-8 py-4 text-xs font-mono uppercase tracking-widest font-bold shadow-xl hover:bg-[#d8bca0] hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer"
          >
            <Compass className="h-4 w-4 text-[#1a1614] transition-transform group-hover:rotate-45" />
            <span>Explore Menu</span>
          </button>

          {/* Table Reservation Action */}
          <button
            onClick={onOpenReservation}
            className="flex w-full sm:w-auto items-center justify-center gap-2.5 border border-[#c4a484] bg-[#c4a484]/5 px-8 py-4 text-xs font-mono uppercase tracking-widest font-bold text-white hover:bg-[#c4a484] hover:text-[#1a1614] hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer"
          >
            <Calendar className="h-4 w-4" />
            <span>Reserve a Table</span>
          </button>
        </motion.div>
      </div>

      {/* Floating Coordinates indicator */}
      <div className="absolute bottom-10 left-8 hidden lg:block font-mono text-[9px] uppercase tracking-[0.3em] text-[#c4a484]">
        <span className="block text-stone-500">Volcanic Geisha estates</span>
        <span className="block mt-1">lat 8.537° n / lon 82.435° w</span>
      </div>

      {/* Smooth scroll down arrow anchor */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-10 right-8 hidden lg:flex flex-col items-center gap-2 font-mono text-[9px] uppercase tracking-[0.25em] text-stone-500 hover:text-white cursor-pointer"
        onClick={onExploreMenu}
      >
        <span>Scroll Down</span>
        <ArrowDown className="h-3.5 w-3.5 text-[#c4a484]" />
      </motion.div>
    </section>
  );
}
