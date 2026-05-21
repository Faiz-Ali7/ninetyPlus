import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Coffee, CalendarCheck } from 'lucide-react';

interface NavbarProps {
  onOpenReservation: () => void;
  activeSection: string;
}

const NAV_ITEMS = [
  { label: 'Home', targetId: 'home' },
  { label: 'Story', targetId: 'story' },
  { label: 'Menu', targetId: 'menu' },
  { label: 'Experience', targetId: 'experience' },
  { label: 'Gallery', targetId: 'gallery' },
  { label: 'Contact', targetId: 'contact' }
];

export default function Navbar({ onOpenReservation, activeSection }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (targetId: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80; // height of fixed navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          isScrolled
            ? 'border-b border-[#c4a484]/15 bg-[#1a1614]/90 py-3.5 backdrop-blur-md shadow-lg shadow-[#0c0a09]/30'
            : 'border-b border-transparent bg-transparent py-5'
        }`}
      >
        <div className="mx-auto max-w-7xl px-6 md:px-12 flex items-center justify-between">
          {/* Logo Brand Title */}
          <button
            onClick={() => handleNavClick('home')}
            className="group flex items-center gap-2.5 text-left focus:outline-none cursor-pointer"
          >
            <div className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-[#c4a484] bg-[#2a2420] text-[#c4a484] transition-all group-hover:bg-[#c4a484] group-hover:text-[#1a1614]">
              <Coffee className="h-4 w-4" />
              {/* Subtle pulsing beacon */}
              <div className="absolute -top-0.5 -right-0.5 h-1.5 w-1.5 rounded-full bg-[#c4a484] animate-ping" />
            </div>
            <div>
              <span className="block font-serif text-lg font-bold tracking-[0.2em] text-[#f5f2ed] uppercase">
                Ninety Plus
              </span>
              <span className="block text-[8px] font-mono uppercase tracking-[0.25em] text-[#c4a484]">
                Artisan Co.
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <div className="hidden items-center gap-8 md:flex">
            <div className="flex items-center gap-7">
              {NAV_ITEMS.map(item => {
                const isActive = activeSection === item.targetId;
                return (
                  <button
                    key={item.targetId}
                    onClick={() => handleNavClick(item.targetId)}
                    className={`relative text-xs font-mono uppercase tracking-widest transition-colors duration-300 focus:outline-none cursor-pointer ${
                      isActive ? 'text-white font-medium' : 'text-stone-400 hover:text-stone-200'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.div
                        layoutId="activeNavIndicator"
                        className="absolute -bottom-1.5 inset-x-0 h-[1.5px] bg-[#c4a484] rounded"
                        transition={{ duration: 0.3 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Book Table Button */}
            <button
              onClick={onOpenReservation}
              className="flex items-center gap-2 rounded-lg border border-[#c4a484]/60 bg-[#c4a484]/10 px-4 py-2 text-[10px] font-mono uppercase tracking-widest text-[#f5f2ed] hover:bg-[#c4a484] hover:text-[#1a1614] transition-all cursor-pointer"
            >
              <CalendarCheck className="h-3.5 w-3.5" />
              <span>Reserve</span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-4 md:hidden">
            <button
              onClick={onOpenReservation}
              className="rounded-lg border border-[#c4a484]/40 bg-[#c4a484]/5 px-3 py-1.5 text-[9px] font-mono uppercase tracking-widest text-stone-300"
            >
              Reserve
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="rounded-lg border border-[#2e271f] bg-[#1a1714] p-2 text-stone-300 hover:text-white"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 top-[60px] z-30 border-b border-[#30271f] bg-[#1a1614] px-6 py-8 md:hidden shadow-2xl"
          >
            <div className="flex flex-col gap-5">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeSection === item.targetId;
                return (
                  <button
                    key={item.targetId}
                    onClick={() => handleNavClick(item.targetId)}
                    className={`flex items-center justify-between text-left text-sm font-serif tracking-wider ${
                      isActive ? 'text-[#c4a484]' : 'text-[#f5f2ed]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="text-[10px] font-mono text-stone-600">0{idx + 1}</span>
                  </button>
                );
              })}
            </div>
            <div className="mt-8 border-t border-[#30271f] pt-6">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenReservation();
                }}
                className="w-full text-center rounded-xl bg-[#c4a484] py-3.5 text-xs font-mono uppercase tracking-widest font-bold text-[#1a1614]"
              >
                Reserve a Table
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
