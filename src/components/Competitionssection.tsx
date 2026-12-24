import { Award, CalendarDays, Check, ExternalLink, Trophy, Users } from 'lucide-react';
import { competitions } from '../data/Competitions';
import { useInView } from '../hooks/useInView';
import SectionTechOrbit from './SectionTechOrbit';

interface CompetitionsSectionProps {
  isDarkMode: boolean;
}

const categoryLabels = {
  hackathon: 'Hackathon',
  competition: 'Compétition',
  soutenance: 'Soutenance',
  concours: 'Concours',
  certification: 'Certification',
};

export default function CompetitionsSection({ isDarkMode }: CompetitionsSectionProps) {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.08 });

  return (
    <section
      id="competitions"
      aria-labelledby="journey-title"
      data-theme={isDarkMode ? 'dark' : 'light'}
      className="section-shell section-soft overflow-hidden"
    >
      <SectionTechOrbit variant="journey" side="right" index="04" />
      <div className="page-container relative z-10">
        <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
          <div>
            <p className="eyebrow">Parcours & distinctions</p>
            <h2 id="journey-title" className="section-heading">
              Apprendre, livrer,
              <span style={{ color: 'var(--accent)' }}> se dépasser.</span>
            </h2>
          </div>
          <p className="section-intro lg:mb-1 lg:ml-auto">
            Des expériences menées sous contrainte de temps, en équipe et face à des jurys :
            l’endroit idéal pour transformer les compétences en résultats.
          </p>
        </div>

        <div ref={ref} className="mt-12 grid gap-5 lg:grid-cols-3">
          {competitions.map((competition, index) => {
            const isCertification = competition.category === 'certification';

            return (
              <article
                key={competition.id}
                className={`group reveal interactive-card overflow-hidden rounded-[1.75rem] border ${
                  inView ? 'is-visible' : ''
                } ${isCertification ? 'sm:grid sm:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] lg:col-span-3 lg:grid-cols-[380px_1fr]' : ''}`}
                style={{
                  borderColor: 'var(--line)',
                  background: 'var(--surface)',
                  transitionDelay: `${index * 110}ms`,
                }}
              >
                <div className={`relative overflow-hidden ${isCertification ? 'aspect-[997/1270] sm:aspect-auto sm:min-h-full lg:aspect-[997/1270]' : 'h-56'}`}>
                  <img
                    src={competition.imageUrl}
                    alt={`${competition.title} — ${[competition.organizer, competition.date].filter(Boolean).join(', ')}`}
                    width={competition.imageWidth}
                    height={competition.imageHeight}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/5 to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[.12em] text-slate-900">
                    {categoryLabels[competition.category]}
                  </span>
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                    {competition.date && (
                      <span className="flex items-center gap-2 text-sm font-bold">
                        <CalendarDays size={15} />
                        {competition.date}
                      </span>
                    )}
                    <span className="ml-auto flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold backdrop-blur-md">
                      {competition.category === 'hackathon' ? <Trophy size={14} /> : <Award size={14} />}
                      {competition.rank}
                    </span>
                  </div>
                </div>

                <div className={`p-6 ${isCertification ? 'sm:self-center sm:p-9' : ''}`}>
                  <h3 className="display-font text-xl font-extrabold leading-tight">{competition.title}</h3>
                  <p className="mt-3 flex items-start gap-2 text-sm font-semibold" style={{ color: 'var(--muted)' }}>
                    <Users size={16} className="mt-0.5 shrink-0" style={{ color: 'var(--accent)' }} />
                    {competition.organizer}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
                    {competition.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {competition.technologies.map((technology) => (
                      <span key={technology} className="tag">{technology}</span>
                    ))}
                  </div>

                  {competition.achievements?.[0] && (
                    <div
                      className="mt-5 flex items-start gap-3 rounded-xl border p-3.5 text-sm"
                      style={{ borderColor: 'var(--line)', background: 'var(--accent-soft)' }}
                    >
                      <span
                        className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full"
                        style={{ background: 'var(--accent)', color: '#06120e' }}
                      >
                        <Check size={13} strokeWidth={3} />
                      </span>
                      <span>{competition.achievements[0]}</span>
                    </div>
                  )}

                  {competition.certificateUrl && competition.certificateUrl !== '#' && (
                    <a
                      href={competition.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-2 text-sm font-bold"
                      style={{ color: 'var(--accent)' }}
                    >
                      Voir le certificat
                      <ExternalLink size={16} />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
