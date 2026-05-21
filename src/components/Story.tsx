import { motion } from 'motion/react';
import { STORY_CHAPTERS } from '../data';
import { Leaf, Award, Compass, Sparkles } from 'lucide-react';

export default function Story() {
  const getIcon = (id: string) => {
    switch (id) {
      case 'origin':
        return <Leaf className="h-5 w-5 text-[#c4a484]" />;
      case 'culture':
        return <Sparkles className="h-5 w-5 text-[#c4a484]" />;
      default:
        return <Award className="h-5 w-5 text-[#c4a484]" />;
    }
  };

  return (
    <section
      id="story"
      className="relative overflow-hidden bg-[#1a1614] py-24 px-6 md:px-12 selection:bg-[#c4a484]"
    >
      {/* Background radial soft light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full ambient-glow pointer-events-none" />

      <div className="mx-auto max-w-7xl">
        {/* Header Block */}
        <div className="relative z-10 mx-auto max-w-3xl text-center mb-16 md:mb-24">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#c4a484]/20 bg-[#2a2420] px-3.5 py-1 text-xs font-mono text-[#c4a484]">
            <Compass className="h-3 w-3" />
            <span>Our Ethos</span>
          </div>
          <h2 className="mt-4 font-serif text-3xl font-extralight tracking-tight text-white sm:text-4xl md:text-5xl">
            Cultivated by Nature.<br />
            <span className="italic text-[#c4a484]">Refined by Hands.</span>
          </h2>
          <div className="mx-auto mt-4 h-1.5 w-12 rounded bg-gradient-to-r from-transparent via-[#c4a484] to-transparent" />
        </div>

        {/* Narrative Chapters - Layered Layouts with Overlaps */}
        <div className="space-y-32 md:space-y-44">
          {STORY_CHAPTERS.map((chapter, index) => {
            const isLeft = chapter.align === 'left';
            return (
              <div
                key={chapter.id}
                className={`relative flex flex-col gap-10 lg:gap-16 items-center ${
                  isLeft ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}
              >
                {/* Year Marker Background */}
                <div className="absolute top-[-50px] left-[5px] lg:left-auto lg:right-[50%] select-none pointer-events-none z-0">
                  <span className="font-serif text-[115px] md:text-[140px] font-black text-white/[0.015]/[0.02] text-[#2a2420] leading-none">
                    {chapter.year}
                  </span>
                </div>

                {/* Aspect-Ratio Scaled Asymmetrical Image Block */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                  className="w-full lg:w-[50%] relative z-10 group"
                >
                  <div className="relative overflow-hidden rounded-2xl border border-[#3e3427]/40 bg-[#2a2420] shadow-2xl p-2.5">
                    {/* Floating image offset background card */}
                    <div className="absolute -inset-1 bg-gradient-to-r from-transparent to-[#c4a484]/15 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                    
                    <img
                      src={chapter.image}
                      alt={chapter.title}
                      referrerPolicy="no-referrer"
                      className="w-full aspect-4/3 object-cover rounded-xl filter brightness-[0.85] contrast-[1.03] grayscale-15 group-hover:grayscale-0 transition-all duration-700"
                    />

                    {/* Tiny corner brackets to signify high-end craftsmanship details */}
                    <div className="absolute top-4 left-4 h-3 w-3 border-t border-l border-[#c4a484]/50" />
                    <div className="absolute top-4 right-4 h-3 w-3 border-t border-r border-[#c4a484]/50" />
                    <div className="absolute bottom-4 left-4 h-3 w-3 border-b border-l border-[#c4a484]/50" />
                    <div className="absolute bottom-4 right-4 h-3 w-3 border-b border-r border-[#c4a484]/50" />
                  </div>

                  {/* Offset mini status block undercutting the image for asymmetrical feel */}
                  <div className={`absolute bottom-[-20px] ${
                    isLeft ? 'right-[-10px] sm:right-[30px]' : 'left-[-10px] sm:left-[30px]'
                  } z-20 hidden sm:flex items-center gap-2.5 bg-gradient-to-r from-[#2a2420] to-[#1a1614] border border-[#3e3427]/40 px-4 py-2.5 rounded-lg shadow-xl`}>
                    <div className="flex -space-x-1.5">
                      <div className="h-5 w-5 rounded-full border border-[#1a1614] bg-stone-700" />
                      <div className="h-5 w-5 rounded-full border border-[#1a1614] bg-[#c4a484]" />
                    </div>
                    <span className="text-[9px] font-mono uppercase tracking-widest text-[#f5f2ed]/80">
                      Authentic Origin Verified
                    </span>
                  </div>
                </motion.div>

                {/* Overlapping Text Story Content */}
                <motion.div
                  initial={{ opacity: 0, x: isLeft ? 40 : -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
                  className="w-full lg:w-[50%] relative z-20 flex flex-col justify-center"
                >
                  {/* Decorative badge with custom indicator */}
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#c4a484]/10 border border-[#c4a484]/30">
                      {getIcon(chapter.id)}
                    </div>
                    <div>
                      <span className="block text-[10px] font-mono uppercase tracking-[0.2em] text-[#c4a484]">
                        {chapter.badge}
                      </span>
                      <span className="block text-xs text-stone-500 font-sans tracking-wide">
                        Epoch Chapter {index + 1}
                      </span>
                    </div>
                  </div>

                  {/* Title and Narrative */}
                  <h3 className="mt-5 font-serif text-2xl font-normal leading-tight text-white md:text-3.5xl tracking-wide">
                    {chapter.title}
                  </h3>
                  <p className="mt-2 text-[#c4a484] font-serif italic text-base md:text-lg">
                    "{chapter.subtitle}"
                  </p>

                  <p className="mt-6 text-[#f5f2ed]/70 text-sm md:text-base font-light font-sans leading-relaxed tracking-wide">
                    {chapter.content}
                  </p>

                  {/* Artisan Seal Signature in bottom */}
                  <div className="mt-8 border-t border-[#302722] pt-6 flex items-center justify-between">
                    <div>
                      <span className="block font-mono text-[9px] uppercase tracking-wider text-stone-600">Specialty Grading</span>
                      <span className="block font-serif text-sm tracking-wide text-white mt-1">90+ SCAA Score Guaranteed</span>
                    </div>
                    <div>
                      <span className="block font-mono text-[9px] uppercase tracking-wider text-stone-600">Fermentation</span>
                      <span className="block font-sans text-xs text-right tracking-wide text-[#c4a484] mt-1">Yeast Inoculation Control</span>
                    </div>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
