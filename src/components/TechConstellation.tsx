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

type TechNode = {
  name: string;
  icon: IconType;
  color: string;
  left: string;
  top: string;
  delay: string;
  duration: string;
  size: 'small' | 'medium' | 'large';
  mobile?: boolean;
};

type NodeStyle = CSSProperties & {
  '--tech-color': string;
  '--tech-delay': string;
  '--tech-duration': string;
};

const technologies: TechNode[] = [
  {
    name: 'AWS',
    icon: FaAws,
    color: '#ff9900',
    left: '6%',
    top: '11%',
    delay: '-2s',
    duration: '8.5s',
    size: 'large',
    mobile: true,
  },
  {
    name: 'Docker',
    icon: SiDocker,
    color: '#2496ed',
    left: '45%',
    top: '10%',
    delay: '-5.2s',
    duration: '10s',
    size: 'medium',
  },
  {
    name: 'Kubernetes',
    icon: SiKubernetes,
    color: '#326ce5',
    left: '91%',
    top: '17%',
    delay: '-1.4s',
    duration: '9.2s',
    size: 'large',
    mobile: true,
  },
  {
    name: 'Terraform',
    icon: SiTerraform,
    color: '#844fba',
    left: '51%',
    top: '43%',
    delay: '-6.7s',
    duration: '11s',
    size: 'medium',
    mobile: true,
  },
  {
    name: 'Jenkins',
    icon: SiJenkins,
    color: '#d24939',
    left: '95%',
    top: '57%',
    delay: '-3.5s',
    duration: '9.8s',
    size: 'small',
  },
  {
    name: 'GitHub',
    icon: SiGithub,
    color: '#84958f',
    left: '4%',
    top: '70%',
    delay: '-7.4s',
    duration: '12s',
    size: 'medium',
    mobile: true,
  },
  {
    name: 'React',
    icon: SiReact,
    color: '#61dafb',
    left: '41%',
    top: '81%',
    delay: '-4.3s',
    duration: '8.8s',
    size: 'large',
    mobile: true,
  },
  {
    name: 'Laravel',
    icon: SiLaravel,
    color: '#ff2d20',
    left: '83%',
    top: '88%',
    delay: '-8.1s',
    duration: '10.6s',
    size: 'medium',
  },
  {
    name: 'Ansible',
    icon: SiAnsible,
    color: '#ee0000',
    left: '63%',
    top: '68%',
    delay: '-3.1s',
    duration: '9.6s',
    size: 'small',
  },
  {
    name: 'PostgreSQL',
    icon: SiPostgresql,
    color: '#4169e1',
    left: '25%',
    top: '92%',
    delay: '-6s',
    duration: '11.4s',
    size: 'small',
  },
];

export default function TechConstellation() {
  return (
    <div className="tech-constellation" aria-hidden="true">
      <div className="tech-aura tech-aura--one" />
      <div className="tech-aura tech-aura--two" />

      <svg
        className="tech-routes"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        fill="none"
      >
        <path d="M-40 650C190 430 330 770 540 550C750 330 860 130 1110 250C1260 322 1325 215 1480 72" />
        <path d="M90 80C340 210 440 100 610 268C795 450 990 370 1160 540C1265 645 1350 674 1485 628" />
        <path d="M180 920C280 670 515 765 670 640C830 510 1000 755 1180 610C1300 515 1370 420 1480 455" />
      </svg>

      <div className="tech-orbit tech-orbit--outer">
        <span className="tech-satellite" />
      </div>
      <div className="tech-orbit tech-orbit--inner">
        <span className="tech-satellite" />
      </div>

      {technologies.map((technology) => {
        const Icon = technology.icon;
        const style: NodeStyle = {
          left: technology.left,
          top: technology.top,
          '--tech-color': technology.color,
          '--tech-delay': technology.delay,
          '--tech-duration': technology.duration,
        };

        return (
          <div
            key={technology.name}
            className={`tech-node tech-node--${technology.size} ${
              technology.mobile ? 'tech-node--mobile' : 'tech-node--desktop'
            }`}
            data-tech={technology.name}
            style={style}
          >
            <span className="tech-node__pulse" />
            <span className="tech-node__core">
              <Icon />
            </span>
            <span className="tech-node__name">{technology.name}</span>
          </div>
        );
      })}

      <div className="tech-signal tech-signal--one">
        <span />
        <span />
        <span />
      </div>
      <div className="tech-signal tech-signal--two">
        <span />
        <span />
        <span />
      </div>
    </div>
  );
}
