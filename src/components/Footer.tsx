import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Clock, Send, Mail, Check, Instagram, Twitter, Facebook, Coffee } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsSubscribed(true);
    setTimeout(() => {
      setEmail('');
    }, 2000);
  };

  return (
    <footer
      id="contact"
      className="relative z-10 overflow-hidden bg-[#1a1614] border-t border-[#3d3029]/50 pt-20 pb-12 px-6 md:px-12 text-stone-300 selection:bg-[#c4a484]"
    >
      {/* Background ambient light */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[300px] ambient-glow-subtle pointer-events-none opacity-40" />

      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 pb-16 border-b border-[#3d3029]/40">
          
          {/* Column 1: Brand details (lg:col-span-4) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center gap-2.5 text-left">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#c4a484] bg-[#2a2420] text-[#c4a484]">
                <Coffee className="h-4.5 w-4.5" />
              </div>
              <div>
                <span className="block font-serif text-xl font-bold tracking-widest text-[#f5f2ed] uppercase">
                  Ninety Plus
                </span>
                <span className="block text-[8px] font-mono uppercase tracking-[0.25em] text-[#c4a484]">
                  Artisan Co.
                </span>
              </div>
            </div>

            <p className="text-xs text-stone-400 font-sans font-light leading-relaxed max-w-sm">
              We seek out rare geisha estates, coordinate slow brewing processes, and establish an authentic sanctuary designed for quiet focus and slow mornings.
            </p>

            {/* Social Icons list */}
            <div className="flex items-center gap-3">
              {[
                { icon: <Instagram className="h-4 w-4" />, href: '#', label: 'Instagram' },
                { icon: <Twitter className="h-4 w-4" />, href: '#', label: 'Twitter' },
                { icon: <Facebook className="h-4 w-4" />, href: '#', label: 'Facebook' },
                { icon: <Mail className="h-4 w-4" />, href: 'mailto:coor@ninetyplus.com', label: 'Email' }
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  aria-label={social.label}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#3d3029] bg-[#2a2420] text-stone-400 hover:text-white hover:border-[#c4a484] hover:bg-[#322a25] transition-all"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Hours and Location (lg:col-span-4) */}
          <div className="lg:col-span-4 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-4">
            
            {/* Hours */}
            <div className="space-y-4">
              <h4 className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-[#c4a484]">
                <Clock className="h-3.5 w-3.5" /> Hour Coordinates
              </h4>
              <ul className="space-y-2 text-xs font-sans font-light text-stone-400">
                <li className="flex justify-between border-b border-[#3d3029]/30 pb-1">
                  <span>Mon – Fri:</span>
                  <span className="text-white font-medium">07:30 – 19:00</span>
                </li>
                <li className="flex justify-between border-b border-[#3d3029]/30 pb-1">
                  <span>Sat – Sun:</span>
                  <span className="text-white font-medium">08:30 – 18:30</span>
                </li>
                <li className="flex justify-between pb-1">
                  <span>Micro-Roastery:</span>
                  <span className="text-[#c4a484] font-mono italic">Wednesdays Only</span>
                </li>
              </ul>
            </div>

            {/* Location */}
            <div className="space-y-4">
              <h4 className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-[#c4a484]">
                <MapPin className="h-3.5 w-3.5" /> Sanctuary Address
              </h4>
              <p className="text-xs text-stone-400 font-sans font-light leading-relaxed">
                Ninety Plus Coffee House<br />
                854 Volcanic Hearth Lane<br />
                Portland, Oregon, 97205
              </p>
              <div className="text-[10px] font-mono text-stone-500">
                t: +1 (503) 392-0941<br />
                e: barista@ninetyplus.com
              </div>
            </div>

          </div>

          {/* Column 3: Newsletter Subscription (lg:col-span-4) */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-[10px] font-mono uppercase tracking-widest text-[#c4a484]">
              The Micro-Lot Epistle
            </h4>
            <p className="text-xs text-stone-400 font-sans font-light leading-relaxed">
              Receive limited release notices, brewing parameters, and private sensory flight reservation invitations.
            </p>

            <form onSubmit={handleSubscribe} className="relative mt-4">
              <input
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="Secure coordinate line (email)..."
                disabled={isSubscribed}
                className="w-full rounded-xl border border-[#3d3029] bg-[#2a2420] pl-4 pr-12 py-3.5 text-xs text-white placeholder-stone-600 focus:border-[#c4a484] focus:outline-none transition-all"
              />
              <button
                type="submit"
                disabled={isSubscribed}
                className="absolute right-2 top-1.5 bottom-1.5 flex items-center justify-center rounded-lg bg-[#c4a484] hover:bg-[#d8bca0] px-3.5 text-[#1a1614] font-bold transition-colors cursor-pointer"
              >
                {isSubscribed ? <Check className="h-3.5 w-3.5 stroke-[3]" /> : <Send className="h-3.5 w-3.5" />}
              </button>
            </form>

            <AnimatePresence>
              {isSubscribed && (
                <motion.p
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="text-[10px] font-mono text-emerald-400"
                >
                  ✓ Line recorded. Welcome to the Ninety Plus Protocol.
                </motion.p>
              )}
            </AnimatePresence>
          </div>

        </div>

        {/* Legal and system stamp */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between text-[10px] font-mono text-stone-600 tracking-wider">
          <p>© {new Date().getFullYear()} Ninety Plus Specialty Coffee. All rights registered.</p>
          <div className="flex items-center gap-6 mt-4 sm:mt-0">
            <a href="#" className="hover:text-stone-400 transition-colors">Coordinates Grid</a>
            <a href="#" className="hover:text-stone-400 transition-colors">Privacy Charter</a>
            <a href="#" className="hover:text-stone-400 transition-colors">Direct Sounce Log</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
