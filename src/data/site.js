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


export const STACK = {
  eyebrow: '— Stack',
  before: 'The stack, ',
  accent: 'in my hands',
  after: '.',
  // tone: navy | blue | light      size: xl | lg | md | sm
  items: [
    { label: 'React', tone: 'navy', size: 'xl' },
    { label: 'Node.js', tone: 'blue', size: 'md' },
    { label: 'Express', tone: 'light', size: 'md' },
    { label: 'C++', tone: 'light', size: 'sm' },
    { label: 'MongoDB', tone: 'navy', size: 'lg' },
    { label: 'Docker', tone: 'blue', size: 'sm' },
    { label: 'JavaScript', tone: 'light', size: 'xl' },
    { label: 'Gemini API', tone: 'navy', size: 'md' },
    { label: 'Pinecone', tone: 'blue', size: 'lg' },
    { label: 'Git', tone: 'light', size: 'sm' },
  ],
}

export const PROJECTS_SECTION = { eyebrow: '— Selected projects' }

export const PROJECTS = [
  {
    id: 'rag',
    category: '01 · GenAI',
    titleBefore: 'PDF ',
    accent: 'RAG',
    titleAfter: ' Pipeline',
    description:
      'Upload a PDF and ask questions in plain language. Answers are retrieved from embeddings in Pinecone and written by Gemini.',
    tags: ['Node.js', 'Gemini API', 'Pinecone', 'Vercel'],
    mock: {
      type: 'chat',
      messages: [
        { role: 'q', text: 'What are the key deadlines in this document?' },
        { role: 'a', text: 'Based on page 4, the submission closes on the 24th, with reviews starting the week after.' },
        { role: 'q', text: 'Summarise section 2.' },
      ],
    },
  },
  {
    id: 'dsa-tutor',
    category: '02 · GenAI',
    titleBefore: 'DSA ',
    accent: 'Tutor',
    titleAfter: '',
    description: 'An AI-powered learning platform for DSA, built with HTML, CSS, JavaScript and the Gemini API.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Gemini API'],
    mock: {
      type: 'chat',
      messages: [
        { role: 'q', text: 'Explain binary search with an example.' },
        { role: 'a', text: 'Each step halves the sorted range, so it takes O(log n). Look for 7 in [1, 3, 5, 7, 9]: check the middle, then discard half.' },
        { role: 'q', text: 'Now the edge cases.' },
      ],
    },
  },
  {
    id: 'rate-limiter',
    category: '03 · Systems + ML',
    titleBefore: 'Adaptive Rate ',
    accent: 'Limiter',
    titleAfter: '',
    description: 'An AI-driven API rate limiter that adjusts limits to traffic patterns. Built as a team of three.',
    tags: ['Spring Boot', 'Redis', 'Python ML'],
    mock: { type: 'bars', values: [40, 62, 48, 80, 66, 92, 74, 58] },
  },
]

export const CONTACT = {
  before: 'Have an idea?',
  lineTwoBefore: "Let's build it ",
  accent: 'calmly.',
  cta: 'Say hello',
  email: 'prachiverma0044@gmail.com',
  links: [
    { label: 'GitHub', href: 'https://github.com/Prachiverma44' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/prachi-verma-sde' },
    { label: 'Instagram', href: 'https://instagram.com/engineer_prachi_verma' },
  ],
}