import {
  ArrowDownRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import TechConstellation from './TechConstellation';
import { projects } from '../data/projects';

interface HeroSectionProps {
  isDarkMode: boolean;
}

export default function HeroSection({ isDarkMode }: HeroSectionProps) {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      data-theme={isDarkMode ? 'dark' : 'light'}
      className="hero-tech-shell relative flex min-h-screen items-center overflow-hidden pb-14 pt-28 lg:pt-24"
    >
      <TechConstellation />

      <div className="page-container relative z-10">
        <div className="grid items-center gap-14 lg:grid-cols-[1.08fr_.92fr] lg:gap-20">
          <div>
            <div
              className="mb-7 inline-flex items-center gap-3 rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-[0.12em]"
              style={{ borderColor: 'var(--line)', background: 'var(--surface)', color: 'var(--muted)' }}
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ background: 'var(--accent)', animation: 'pulseDot 2.3s ease-in-out infinite' }}
              />
              Disponible pour de nouveaux défis
            </div>

            <p className="eyebrow mb-5">01 · Ousseynou Faye</p>
            <h1
              id="hero-title"
              className="display-font max-w-4xl text-[clamp(2.9rem,5.7vw,5.7rem)] font-extrabold leading-[0.96]"
            >
              Développeur DevOps
              {' '}
              <span className="block" style={{ color: 'var(--accent)' }}>
                & Cloud AWS à Dakar.
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-relaxed sm:text-xl" style={{ color: 'var(--muted)' }}>
              Je construis le cloud qui tient : pipelines <strong style={{ color: 'var(--text)' }}>CI/CD</strong>,
              infrastructures AWS, conteneurs Docker et automatisation avec Terraform.
              Des systèmes sécurisés, observables et prêts à évoluer.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="#projects" className="button-primary">
                Découvrir mes projets
                <ArrowDownRight size={19} />
              </a>
              <a href="#contact" className="button-secondary">
                Me contacter
                <ArrowUpRight size={18} />
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <span className="mr-1 text-xs font-bold uppercase tracking-[0.14em]" style={{ color: 'var(--muted)' }}>
                Retrouvez-moi
              </span>
              <a
                href="https://github.com/dembouz07/"
                target="_blank"
                rel="noopener noreferrer"
                className="icon-button"
                aria-label="GitHub"
              >
                <Github size={18} />
              </a>
              <a
                href="https://www.linkedin.com/in/ousseynou-faye-489725325/"
                target="_blank"
                rel="noopener noreferrer"
                className="icon-button"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a href="mailto:ousinfaye4@gmail.com" className="icon-button" aria-label="E-mail">
                <Mail size={18} />
              </a>
              <span className="ml-2 inline-flex items-center gap-2 text-sm font-medium" style={{ color: 'var(--muted)' }}>
                <MapPin size={16} style={{ color: 'var(--accent)' }} />
                Dakar, Sénégal
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[510px]">
            <div
              className="absolute -inset-7 rounded-[3rem] opacity-60 blur-2xl"
              style={{ background: 'linear-gradient(135deg, var(--accent-soft), transparent 55%, rgba(120,86,255,.12))' }}
            />
            <div
              className="relative overflow-hidden rounded-[2.25rem] border p-2"
              style={{ borderColor: 'var(--line)', background: 'var(--surface)', boxShadow: 'var(--shadow)' }}
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.8rem]">
                <img
                  src="/assets/ouz.jpeg"
                  alt="Ousseynou Faye, développeur DevOps et Cloud AWS à Dakar"
                  width="864"
                  height="1080"
                  className="h-full w-full object-cover object-[center_30%] transition-transform duration-700 hover:scale-[1.025]"
                  decoding="async"
                />
                <div
                  className="absolute inset-x-0 bottom-0 h-2/5"
                  style={{ background: 'linear-gradient(to top, rgba(5,14,12,.72), transparent)' }}
                />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-white">
                  <div>
                    <p className="display-font text-xl font-extrabold">Ousseynou Faye</p>
                    <p className="text-sm text-white/70">DevOps · AWS · Full Stack</p>
                  </div>
                  <span className="hero-status-mark" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          className="mt-20 grid grid-cols-2 border-y md:grid-cols-4"
          style={{ borderColor: 'var(--line)' }}
        >
          {[
            ['4+', 'années dans l’IT'],
            [String(projects.length), 'projets présentés'],
            ['3', 'challenges majeurs'],
            ['100%', 'orienté fiabilité'],
          ].map(([value, label], index) => (
            <div
              key={label}
              className={`py-5 text-center md:py-6 ${index < 3 ? 'md:border-r' : ''} ${
                index % 2 === 0 ? 'border-r md:border-r' : ''
              } ${index < 2 ? 'border-b md:border-b-0' : ''}`}
              style={{ borderColor: 'var(--line)' }}
            >
              <p className="display-font text-2xl font-extrabold sm:text-3xl" style={{ color: 'var(--accent)' }}>{value}</p>
              <p className="mt-1 text-xs font-semibold sm:text-sm" style={{ color: 'var(--muted)' }}>{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
