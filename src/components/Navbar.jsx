import { useState } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { Menu, X, Download } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { cn } from '../utils/cn';

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Education', href: '#education' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Open Source', href: '#opensource' },
  { name: 'Contact', href: '#contact' }
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsScrolled(latest > 50);
  });

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={cn(
        'fixed top-0 inset-x-0 z-50 transition-all duration-300 border-b border-transparent',
        isScrolled ? 'bg-background/80 backdrop-blur-md border-border py-4' : 'bg-transparent py-6'
      )}
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex items-center justify-between">
        <a href="#" className="text-2xl font-heading font-bold text-text tracking-tighter">
          SP<span className="text-primary">.</span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-nav hover:text-primary transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <a
            href="/resume.pdf"
            download="Snehal_Patil_Resume.pdf"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium text-text hover:border-primary hover:text-primary transition-colors"
          >
            <Download className="w-4 h-4" />
            Resume
          </a>
          <a href="https://github.com/snehal1931" target="_blank" rel="noreferrer" className="text-nav hover:text-primary transition-colors">
            <FaGithub className="w-5 h-5" />
          </a>
          <a href="https://www.linkedin.com/in/snehal-patil-762373376/" target="_blank" rel="noreferrer" className="text-nav hover:text-primary transition-colors">
            <FaLinkedin className="w-5 h-5" />
          </a>
        </div>

        <button
          className="md:hidden text-text"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden bg-card border-b border-border px-6 py-4"
        >
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-lg font-medium text-nav hover:text-primary"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a
              href="/resume.pdf"
              download="Snehal_Patil_Resume.pdf"
              className="inline-flex items-center gap-2 text-lg font-medium text-primary"
              onClick={() => setMobileMenuOpen(false)}
            >
              <Download className="w-4 h-4" />
              Resume
            </a>
            <div className="flex items-center gap-4 pt-4 border-t border-border">
              <a href="https://github.com/snehal1931" target="_blank" rel="noreferrer" className="text-nav hover:text-primary">
                <FaGithub className="w-6 h-6" />
              </a>
              <a href="https://www.linkedin.com/in/snehal-patil-762373376/" target="_blank" rel="noreferrer" className="text-nav hover:text-primary">
                <FaLinkedin className="w-6 h-6" />
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
