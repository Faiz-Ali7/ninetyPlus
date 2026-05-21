import { motion } from 'motion/react';
import { TESTIMONIALS } from '../data';
import { Quote, Star, ArrowUpRight } from 'lucide-react';

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-[#1a1614] py-24 px-6 md:px-12 selection:bg-[#c4a484]"
    >
      {/* Background warm glowing spot */}
      <div className="absolute top-1/2 left-3/4 -translate-y-1/2 h-[350px] w-[350px] rounded-full bg-[#c4a484]/5 blur-[90px] pointer-events-none" />

      <div className="mx-auto max-w-7xl">
        {/* Header Block */}
        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#c4a484]">
              Patron Letters
            </span>
            <h2 className="mt-3 font-serif text-3xl font-extralight tracking-tight text-white sm:text-4xl">
              Quiet Connections
            </h2>
            <p className="mt-2 text-xs text-stone-400 font-sans max-w-sm">
              Voices from our community who appreciate the slow, focused pursuit of Ninety Plus coordinates.
            </p>
          </div>
          <div className="hidden md:flex items-center gap-1 text-xs font-mono text-[#c4a484]">
            <span>Estates Guest Book</span>
            <ArrowUpRight className="h-4 w-4" />
          </div>
        </div>

        {/* Asymmetric Staggered Cards Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch pt-4">
          
          {/* Card 1: Shifted slightly up, mild left rotation */}
          <motion.div
            initial={{ opacity: 0, y: 30, rotate: -0.5 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="group relative flex flex-col justify-between rounded-3xl border border-[#3d3029]/60 bg-[#2a2420] p-7 md:p-8 shadow-xl md:-translate-y-3 hover:border-[#c4a484]/40 hover:-translate-y-4 transition-all duration-500"
          >
            <div>
              <Quote className="h-7 w-7 text-[#c4a484]/25 stroke-[1.5]" />
              <div className="flex gap-1 mt-4 text-[#c4a484]">
                {[...Array(TESTIMONIALS[0].rating)].map((_, i) => (
                  <Star key={i} className="h-3 w-3 fill-current" />
                ))}
              </div>
              <p className="mt-4 font-serif text-sm md:text-base text-stone-100 italic leading-relaxed font-light">
                "{TESTIMONIALS[0].comment}"
              </p>
            </div>
            
            <div className="mt-8 pt-5 border-t border-[#3d3029]/80 flex items-center justify-between">
              <div>
                <span className="block text-xs font-serif font-bold tracking-wide text-white">
                  {TESTIMONIALS[0].author}
                </span>
                <span className="block text-[9px] font-mono uppercase text-stone-500 tracking-wider">
                  {TESTIMONIALS[0].role}
                </span>
              </div>
              <span className="text-[9px] font-mono text-[#c4a484]">{TESTIMONIALS[0].date}</span>
            </div>
          </motion.div>

          {/* Card 2: Positioned normally, slight scale on hover */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="group relative flex flex-col justify-between rounded-3xl border border-[#c4a484]/40 bg-[#2a2420] p-7 md:p-8 shadow-xl hover:border-[#c4a484]/60 hover:bg-[#2d2723] hover:-translate-y-1.5 transition-all duration-500"
          >
            {/* Ambient gold-ish outline overlay */}
            <div className="absolute top-0 right-10 h-[1.5px] w-1/3 bg-gradient-to-r from-transparent via-[#c4a484]/30 to-transparent" />

            <div>
              <Quote className="h-7 w-7 text-[#c4a484]/25 stroke-[1.5]" />
              <div className="flex gap-1 mt-4 text-[#c4a484]">
                {[...Array(TESTIMONIALS[1].rating)].map((_, i) => (
                  <Star key={i} className="h-3 w-3 fill-current" />
                ))}
              </div>
              <p className="mt-4 font-serif text-sm md:text-base text-stone-100 italic leading-relaxed font-light">
                "{TESTIMONIALS[1].comment}"
              </p>
            </div>
            
            <div className="mt-8 pt-5 border-t border-[#3d3029]/80 flex items-center justify-between">
              <div>
                <span className="block text-xs font-serif font-bold tracking-wide text-white">
                  {TESTIMONIALS[1].author}
                </span>
                <span className="block text-[9px] font-mono uppercase text-stone-500 tracking-wider">
                  {TESTIMONIALS[1].role}
                </span>
              </div>
              <span className="text-[9px] font-mono text-[#c4a484]">{TESTIMONIALS[1].date}</span>
            </div>
          </motion.div>

          {/* Card 3: Shifted down, mild right rotation */}
          <motion.div
            initial={{ opacity: 0, y: 30, rotate: 0.5 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="group relative flex flex-col justify-between rounded-3xl border border-[#3d3029]/60 bg-[#2a2420] p-7 md:p-8 shadow-xl md:translate-y-3 hover:border-[#c4a484]/40 hover:translate-y-2 transition-all duration-500"
          >
            <div>
              <Quote className="h-7 w-7 text-[#c4a484]/25 stroke-[1.5]" />
              <div className="flex gap-1 mt-4 text-[#c4a484]">
                {[...Array(TESTIMONIALS[2].rating)].map((_, i) => (
                  <Star key={i} className="h-3 w-3 fill-current" />
                ))}
              </div>
              <p className="mt-4 font-serif text-sm md:text-base text-stone-100 italic leading-relaxed font-light">
                "{TESTIMONIALS[2].comment}"
              </p>
            </div>
            
            <div className="mt-8 pt-5 border-t border-[#3d3029]/80 flex items-center justify-between">
              <div>
                <span className="block text-xs font-serif font-bold tracking-wide text-white">
                  {TESTIMONIALS[2].author}
                </span>
                <span className="block text-[9px] font-mono uppercase text-stone-500 tracking-wider">
                  {TESTIMONIALS[2].role}
                </span>
              </div>
              <span className="text-[9px] font-mono text-[#c4a484]">{TESTIMONIALS[2].date}</span>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
