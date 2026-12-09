import { socialLinks } from './content';

// Set this to the personal Instagram profile URL to switch the entire social stop.
export const instagramProfileUrl: string = 'https://www.instagram.com/ramuuuu_kachhee/';
const linkedin = socialLinks.find((link) => link.id === 'linkedin')!;
export const social = instagramProfileUrl
  ? {
      label: 'Instagram',
      preview: 'Find my profile',
      url: instagramProfileUrl,
      handle: '@' + new URL(instagramProfileUrl).pathname.split('/').filter(Boolean)[0],
    }
  : { ...linkedin, preview: 'Connect with me' };

export const stops = [
  { id: 'about', dock: [140, 108], label: 'About Me', preview: 'Meet the developer' },
  { id: 'education', dock: [363, 157], label: 'Education', preview: 'From Satna to Bhopal' },
  { id: 'skills', dock: [180, 248], label: 'Skills', preview: 'Tools I build with' },
  { id: 'projects', dock: [365, 330], label: 'Projects', preview: 'Explore three builds' },
  { id: 'social', dock: [140, 407], label: social.label, preview: social.preview },
  { id: 'contact', dock: [342, 478], label: 'Contact', preview: 'Get in touch' },
] as const;
