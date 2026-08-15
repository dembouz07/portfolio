import { ArrowUp, Github, Linkedin } from 'lucide-react';
import BrandMark from './BrandMark';

interface FooterProps {
  isDarkMode: boolean;
}

export default function Footer({ isDarkMode }: FooterProps) {
  return (
    <footer data-theme={isDarkMode ? 'dark' : 'light'} className="border-t py-8" style={{ borderColor: 'var(--line)' }}>
      <div className="page-container flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <BrandMark className="h-10 w-10 rounded-xl shadow-sm" />
          <div>
            <p className="display-font text-sm font-extrabold">Ousseynou Faye</p>
            <p className="text-xs" style={{ color: 'var(--muted)' }}>
              © {new Date().getFullYear()} · Conçu avec soin à Dakar
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <a
            href="https://github.com/dembouz07"
            target="_blank"
            rel="noopener noreferrer"
            className="icon-button"
            aria-label="GitHub"
          >
            <Github size={17} />
          </a>
          <a
            href="https://www.linkedin.com/in/ousseynou-faye-489725325/"
            target="_blank"
            rel="noopener noreferrer"
            className="icon-button"
            aria-label="LinkedIn"
          >
            <Linkedin size={17} />
          </a>
          <a href="#home" className="button-secondary ml-1 min-h-[44px] px-4" aria-label="Revenir en haut">
            Haut de page
            <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
