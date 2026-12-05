import { memo } from 'react';
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiHtml5,
  SiCss,
  SiNodedotjs,
  SiOpenapiinitiative,
  SiFigma,
  SiGit,
  SiGithub,
  SiVscodium,
  SiNpm,
  SiVercel,
} from 'react-icons/si';
import type { IconType } from 'react-icons';
import { motion } from 'framer-motion';

const iconMap: Record<string, IconType> = {
  react: SiReact,
  nextjs: SiNextdotjs,
  typescript: SiTypescript,
  tailwindcss: SiTailwindcss,
  html5: SiHtml5,
  css3: SiCss,
  nodedotjs: SiNodedotjs,
  openapiinitiative: SiOpenapiinitiative,
  figma: SiFigma,
  git: SiGit,
  github: SiGithub,
  visualstudiocode: SiVscodium,
  npm: SiNpm,
  vercel: SiVercel,
};

interface SkillTagProps {
  name: string;
  icon: string;
  index: number;
  inView: boolean;
}

function SkillTag({ name, icon, index, inView }: SkillTagProps) {
  const Icon = iconMap[icon];

  return (
    <motion.span
      className={`skill-tag ${inView ? 'skill-tag--float' : ''}`}
      style={{
        animationDuration: `${5 + (index % 3)}s`,
        animationDelay: `${index * 0.14}s`,
      }}
      initial={{ opacity: 0, y: 14 }}
      animate={inView ? { opacity: 1, y: 0 } : undefined}
      transition={{ delay: index * 0.04, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      {Icon && <Icon className="skill-tag-icon" aria-hidden="true" />}
      <span>{name}</span>
    </motion.span>
  );
}

export default memo(SkillTag);
