/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Instagram, Mail, Trophy, Footprints, Palette, Car, Target, Layout, Globe, Users, ChevronUp, Menu, X } from 'lucide-react';

const Logo = () => (
  <div className="font-sans font-bold text-2xl tracking-tighter flex items-center leading-none">
    JEDO
    <div className="ml-1.5 w-7 h-7 border-[4px] border-black rounded-full flex items-center justify-center">
      <div className="w-2.5 h-2.5 bg-black rounded-full"></div>
    </div>
  </div>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Work', href: '#work' },
    { name: 'Contact Us', href: '#contact' },
  ];

  return (
    <nav className="flex justify-between items-center px-6 md:px-10 py-5 border-b-2 border-black bg-white sticky top-0 z-50">
      <Logo />
      
      {/* Desktop Navigation */}
      <div className="hidden md:flex gap-10 font-sans text-[11px] font-bold uppercase tracking-[0.2em]">
        {navLinks.map((link) => (
          <a key={link.name} href={link.href} className="hover:opacity-60 transition-opacity">{link.name}</a>
        ))}
        <a href="#" className="text-jedo-red hover:opacity-80 transition-opacity">JEDO Art Gallery</a>
      </div>

      {/* Mobile Menu Toggle */}
      <button 
        className="md:hidden p-2 z-[60]"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle menu"
      >
        {isOpen ? <X size={24} strokeWidth={3} /> : <Menu size={24} strokeWidth={3} />}
      </button>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-white z-50 flex flex-col items-center justify-center gap-8 p-10 md:hidden"
          >
            <div className="absolute top-6 left-6">
              <Logo />
            </div>
            <div className="flex flex-col items-center gap-8 font-sans text-xl font-bold uppercase tracking-[0.25em]">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsOpen(false)}
                  className="hover:text-jedo-red transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="#" 
                onClick={() => setIsOpen(false)}
                className="text-jedo-red hover:opacity-80 transition-opacity"
              >
                JEDO Art Gallery
              </a>
            </div>
            
            <div className="mt-20 flex gap-8">
              <Instagram className="w-8 h-8" strokeWidth={1} />
              <Mail className="w-8 h-8" strokeWidth={1} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const SectionFrame = ({ children, className = "", id }: { children: React.ReactNode, className?: string, id?: string }) => (
  <div id={id} className={`scroll-mt-24 border-2 border-black m-6 md:m-10 min-h-[85vh] flex flex-col relative overflow-hidden ${className}`}>
    {children}
  </div>
);

const WorkItem = ({ icon: Icon, label, customLogo }: { icon?: any, label: string, customLogo?: string }) => (
  <div className="flex flex-col items-center group cursor-pointer w-full">
    <div className="relative w-full aspect-[1.6/1] mt-4">
      {/* Folder Tab */}
      <div className="absolute -top-[10px] left-0 w-[42%] h-[11px] bg-black rounded-t-[2px]"></div>
      {/* Folder Body */}
      <div className="w-full h-full bg-black rounded-b-[2px] rounded-tr-[2px] flex items-center justify-center transition-transform group-hover:scale-[1.01]">
        {customLogo ? (
          <span className="text-white font-black text-2xl tracking-tighter italic">{customLogo}</span>
        ) : (
          <Icon className="text-white w-14 h-14 md:w-20 md:h-20" strokeWidth={0.75} />
        )}
      </div>
    </div>
    <p className="mt-4 font-sans text-[9px] md:text-[10px] font-bold uppercase tracking-[0.3em] text-center leading-tight">
      {label}
    </p>
  </div>
);

