import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Clock, Users, Coffee, Check, ChevronRight, Hash } from 'lucide-react';
import { ReservationParams } from '../types';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialSelectedExperience?: string;
}

const EXPERIENCES = [
  { id: 'tasting', name: 'Gesha Estates Tasting Flight (Barú Volcán)', desc: 'An intimate 45-minute guided tasting of 3 vintage Geisha lots.', price: '$25/guest' },
  { id: 'counter', name: 'Barista Espresso Counter', desc: 'Front-row seats alongside the customized mechanical Slayer espresso deck.', price: 'Complimentary' },
  { id: 'fireplace', name: 'Alcovian Hearthside Fireplace Lounge', desc: 'Deep leather armchairs adjacent to the quiet clay fireplace.', price: 'Complimentary' },
  { id: 'window', name: 'Rain-View Writing Desks', desc: 'Sleek dark wood desk situated along the panoramic window bay.', price: 'Complimentary' }
];

export default function ReservationModal({ isOpen, onClose, initialSelectedExperience }: ReservationModalProps) {
  const [form, setForm] = useState<ReservationParams>({
    name: '',
    email: '',
    phone: '',
    date: new Date().toISOString().split('T')[0],
    time: '14:00',
    guests: 2,
    notes: '',
    selectedExperience: initialSelectedExperience || 'tasting'
  });

  const [step, setStep] = useState<1 | 2>(1);
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone) return;
    
    // Generate an authentic reservation code
    const generatedCode = 'NP-' + Math.floor(100000 + Math.random() * 900000);
    setSubmittedCode(generatedCode);
    setStep(2);
  };

  const handleReset = () => {
    setForm({
      name: '',
      email: '',
      phone: '',
      date: new Date().toISOString().split('T')[0],
      time: '14:00',
      guests: 2,
      notes: '',
      selectedExperience: 'tasting'
    });
    setStep(1);
    setSubmittedCode(null);
    onClose();
  };

  const activeExp = EXPERIENCES.find(e => e.id === form.selectedExperience);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.65 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#060504]/90 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            id="reservation-modal-container"
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 30 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="relative w-full max-w-2xl max-h-[90vh] md:max-h-[85vh] flex flex-col overflow-hidden rounded-3xl border border-[#c4a484]/35 bg-[#2a2420] text-[#f5f2ed] shadow-2xl"
          >
            {/* Top Close Button - Sticky overlay to represent high-end frame designs */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-20 rounded-full border border-[#3d3029] bg-[#1a1614]/90 p-2 text-stone-400 hover:bg-[#322a25] hover:text-white transition-all cursor-pointer shadow-md"
              aria-label="Close booking modal"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Scrollable Container with custom coffee-palette sidebar scrollbar */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-6 md:p-8 pr-3 sm:pr-4 md:pr-6 custom-scrollbar">
              {step === 1 ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="pr-10 md:pr-14">
                    <div className="inline-flex items-center gap-2 rounded-full border border-[#c4a484]/30 bg-[#c4a484]/10 px-3 py-1 text-xs font-mono text-[#c4a484]">
                      <Coffee className="h-3 w-3" />
                      <span>Table & Tasting Experience</span>
                    </div>
                    <h2 className="mt-2 text-2xl sm:text-3xl font-serif text-white tracking-wide">Secure Your Seat</h2>
                    <p className="mt-1 text-xs sm:text-sm text-stone-400">
                      Join us in the volcanic atmosphere of Ninety Plus. Select coordinates below.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 md:gap-5 md:grid-cols-2">
                    {/* Name */}
                    <div className="space-y-1">
                      <label className="text-xs font-mono uppercase text-[#c4a484] tracking-wider">Your Name *</label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={e => setForm({ ...form, name: e.target.value })}
                        placeholder="e.g. Alister Vance"
                        className="w-full rounded-xl border border-[#3d3029] bg-[#1a1614] px-4 py-3 text-sm text-stone-100 placeholder-stone-600 focus:border-[#c4a484] focus:outline-none transition-all"
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-1">
                      <label className="text-xs font-mono uppercase text-[#c4a484] tracking-wider">Email Address *</label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={e => setForm({ ...form, email: e.target.value })}
                        placeholder="e.g. alister@journal.com"
                        className="w-full rounded-xl border border-[#3d3029] bg-[#1a1614] px-4 py-3 text-sm text-stone-100 placeholder-stone-600 focus:border-[#c4a484] focus:outline-none transition-all"
                      />
                    </div>

                    {/* Phone */}
                    <div className="space-y-1">
                      <label className="text-xs font-mono uppercase text-[#c4a484] tracking-wider">Communication Line *</label>
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={e => setForm({ ...form, phone: e.target.value })}
                        placeholder="+1 (555) 392-0929"
                        className="w-full rounded-xl border border-[#3d3029] bg-[#1a1614] px-4 py-3 text-sm text-stone-100 placeholder-stone-600 focus:border-[#c4a484] focus:outline-none transition-all"
                      />
                    </div>

                    {/* Guests */}
                    <div className="space-y-1">
                      <label className="text-xs font-mono uppercase text-[#c4a484] tracking-wider flex items-center gap-1.5">
                        <Users className="h-3.5 w-3.5" /> Party Dimension
                      </label>
                      <select
                        value={form.guests}
                        onChange={e => setForm({ ...form, guests: parseInt(e.target.value) })}
                        className="w-full rounded-xl border border-[#3d3029] bg-[#1a1614] px-4 py-3 text-sm text-stone-100 focus:border-[#c4a484] focus:outline-none transition-all appearance-none cursor-pointer"
                      >
                        {[1, 2, 3, 4, 5, 6].map(num => (
                          <option key={num} value={num} className="bg-[#2a2420] text-stone-200">
                            {num} {num === 1 ? 'Guest' : 'Guests'}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Date */}
                    <div className="space-y-1">
                      <label className="text-xs font-mono uppercase text-[#c4a484] tracking-wider flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5" /> Select Date
                      </label>
                      <input
                        type="date"
                        value={form.date}
                        onChange={e => setForm({ ...form, date: e.target.value })}
                        className="w-full rounded-xl border border-[#3d3029] bg-[#1a1614] px-4 py-3 text-sm text-stone-100 focus:border-[#c4a484] focus:outline-none transition-all cursor-pointer"
                      />
                    </div>

                    {/* Time */}
                    <div className="space-y-1">
                      <label className="text-xs font-mono uppercase text-[#c4a484] tracking-wider flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5" /> Hour Coordinates
                      </label>
                      <select
                        value={form.time}
                        onChange={e => setForm({ ...form, time: e.target.value })}
                        className="w-full rounded-xl border border-[#3d3029] bg-[#1a1614] px-4 py-3 text-sm text-stone-100 focus:border-[#c4a484] focus:outline-none transition-all appearance-none cursor-pointer"
                      >
                        {['08:00', '09:30', '11:00', '13:00', '14:30', '16:00', '17:30', '19:00'].map(t => (
                          <option key={t} value={t} className="bg-[#2a2420] text-stone-200">{t}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Experience Select */}
                  <div className="space-y-2">
                    <label className="text-xs font-mono uppercase text-[#c4a484] tracking-wider">Select Atmosphere Setting</label>
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {EXPERIENCES.map(exp => (
                        <div
                          key={exp.id}
                          onClick={() => setForm({ ...form, selectedExperience: exp.id })}
                          className={`group relative flex flex-col justify-between rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                            form.selectedExperience === exp.id
                              ? 'border-[#c4a484] bg-[#c4a484]/10'
                              : 'border-[#3d3029] bg-[#1a1614]/40 hover:border-stone-500 hover:bg-[#1a1614]'
                          }`}
                        >
                          <div>
                            <p className="font-serif text-sm font-semibold tracking-wide text-white">{exp.name}</p>
                            <p className="mt-1 text-[11px] leading-relaxed text-stone-400 group-hover:text-stone-300">{exp.desc}</p>
                          </div>
                          <div className="mt-2.5 flex items-center justify-between border-t border-[#c4a484]/15 pt-2 text-[10px] font-mono uppercase tracking-widest text-[#c4a484]">
                            <span>{exp.price}</span>
                            {form.selectedExperience === exp.id && (
                              <span className="flex items-center gap-1 bg-[#c4a484] px-1.5 py-0.5 text-[8px] font-bold text-[#1a1614] rounded-xs">
                                <Check className="h-2 w-2 stroke-[3]" /> SELECTED
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Custom Notes */}
                  <div className="space-y-1">
                    <label className="text-xs font-mono uppercase text-[#c4a484] tracking-wider">Aesthetic or Dietary Directives (Optional)</label>
                    <textarea
                      rows={2}
                      value={form.notes}
                      onChange={e => setForm({ ...form, notes: e.target.value })}
                      placeholder="e.g., Prefers seating near the brewing stand. Organic milk substitutes requested."
                      className="w-full rounded-xl border border-[#3d3029] bg-[#1a1614] px-4 py-3 text-sm text-stone-100 placeholder-stone-600 focus:border-[#c4a484] focus:outline-none transition-all resize-none"
                    />
                  </div>

                  {/* Submit button */}
                  <button
                    type="submit"
                    className="group w-full flex items-center justify-center gap-2 rounded-xl bg-[#c4a484] py-4 text-xs font-mono uppercase tracking-widest font-bold text-[#1a1614] hover:bg-[#d8bca0] active:scale-[0.99] transition-all cursor-pointer"
                  >
                    Conclude Reservation
                    <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </form>
              ) : (
                /* Confirmation Screen (Aesthetic Ticket) */
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-6 py-4 text-center"
                >
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                    <Check className="h-6 w-6 stroke-[2.5]" />
                  </div>

                  <div>
                    <h2 className="text-2xl font-serif text-white">Experience Reserved</h2>
                    <p className="mt-1.5 text-xs font-mono text-stone-500 uppercase tracking-widest">
                      Receipt Ref: {submittedCode}
                    </p>
                  </div>

                  {/* Dynamic Ticket */}
                  <div className="relative mx-auto max-w-sm overflow-hidden rounded-2xl border border-[#c4a484]/40 bg-[#1a1614] text-left shadow-lg">
                    {/* Glass sheen on top */}
                    <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#c4a484]/40 to-transparent" />

                    {/* Ticket Header */}
                    <div className="border-b border-dashed border-[#3d3029] p-5">
                      <p className="text-[10px] font-mono uppercase text-[#c4a484] tracking-widest">Aesthetic Coordinates</p>
                      <p className="font-serif text-lg font-bold text-white tracking-wide mt-1">Ninety Plus Craft Bar</p>
                      <p className="mt-1 text-[11px] text-stone-400">
                        We have synchronized our schedules. A quiet table awaits.
                      </p>
                    </div>

                    {/* Ticket Details */}
                    <div className="space-y-3.5 p-5 text-xs">
                      <div className="grid grid-cols-2 gap-y-3">
                        <div>
                          <span className="block font-mono text-[9px] uppercase text-stone-500 tracking-wider">Patron</span>
                          <span className="font-medium text-white">{form.name}</span>
                        </div>
                        <div>
                          <span className="block font-mono text-[9px] uppercase text-stone-500 tracking-wider">Party Dimension</span>
                          <span className="font-medium text-white">{form.guests} {form.guests === 1 ? 'Guest' : 'Guests'}</span>
                        </div>
                        <div>
                          <span className="block font-mono text-[9px] uppercase text-stone-500 tracking-wider">Coordinates Time</span>
                          <span className="font-medium text-amber-100">{form.date} @ {form.time}</span>
                        </div>
                        <div>
                          <span className="block font-mono text-[9px] uppercase text-stone-500 tracking-wider">Verification Code</span>
                          <span className="font-mono text-[11px] font-bold text-[#c4a484] flex items-center gap-1">
                            <Hash className="h-3 w-3" /> {submittedCode}
                          </span>
                        </div>
                      </div>

                      <div className="border-t border-[#3d3029] pt-3">
                        <span className="block font-mono text-[9px] uppercase text-stone-500 tracking-wider">Atmosphere Setting Selected</span>
                        <span className="block font-serif text-[13px] text-white mt-1 leading-snug">
                          {activeExp?.name}
                        </span>
                      </div>

                      {form.notes && (
                        <div className="border-t border-[#3d3029] pt-3">
                          <span className="block font-mono text-[9px] uppercase text-stone-500 tracking-wider">Patron Directives</span>
                          <p className="italic text-stone-400 text-[11px] mt-0.5 leading-relaxed">
                            "{form.notes}"
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Ticket Tail Notch Cutouts for Realistic Feel */}
                    <div className="absolute bottom-0 inset-x-0 h-4 flex justify-between px-6 translate-y-2">
                      <div className="h-4 w-4 rounded-full bg-[#2a2420] border border-[#3d3029]" />
                      <div className="h-4 w-4 rounded-full bg-[#2a2420] border border-[#3d3029]" />
                    </div>
                  </div>

                  <div className="pt-2 text-[11px] text-stone-500 leading-relaxed max-w-sm mx-auto">
                    An elegant confirmation containing pairing suggestions and sensory notes has been dispatched to <span className="text-[#c4a484]">{form.email}</span>.
                  </div>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="rounded-xl border border-[#3d3029] bg-[#1a1614] px-6 py-2.5 text-xs font-mono uppercase tracking-widest text-[#c4a484] hover:bg-[#3d3029] hover:text-white transition-all cursor-pointer"
                  >
                    Return to Café
                  </button>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
