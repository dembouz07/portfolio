import { useState } from 'react';
import { ArrowUpRight, ExternalLink, Layers3 } from 'lucide-react';
import { projects } from '../data/projects';
import type { Project } from '../types';
import { useInView } from '../hooks/useInView';
import SectionTechOrbit from './SectionTechOrbit';

interface ProjectsSectionProps {
  isDarkMode: boolean;
}

type FilterId = 'all' | 'web' | 'mobile' | 'cloud';

const filters: { id: FilterId; label: string }[] = [
  { id: 'all', label: 'Tous les projets' },
  { id: 'web', label: 'Web' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'cloud', label: 'DevOps & Data' },
];

function belongsToFilter(project: Project, filter: FilterId) {
  if (filter === 'all') return true;
  const tags = project.tags.map((tag) => tag.toLowerCase());
  if (filter === 'mobile') return tags.some((tag) => ['mobile', 'ios', 'flutter'].includes(tag));
  if (filter === 'cloud') {
    return tags.some((tag) => ['elasticsearch', 'kibana', 'docker', 'aws', 'devops'].includes(tag));
  }
  return !tags.some((tag) => ['mobile', 'ios', 'flutter', 'elasticsearch', 'kibana'].includes(tag));
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { ref, inView } = useInView<HTMLElement>({ threshold: 0.08 });
  const hasLink = Boolean(project.link && project.link !== '#');
  const isFeatured = index === 0;

  return (
    <article
      ref={ref}
      className={`group reveal interactive-card overflow-hidden rounded-[1.75rem] border ${
        inView ? 'is-visible' : ''
      } ${isFeatured ? 'md:col-span-2' : ''}`}
      style={{
        borderColor: 'var(--line)',
        background: 'var(--surface)',
        transitionDelay: `${Math.min(index, 3) * 90}ms`,
      }}
    >
      <div className={`grid h-full ${isFeatured ? 'md:grid-cols-[1.25fr_.75fr]' : ''}`}>
        <div className={`relative overflow-hidden ${isFeatured ? 'min-h-[300px] md:min-h-[430px]' : 'h-64'}`}>
          <img
            src={project.imageUrl}
            alt={`Aperçu du projet ${project.title}`}
            width={project.imageWidth}
            height={project.imageHeight}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
          />
          <div
            className="absolute inset-0 opacity-35 transition-opacity duration-500 group-hover:opacity-20"
            style={{ background: 'linear-gradient(145deg, transparent 30%, #06120e)' }}
          />
          <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/35 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[.12em] text-white backdrop-blur-md">
            Projet {String(index + 1).padStart(2, '0')}
          </span>
          {project.status && (
            <span className="absolute right-4 top-4 rounded-full bg-amber-300 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[.12em] text-black">
              {project.status}
            </span>
          )}
        </div>

        <div className="flex flex-col p-6 sm:p-7">
          <div className="mb-5 flex flex-wrap gap-2">
            {project.tags.slice(0, isFeatured ? 5 : 4).map((tag) => (
              <span className="tag" key={tag}>{tag}</span>
            ))}
          </div>
          <h3 className={`display-font font-extrabold leading-tight ${isFeatured ? 'text-2xl sm:text-3xl' : 'text-xl'}`}>
            {project.title}
          </h3>
          <p
            className={`mt-4 text-sm leading-relaxed ${isFeatured ? '' : 'line-clamp-4'}`}
            style={{ color: 'var(--muted)' }}
          >
            {project.description}
          </p>

          <div className="mt-auto pt-7">
            {hasLink ? (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Voir le projet ${project.title}`}
                className="inline-flex items-center gap-2 text-sm font-bold transition-colors hover:opacity-70"
                style={{ color: 'var(--accent)' }}
              >
                Voir le projet
                <ArrowUpRight size={17} />
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.1em]" style={{ color: 'var(--muted)' }}>
                <Layers3 size={15} />
                Étude de cas
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function ProjectsSection({ isDarkMode }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterId>('all');
  const filteredProjects = projects.filter((project) => belongsToFilter(project, activeFilter));

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      data-theme={isDarkMode ? 'dark' : 'light'}
      className="section-shell overflow-hidden"
    >
      <SectionTechOrbit variant="projects" side="left" index="03" />
      <div className="page-container relative z-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">Projets sélectionnés</p>
            <h2 id="projects-title" className="section-heading">
              Projets DevOps, cloud
              <span style={{ color: 'var(--accent)' }}> et applications web.</span>
            </h2>
            <p className="section-intro">
              Une sélection de plateformes web, d’applications métiers et de solutions
              d’observabilité conçues pour répondre à des usages concrets.
            </p>
          </div>
          <a
            href="https://github.com/dembouz07"
            target="_blank"
            rel="noopener noreferrer"
            className="button-secondary shrink-0 self-start md:self-auto"
          >
            Voir mon GitHub
            <ExternalLink size={17} />
          </a>
        </div>

        <div
          className="mt-10 flex max-w-full gap-2 overflow-x-auto rounded-2xl border p-1.5 sm:inline-flex"
          style={{ borderColor: 'var(--line)', background: 'var(--surface)' }}
          role="group"
          aria-label="Filtrer les projets"
        >
          {filters.map((filter) => {
            const active = activeFilter === filter.id;
            return (
              <button
                type="button"
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                aria-pressed={active}
                className="shrink-0 rounded-xl px-4 py-2.5 text-sm font-bold transition-all"
                style={{
                  background: active ? 'var(--text)' : 'transparent',
                  color: active ? 'var(--bg)' : 'var(--muted)',
                }}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        <div className="mt-9 grid gap-5 md:grid-cols-2" aria-live="polite">
          {filteredProjects.map((project, index) => (
            <ProjectCard key={`${activeFilter}-${project.id}`} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
