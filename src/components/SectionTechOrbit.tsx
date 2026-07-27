import type { CSSProperties } from 'react';
import type { IconType } from 'react-icons';
import { FaAws } from 'react-icons/fa';
import {
  SiAnsible,
  SiDocker,
  SiGithub,
  SiJenkins,
  SiKubernetes,
  SiLaravel,
  SiPostgresql,
  SiReact,
  SiTerraform,
} from 'react-icons/si';

type OrbitVariant = 'about' | 'projects' | 'journey' | 'skills' | 'contact';

type OrbitTechnology = {
  name: string;
  icon: IconType;
  color: string;
};

type OrbitStyle = CSSProperties & {
  '--orbit-color': string;
};

const presets: Record<OrbitVariant, OrbitTechnology[]> = {
  about: [
    { name: 'AWS', icon: FaAws, color: '#ff9900' },
    { name: 'Docker', icon: SiDocker, color: '#2496ed' },
    { name: 'Terraform', icon: SiTerraform, color: '#844fba' },
  ],
  projects: [
    { name: 'React', icon: SiReact, color: '#61dafb' },
    { name: 'Laravel', icon: SiLaravel, color: '#ff2d20' },
    { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169e1' },
  ],
  journey: [
    { name: 'GitHub', icon: SiGithub, color: '#879892' },
    { name: 'Jenkins', icon: SiJenkins, color: '#d24939' },
    { name: 'Kubernetes', icon: SiKubernetes, color: '#326ce5' },
  ],
  skills: [
    { name: 'Ansible', icon: SiAnsible, color: '#ee0000' },
    { name: 'Docker', icon: SiDocker, color: '#2496ed' },
    { name: 'Terraform', icon: SiTerraform, color: '#844fba' },
  ],
  contact: [
    { name: 'AWS', icon: FaAws, color: '#ff9900' },
    { name: 'GitHub', icon: SiGithub, color: '#879892' },
    { name: 'React', icon: SiReact, color: '#61dafb' },
  ],
};

const orbitLabels: Record<OrbitVariant, string> = {
  about: 'cloud',
  projects: 'build',
  journey: 'deliver',
  skills: 'automate',
  contact: 'connect',
};

interface SectionTechOrbitProps {
  variant: OrbitVariant;
  side?: 'left' | 'right';
  index: string;
}

export default function SectionTechOrbit({
  variant,
  side = 'right',
  index,
}: SectionTechOrbitProps) {
  return (
    <div className={`section-tech-orbit section-tech-orbit--${side}`} aria-hidden="true">
      <div className="section-tech-orbit__system">
        <div className="section-tech-orbit__aura" />
        <div className="section-tech-orbit__ring section-tech-orbit__ring--outer">
          <span className="section-tech-orbit__comet" />
        </div>
        <div className="section-tech-orbit__ring section-tech-orbit__ring--inner" />

        <div className="section-tech-orbit__center">
          <span>{index}</span>
          <small>{orbitLabels[variant]}</small>
        </div>

        {presets[variant].map((technology, itemIndex) => {
          const Icon = technology.icon;
          const style: OrbitStyle = { '--orbit-color': technology.color };

          return (
            <div
              key={technology.name}
              className={`section-tech-orbit__node section-tech-orbit__node--${itemIndex + 1}`}
              style={style}
            >
              <span className="section-tech-orbit__icon">
                <Icon />
              </span>
              <span className="section-tech-orbit__name">{technology.name}</span>
            </div>
          );
        })}
      </div>

      <svg
        className="section-tech-orbit__route"
        viewBox="0 0 800 300"
        preserveAspectRatio="none"
        fill="none"
      >
        <path d="M-20 248C150 62 315 328 494 123C601 -1 694 42 824 12" />
      </svg>
    </div>
  );
}
