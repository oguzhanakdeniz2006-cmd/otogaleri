'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '@/lib/language';
import LanguageSwitcher from './LanguageSwitcher';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { t, language } = useLanguage();
  const pathname = usePathname();

  const getLocalizedHref = (hash: string) => {
    return `/${language}${hash === '#home' ? '' : hash}`;
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t('nav.home'), href: getLocalizedHref('#home') },
    { name: t('nav.inventory'), href: getLocalizedHref('#inventory') },
    { name: t('nav.about'), href: getLocalizedHref('#about') },
    { name: t('nav.gallery'), href: getLocalizedHref('#gallery') },
    { name: t('nav.contact'), href: getLocalizedHref('#contact') },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-black/95 backdrop-blur-md border-b border-white/5'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20 lg:h-24">
          {/* Logo */}
          <Link href={`/${language}`} className="flex items-center gap-3 group">
            <div className="relative">
              <div className="w-10 h-10 border border-[#c4a052] flex items-center justify-center">
                <span className="text-[#c4a052] font-light text-lg tracking-[0.3em]">O</span>
              </div>
              <div className="absolute inset-0 bg-[#c4a052]/10 scale-0 group-hover:scale-100 transition-transform duration-300" />
            </div>
            <div className="hidden sm:block">
              <span className="text-white text-lg tracking-[0.2em] font-light">OTO</span>
              <span className="text-[#c4a052] text-lg tracking-[0.2em] font-light">GALERİ</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="relative text-sm tracking-[0.15em] text-white/70 hover:text-white transition-colors duration-300 group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#c4a052] group-hover:w-full transition-all duration-300" />
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center gap-4">
            <LanguageSwitcher />
            <Link
              href={`/${language}#contact`}
              className="px-6 py-3 border border-white/20 text-white text-sm tracking-[0.1em] hover:border-[#c4a052] hover:text-[#c4a052] transition-all duration-300"
            >
              {t('nav.whatsapp')}
            </Link>
            <Link
              href={`/${language}#inventory`}
              className="px-8 py-3 bg-[#c4a052] text-black text-sm tracking-[0.1em] font-medium hover:bg-white transition-all duration-300"
            >
              {t('nav.viewCars')}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-white p-2"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-black/98 backdrop-blur-lg border-t border-white/5"
          >
            <div className="px-6 py-8 space-y-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-white text-lg tracking-[0.15em] hover:text-[#c4a052] transition-colors duration-300"
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-6 space-y-4 border-t border-white/10">
                <div className="flex justify-center">
                  <LanguageSwitcher />
                </div>
                <Link
                  href={`/${language}#contact`}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block w-full px-6 py-3 border border-white/20 text-white text-center tracking-[0.1em] hover:border-[#c4a052] hover:text-[#c4a052] transition-all duration-300"
                >
                  {t('nav.whatsapp')}
                </Link>
                <Link
                  href={`/${language}#inventory`}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block w-full px-8 py-3 bg-[#c4a052] text-black text-center text-sm tracking-[0.1em] font-medium hover:bg-white transition-all duration-300"
                >
                  {t('nav.viewCars')}
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
