import { Code2, PenTool, ServerCog, Workflow } from 'lucide-react';
import { skills } from '../data/skills';
import { useInView } from '../hooks/useInView';
import type { Skill } from '../types';
import SectionTechOrbit from './SectionTechOrbit';

interface SkillsSectionProps {
  isDarkMode: boolean;
}

const categories: {
  id: Skill['category'];
  label: string;
  description: string;
  icon: typeof Code2;
}[] = [
  {
    id: 'frontend',
    label: 'Interfaces',
    description: 'Des expériences web responsives, accessibles et efficaces.',
    icon: Code2,
  },
  {
    id: 'backend',
    label: 'Applications & Data',
    description: 'Des services robustes, structurés et connectés aux bonnes données.',
    icon: ServerCog,
  },
  {
    id: 'other',
    label: 'DevOps & Cloud',
    description: 'Automatisation, conteneurs et chaînes de livraison fiables.',
    icon: Workflow,
  },
  {
    id: 'design',
    label: 'Produit & Design',
    description: 'Des interfaces claires guidées par les usages et le contenu.',
    icon: PenTool,
  },
];

const coreStack = ['AWS', 'Docker', 'Kubernetes', 'Terraform', 'Jenkins', 'Laravel', 'React', 'PostgreSQL'];

export default function SkillsSection({ isDarkMode }: SkillsSectionProps) {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.08 });

  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      data-theme={isDarkMode ? 'dark' : 'light'}
      className="section-shell overflow-hidden"
    >
      <SectionTechOrbit variant="skills" side="left" index="05" />
      <div className="page-container relative z-10">
        <div className="grid gap-10 lg:grid-cols-[.85fr_1.15fr] lg:gap-20">
          <div>
            <p className="eyebrow">Compétences</p>
            <h2 id="skills-title" className="section-heading">
              Compétences DevOps, AWS
              <span style={{ color: 'var(--accent)' }}> et développement full stack.</span>
            </h2>
            <p className="section-intro">
              Choisir les bons outils pour accélérer la livraison sans sacrifier la qualité,
              la sécurité ou la maintenabilité.
            </p>

            <div
              className="mt-9 rounded-[1.75rem] border p-6"
              style={{ borderColor: 'var(--line)', background: 'var(--surface)' }}
            >
              <p className="text-xs font-extrabold uppercase tracking-[.14em]" style={{ color: 'var(--muted)' }}>
                Stack principale
              </p>
              <div className="mt-5 flex flex-wrap gap-2.5">
                {coreStack.map((technology, index) => (
                  <span
                    key={technology}
                    className="rounded-xl border px-3.5 py-2 text-sm font-bold"
                    style={{
                      borderColor: index < 5 ? 'color-mix(in srgb, var(--accent) 35%, var(--line))' : 'var(--line)',
                      background: index < 5 ? 'var(--accent-soft)' : 'transparent',
                      color: index < 5 ? 'var(--accent)' : 'var(--text)',
                    }}
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div ref={ref} className="grid gap-4 sm:grid-cols-2">
            {categories.map(({ id, label, description, icon: Icon }, index) => {
              const categorySkills = skills.filter((skill) => skill.category === id);
              return (
                <article
                  key={id}
                  className={`reveal interactive-card rounded-[1.75rem] border p-6 ${inView ? 'is-visible' : ''}`}
                  style={{
                    borderColor: 'var(--line)',
                    background: 'var(--surface)',
                    transitionDelay: `${index * 100}ms`,
                  }}
                >
                  <div
                    className="grid h-12 w-12 place-items-center rounded-2xl"
                    style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}
                  >
                    <Icon size={23} />
                  </div>
                  <h3 className="display-font mt-5 text-xl font-extrabold">{label}</h3>
                  <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
                    {description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-x-3 gap-y-2">
                    {categorySkills.map((skill) => (
                      <span key={skill.name} className="text-sm font-semibold">
                        <span style={{ color: 'var(--accent)' }}>•</span> {skill.name}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
