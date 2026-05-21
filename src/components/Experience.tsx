import { motion } from 'motion/react';
import { EXPERIENCE_SCENES } from '../data';
import { Eye, Coffee, Thermometer, Box } from 'lucide-react';

export default function Experience() {
  const getIcon = (id: string) => {
    switch (id) {
      case 'architecture':
        return <Eye className="h-4 w-4 text-[#c4a484]" />;
      case 'dialogue':
        return <Thermometer className="h-4 w-4 text-[#c4a484]" />;
      default:
        return <Box className="h-4 w-4 text-[#c4a484]" />;
    }
  };

  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-[#1a1614] py-24 px-6 md:px-12 selection:bg-[#c4a484]"
    >
      {/* Background soft lighting glows */}
      <div className="absolute bottom-0 left-0 w-[450px] h-[450px] ambient-glow pointer-events-none opacity-50" />

      <div className="mx-auto max-w-7xl">
        {/* Header Block */}
        <div className="relative z-10 max-w-2xl mb-16">
          <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#c4a484]">
            Sensing the Space
          </span>
          <h2 className="mt-3.5 font-serif text-3xl font-extralight tracking-tight text-white sm:text-4xl md:text-5xl">
            Cinematic Sanctuary
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-stone-300 font-light font-sans max-w-xl">
            Our café is designed as an architectural escape. Warm shadows, salvaged dark pine woodwork, concrete cast tables, and quiet acoustic panels ensure your visit is visually peaceful.
          </p>
        </div>

        {/* Asymmetrical Custom Isometric Cinematic Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Column 1 (lg:col-span-7) - Big Showcase Card */}
          <div className="lg:col-span-7 space-y-8">
            {EXPERIENCE_SCENES.slice(0, 1).map((scene) => (
              <motion.div
                key={scene.id}
                initial={{ opacity: 0, scale: 0.98, y: 30 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.8 }}
                className="group relative overflow-hidden rounded-2xl border border-[#3d3029]/50 bg-[#2a2420] p-3 shadow-xl hover:border-[#c4a484]/55 transition-all duration-500"
              >
                {/* Visual Image container with 16:9 ratio */}
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-stone-800/80 bg-stone-900">
                  <img
                    src={scene.image}
                    alt={scene.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover filter brightness-[0.75] contrast-[1.03] group-hover:scale-102 transition-all duration-700"
                  />
                  {/* Subtle vignette over visual */}
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent pointer-events-none" />

                  {/* Absolute Badge showing floating stat */}
                  {scene.stat && (
                    <div className="absolute bottom-5 left-5 bg-[#1a1614]/95 border border-[#3d3029] p-3 rounded-lg shadow-2xl backdrop-blur-xs flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-md bg-[#c4a484]/15 border border-[#c4a484]/30">
                        {getIcon(scene.id)}
                      </div>
                      <div>
                        <span className="block font-mono text-sm font-bold text-white leading-none">{scene.stat.value}</span>
                        <span className="block font-mono text-[8px] uppercase text-stone-400 tracking-wider mt-0.5">{scene.stat.label}</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Text Description */}
                <div className="p-5">
                  <span className="text-[9px] font-mono uppercase tracking-widest text-[#c4a484]">
                    {scene.subtitle}
                  </span>
                  <h3 className="mt-1.5 font-serif text-2xl font-light text-white tracking-wide">
                    {scene.title}
                  </h3>
                  <p className="mt-2.5 text-xs font-sans text-stone-300 font-light leading-relaxed">
                    {scene.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Column 2 (lg:col-span-5) - List of Secondary Experiences */}
          <div className="lg:col-span-5 space-y-8">
            {EXPERIENCE_SCENES.slice(1).map((scene, i) => (
              <motion.div
                key={scene.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.8, delay: i * 0.2 }}
                className="group relative overflow-hidden rounded-2xl border border-[#3d3029]/50 bg-[#2a2420] p-3 shadow-lg hover:border-[#c4a484]/45 transition-all duration-500"
              >
                {/* Visual Image container with 4:3 ratio */}
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-stone-800/80 bg-stone-900">
                  <img
                    src={scene.image}
                    alt={scene.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover filter brightness-[0.75] contrast-[1.02] group-hover:scale-102 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1a1614]/80 via-transparent to-transparent pointer-events-none" />

                  {/* Floating Stat Indicator */}
                  {scene.stat && (
                    <div className="absolute bottom-4 right-4 bg-stone-950/90 border border-[#3d3029] px-3 py-1.5 rounded-md shadow-xl backdrop-blur-xs flex items-center gap-1.5">
                      <div className="h-1.5 w-1.5 rounded-full bg-[#c4a484]" />
                      <span className="font-mono text-[10px] text-stone-300">
                        {scene.stat.label}: <strong className="text-white">{scene.stat.value}</strong>
                      </span>
                    </div>
                  )}
                </div>

                {/* Description */}
                <div className="p-4">
                  <span className="text-[9px] font-mono uppercase tracking-widest text-[#c4a484]">
                    {scene.subtitle}
                  </span>
                  <h3 className="mt-1 font-serif text-lg font-light text-white tracking-wide">
                    {scene.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-stone-300 font-sans font-light leading-relaxed">
                    {scene.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

        {/* Gallery Visual Grid Indicator (Cinema layout) */}
        <div id="gallery" className="mt-24 pt-16 border-t border-[#3d3029]/80">
          <div className="text-center mb-12">
            <span className="text-[9px] font-mono uppercase tracking-[0.25em] text-[#c4a484]">Integrated Frame Catalogue</span>
            <h3 className="font-serif text-2xl font-light text-white mt-2 leading-none">The Frame Archives</h3>
            <p className="text-xs text-stone-500 mt-1 max-w-sm mx-auto font-sans leading-relaxed">
              Unrehearsed glimpses captured inside our slow coffee bar.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { src: 'https://images.unsplash.com/photo-1507133750040-4a8f57021571?auto=format&fit=crop&q=80&w=600', alt: 'Fresh pour-over' },
              { src: 'https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&q=80&w=600&h=800', alt: 'Quiet workspace corner' },
              { src: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&q=80&w=600&h=800', alt: 'Barista steaming milk' },
              { src: 'https://images.unsplash.com/photo-1453614512568-c4024d13c247?auto=format&fit=crop&q=80&w=600&h=800', alt: 'Fresh coffee grounds' }
            ].map((imgItem, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-20px' }}
                transition={{ duration: 0.6, delay: idx * 0.12 }}
                className="relative group overflow-hidden rounded-xl border border-stone-800/80 aspect-square"
              >
                <img
                  src={imgItem.src}
                  alt={imgItem.alt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover filter brightness-[0.7] group-hover:brightness-[0.9] group-hover:scale-102 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-3">
                  <div className="text-center">
                    <span className="text-[9px] font-mono uppercase tracking-widest text-[#c4a484]">
                      Ninety Plus Frame
                    </span>
                    <p className="font-serif text-[11px] text-white italic mt-1 font-light">
                      "{imgItem.alt}"
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
