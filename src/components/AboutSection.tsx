import { CheckCircle2, CloudCog, Download, GitBranch, ShieldCheck } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import SectionTechOrbit from './SectionTechOrbit';

interface AboutSectionProps {
  isDarkMode: boolean;
}

const expertise = [
  {
    icon: GitBranch,
    title: 'Pipelines CI/CD',
    text: 'Des pipelines CI/CD lisibles, rapides et fiables, de la validation au déploiement.',
  },
  {
    icon: CloudCog,
    title: 'Infrastructure Cloud AWS',
    text: 'Des environnements AWS automatisés avec Terraform, Ansible et une approche IaC.',
  },
  {
    icon: ShieldCheck,
    title: 'Observabilité & sécurité',
    text: 'Observabilité, résilience et bonnes pratiques intégrées dès la conception.',
  },
];

export default function AboutSection({ isDarkMode }: AboutSectionProps) {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.1 });

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      data-theme={isDarkMode ? 'dark' : 'light'}
      className="section-shell section-soft overflow-hidden"
    >
      <SectionTechOrbit variant="about" side="right" index="02" />
      <div ref={ref} className={`page-container relative z-10 reveal ${inView ? 'is-visible' : ''}`}>
        <div className="grid gap-14 lg:grid-cols-[.88fr_1.12fr] lg:items-start lg:gap-20">
          <div className="lg:sticky lg:top-28">
            <p className="eyebrow">À propos</p>
            <h2 id="about-title" className="section-heading">
              Du développement full stack
              <span style={{ color: 'var(--accent)' }}> au DevOps et au Cloud AWS.</span>
            </h2>
            <p className="section-intro">
              Basé à Dakar, je relie les besoins applicatifs aux infrastructures qui les portent :
              automatisation CI/CD, conteneurisation, Infrastructure as Code et observabilité.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="https://www.cv.fr/d/7fjw9ESx1YVFpMS0Jr1Acj/view"
                target="_blank"
                rel="noopener noreferrer"
                className="button-primary"
              >
                <Download size={18} />
                Consulter mon CV
              </a>
              <a href="mailto:ousinfaye4@gmail.com" className="button-secondary">
                Écrire un e-mail
              </a>
            </div>
          </div>

          <div>
            <div className="glass-card rounded-[2rem] p-6 sm:p-9">
              <p className="text-lg leading-relaxed sm:text-xl" style={{ color: 'var(--text)' }}>
                Avec plus de <strong>4 ans d’expérience dans l’IT</strong>, j’ai commencé par le
                développement front-end, back-end puis full stack. Cette base me permet aujourd’hui
                de créer des chaînes de livraison réellement adaptées aux équipes produit.
              </p>
              <p className="mt-5 leading-relaxed" style={{ color: 'var(--muted)' }}>
                Je me suis spécialisé en DevOps et Cloud AWS : conteneurisation, automatisation,
                Infrastructure as Code et exploitation de plateformes scalables. J’aime rendre les
                systèmes complexes plus simples à déployer, comprendre et maintenir.
              </p>

              <div className="mt-7 grid gap-3 sm:grid-cols-3">
                {['Dakar, Sénégal', 'Français', 'Agile / Scrum'].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 rounded-xl border px-3 py-3 text-sm font-semibold"
                    style={{ borderColor: 'var(--line)', background: 'var(--accent-soft)' }}
                  >
                    <CheckCircle2 size={17} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              {expertise.map(({ icon: Icon, title, text }, index) => (
                <article
                  key={title}
                  className="interactive-card rounded-2xl border p-5"
                  style={{
                    borderColor: 'var(--line)',
                    background: 'var(--surface)',
                    transitionDelay: `${index * 90}ms`,
                  }}
                >
                  <div
                    className="grid h-11 w-11 place-items-center rounded-xl"
                    style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}
                  >
                    <Icon size={21} />
                  </div>
                  <h3 className="display-font mt-5 text-base font-extrabold">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
