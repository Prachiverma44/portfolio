// All text content lives here, so components stay purely presentational.

export const SITE = {
  name: 'Prachi Verma',
  shortName: 'prachi',
}

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Stack', href: '#stack' },
  { label: 'Projects', href: '#work' },
  { label: 'Contact', href: '#contact' },
]

export const HERO = {
  titleLine: 'Full-stack &',
  titleAccent: 'AI Developer',
  status: 'Open to SDE roles · 2027',
  intro:
    'I build calm, useful web apps and AI products, from the database to the last pixel. Final-year CSE student aiming for Software Development Engineer roles, and a DSA & System Design educator.',
}

export const HERO_CARDS = [
  { id: 'rag', title: 'PDF RAG Pipeline', tag: 'Node · Gemini', variant: 'light', position: 'topLeft', depth: 14 },
  { id: 'dsa-tutor', title: 'DSA Tutor', tag: 'Gemini · JS', variant: 'blue', position: 'midLeft', depth: 26 },
  { id: 'rate-limiter', title: 'Adaptive Rate Limiter', tag: 'Spring · Redis', variant: 'red', position: 'topRight', depth: 20 },
  { id: 'content', title: 'DSA & System Design', tag: 'Instagram · YouTube', variant: 'dark', position: 'midRight', depth: 12 },
]

export const HERO_CHIPS = [
  { id: 'chipReact', label: 'React' },
  { id: 'chipGenai', label: 'GenAI' },
  { id: 'chipLeetcode', label: '290+ LeetCode' },
]


export const WHY = {
  eyebrow: '— Why me',
  headline: ['Code that', 'earns real', 'results'],
  body: 'Every project gets careful thinking, clean execution and a steady focus on the people using it.',
  signature: 'Prachi',
}

export const WHY_STATS = [
  { id: 'cgpa', value: 8.45, decimals: 2, suffix: '', label: 'CGPA in B.Tech CSE', position: 'left' },
  { id: 'leetcode', value: 290, decimals: 0, suffix: '+', label: 'LeetCode problems solved', position: 'right' },
  { id: 'projects', value: 3, decimals: 0, suffix: '+', label: 'Full-stack & GenAI projects', position: 'bottom' },
]

export const ABOUT = {
  eyebrow: '— About me',
  before: "I'm Prachi, a full-stack developer turning ideas into ",
  highlight: 'calm, useful',
  after: ' products, from the database to the last pixel.',
  body: 'I enjoy the whole stack: clean interfaces in React, solid APIs in Node, and GenAI features that make sense. I also teach DSA and System Design on Instagram and YouTube.',
  timeline: ['B.Tech CSE · RKGIT, Ghaziabad', 'Graduating 2027'],
}