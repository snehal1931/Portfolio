import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useMotionValueEvent } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { cn } from '../utils/cn';

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Achievements', href: '#achievements' },
  { name: 'Profiles', href: '#profiles' },
  { name: 'Contact', href: '#contact' }
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const reduceMotion = useReducedMotion();

  useMotionValueEvent(scrollY, 'change', (latest) => setIsScrolled(latest > 28));

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [mobileMenuOpen]);

  return (
    <motion.header
      initial={reduceMotion ? false : { y: -70 }}
      animate={{ y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.45 }}
      className={cn('site-header fixed inset-x-0 top-0 z-50', isScrolled && 'is-scrolled')}
    >
      <div className="site-header-inner">
        <a href="#home" className="brand-mark" aria-label="Snehal Patil, home">
          <span className="brand-monogram">SP</span>
          <span className="hidden text-xs font-medium uppercase tracking-[0.17em] text-body sm:block">Snehal Patil</span>
        </a>

        <nav className="hidden items-center gap-5 lg:flex" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="nav-link">{link.name}</a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a href="/resume.pdf" download="Snehal_Patil_Resume.pdf" className="resume-link">
            <Download className="h-4 w-4" /> Resume
          </a>
        </div>

        <button
          type="button"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
          className="mobile-menu-toggle lg:hidden"
          onClick={() => setMobileMenuOpen((open) => !open)}
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={reduceMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: reduceMotion ? 0 : 0.18 }}
            className="mobile-navigation lg:hidden"
          >
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
                {link.name}
              </a>
            ))}
            <a
              href="/resume.pdf"
              download="Snehal_Patil_Resume.pdf"
              className="mobile-resume-link"
              onClick={() => setMobileMenuOpen(false)}
            >
              <Download className="h-4 w-4" /> Download resume
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
