import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import type { NavItem } from '../types';

const navItems: NavItem[] = [
  { label: 'Accueil', href: '#home' },
  { label: 'À propos', href: '#about' },
  { label: 'Projets', href: '#projects' },
  { label: 'Parcours', href: '#competitions' },
  { label: 'Compétences', href: '#skills' },
];

interface NavbarProps {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

export default function Navbar({ isDarkMode, toggleDarkMode }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setIsScrolled(window.scrollY > 18);
      setScrollProgress(scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = ['home', 'about', 'projects', 'competitions', 'skills', 'contact']
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: [0, 0.1, 0.3] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMenuOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled ? 'border-b shadow-sm backdrop-blur-xl' : ''
      }`}
      style={{
        background: isScrolled || isMenuOpen ? 'var(--nav)' : 'transparent',
        borderColor: isScrolled ? 'var(--line)' : 'transparent',
      }}
    >
      <div className="page-container flex h-[76px] items-center justify-between">
        <a href="#home" className="group flex items-center gap-3" onClick={closeMenu} aria-label="Accueil">
          <span
            className="display-font grid h-10 w-10 place-items-center rounded-xl text-sm font-extrabold transition-transform duration-300 group-hover:-rotate-6"
            style={{ background: 'var(--text)', color: 'var(--bg)' }}
          >
            OF
          </span>
          <span className="hidden leading-tight sm:block">
            <span className="display-font block text-sm font-extrabold">Ousseynou Faye</span>
            <span className="block text-[10px] font-bold uppercase tracking-[0.16em]" style={{ color: 'var(--muted)' }}>
              DevOps · Cloud
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigation principale">
          {navItems.map((item) => {
            const sectionId = item.href.slice(1);
            const active = activeSection === sectionId;
            return (
              <a
                key={item.href}
                href={item.href}
                className="relative rounded-full px-3.5 py-2 text-sm font-semibold transition-colors"
                style={{ color: active ? 'var(--text)' : 'var(--muted)' }}
              >
                {item.label}
                <span
                  className={`absolute inset-x-3 -bottom-0.5 h-0.5 origin-left rounded-full transition-transform duration-300 ${
                    active ? 'scale-x-100' : 'scale-x-0'
                  }`}
                  style={{ background: 'var(--accent)' }}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleDarkMode}
            className="icon-button"
            aria-label={isDarkMode ? 'Activer le thème clair' : 'Activer le thème sombre'}
            title={isDarkMode ? 'Thème clair' : 'Thème sombre'}
          >
            {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a href="#contact" className="button-primary nav-contact-button min-h-[44px] px-5">
            Parlons projet
            <ArrowUpRight size={17} />
          </a>
          <button
            type="button"
            className="icon-button lg:hidden"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          >
            {isMenuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>

      <div
        className="absolute bottom-0 left-0 h-0.5 transition-[width] duration-100"
        style={{ width: `${scrollProgress}%`, background: 'var(--accent)' }}
        aria-hidden="true"
      />

      <div
        id="mobile-menu"
        className={`absolute inset-x-0 top-full border-b px-5 pb-6 pt-3 backdrop-blur-2xl transition-all duration-300 lg:hidden ${
          isMenuOpen ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-3 opacity-0'
        }`}
        style={{ background: 'var(--nav)', borderColor: 'var(--line)' }}
      >
        <nav className="page-container !w-full" aria-label="Navigation mobile">
          {navItems.map((item, index) => (
            <a
              key={item.href}
              href={item.href}
              onClick={closeMenu}
              className="display-font flex items-center justify-between border-b py-4 text-xl font-bold"
              style={{ borderColor: 'var(--line)' }}
            >
              <span>{item.label}</span>
              <span className="text-xs" style={{ color: 'var(--muted)' }}>
                0{index + 1}
              </span>
            </a>
          ))}
          <a href="#contact" onClick={closeMenu} className="button-primary mt-5 w-full">
            Démarrer une conversation
            <ArrowUpRight size={18} />
          </a>
        </nav>
      </div>
    </header>
  );
}
