/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Story from './components/Story';
import InteractiveMenu from './components/InteractiveMenu';
import Experience from './components/Experience';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import ReservationModal from './components/ReservationModal';

export default function App() {
  const [isReservationOpen, setIsReservationOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Simple, elegant scroll spy to detect user height coordinates relative to section tags
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'story', 'menu', 'experience', 'gallery', 'contact'];
      const scrollPosition = window.scrollY + 200; // offset for triggers

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 85; 
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="relative font-sans antialiased text-[#f5f2ed] bg-[#1a1614] selection:bg-[#c4a484] selection:text-[#1a1614] min-h-screen">
      
      {/* Background ambient light streaks to preserve warm cinematic shadows */}
      <div className="absolute top-[20%] left-[-10%] h-[500px] w-[500px] rounded-full bg-[#c4a484]/4 blur-[120px] pointer-events-none" />
      <div className="absolute top-[50%] right-[-10%] h-[600px] w-[600px] rounded-full bg-[#c4a484]/3 blur-[140px] pointer-events-none" />

      {/* Transparent Fixed Sticky Navbar */}
      <Navbar
        onOpenReservation={() => setIsReservationOpen(true)}
        activeSection={activeSection}
      />

      {/* Main Single Page Layout Sections */}
      <main className="relative z-10">
        <Hero
          onOpenReservation={() => setIsReservationOpen(true)}
          onExploreMenu={() => scrollToSection('menu')}
        />
        
        <Story />
        
        <InteractiveMenu />
        
        <Experience />
        
        <Testimonials />
      </main>

      {/* Footer Details */}
      <Footer />

      {/* Premium Table & Experience Booking System Modal */}
      <ReservationModal
        isOpen={isReservationOpen}
        onClose={() => setIsReservationOpen(false)}
      />
    </div>
  );
}