const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          onClick={scrollToTop}
          className="fixed bottom-10 right-10 z-[100] w-14 h-14 bg-black text-white flex items-center justify-center rounded-full shadow-2xl hover:scale-110 transition-transform border-2 border-white/20"
          aria-label="Back to top"
        >
          <ChevronUp size={24} strokeWidth={3} />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default function App() {
  return (
    <div className="max-w-[1600px] mx-auto bg-white">
      <Navbar />

      {/* Hero Section */}
      <SectionFrame id="home" className="justify-center items-center text-center px-6 py-20">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="mb-12"
        >
          <h1 className="font-serif text-5xl sm:text-7xl md:text-[110px] uppercase tracking-tightest leading-tightest mb-8 font-semibold">
            The Man From Madeira
          </h1>
          <p className="font-sans text-[10px] md:text-[13px] font-bold uppercase tracking-[0.3em] md:tracking-[0.4em] px-4">
            View More Masterpieces in the <span className="underline underline-offset-[6px] decoration-2 cursor-pointer hover:text-jedo-red transition-colors">Art Gallery</span>
          </p>
        </motion.div>
        
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 md:left-10 md:translate-x-0 font-sans text-[9px] md:text-[11px] font-bold uppercase tracking-[0.2em] opacity-50 hover:opacity-100 transition-opacity whitespace-nowrap underline decoration-dotted underline-offset-4 decoration-black/30">
          © 2026 JEDO Group. All rights reserved
        </div>
      </SectionFrame>

      {/* About Section */}
      <SectionFrame id="about" className="justify-center items-center px-6 md:px-32 py-20 md:py-32">
        <div className="max-w-6xl text-center">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-10 md:mb-16">
            <Logo />
            <span className="font-sans font-bold text-lg md:text-2xl uppercase tracking-[0.25em]">Creative Conglomerate</span>
          </div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-serif text-3xl sm:text-4xl md:text-[72px] uppercase leading-extra-tight tracking-tightest font-semibold"
          >
            JEDO Group is a leading design conglomerate in Nigeria. Their creations range from brand identity and logos, to fashion design. With the aim of becoming <span className="text-jedo-red italic">Digital Design Giants.</span>
          </motion.h2>
        </div>
      </SectionFrame>

      {/* Work Section */}
      <SectionFrame id="work" className="py-16 md:py-20 px-6 md:px-24">
        <h2 className="font-serif text-5xl sm:text-6xl md:text-[100px] uppercase text-center mb-16 md:mb-24 tracking-tightest font-semibold">
          Our Work
        </h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 md:gap-x-12 gap-y-16 md:gap-y-20 max-w-7xl mx-auto">
          <WorkItem icon={Trophy} label="Chancellors Cup" />
          <WorkItem icon={Footprints} label="Football Posters" />
          <WorkItem icon={Palette} label="Digital Art" />
          <WorkItem icon={Car} label="Car Posters" />
          <WorkItem icon={Target} label="Ballmania" />
          <WorkItem customLogo="LOGOS" label="Logos" />
          <WorkItem icon={Globe} label="Web Infrastructure" />
          <WorkItem icon={Users} label="AFB League" />
        </div>
      </SectionFrame>

      {/* Contact Section */}
      <SectionFrame id="contact" className="justify-center items-center text-center px-6 py-20 md:py-32">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="max-w-4xl"
        >
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-serif text-5xl sm:text-6xl md:text-[100px] uppercase mb-10 md:mb-12 tracking-tightest font-semibold"
          >
            Where to contact us?
          </motion.h2>
          
          <div className="font-sans text-[10px] md:text-[13px] font-bold uppercase tracking-[0.25em] md:tracking-[0.35em] space-y-3 mb-16 md:mb-20 leading-relaxed text-center">
            <p>Looking for early access to art pieces?</p>
            <p>Or you want us to make one of your own?</p>
            <p className="opacity-50">You know where to find us.</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-8 md:gap-12 justify-center items-center">
            <a href="#" className="w-40 h-40 md:w-56 md:h-56 bg-black flex items-center justify-center rounded-[4px] hover:scale-[1.02] transition-transform">
              <Instagram className="text-white w-16 h-16 md:w-24 md:h-24" strokeWidth={0.5} />
            </a>
            <a href="#" className="w-40 h-40 md:w-56 md:h-56 bg-black flex items-center justify-center rounded-[4px] hover:scale-[1.02] transition-transform">
              <Mail className="text-white w-16 h-16 md:w-24 md:h-24" strokeWidth={0.5} />
            </a>
          </div>
        </motion.div>
      </SectionFrame>

      <BackToTop />
    </div>
  );
}
