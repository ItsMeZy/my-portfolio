export interface Project {
  format: 'Web' | 'Desktop' | 'Research'
  category: string
  title: string
  description: string
  stack?: string[]
  repository?: string
  feature?: 'photo-cull' | 'smart-pantry'
}

export const profile = {
  name: 'Zyril Errol Gatchalian',
  location: 'Como, Italy · Working in Switzerland',
  timeZone: 'Europe/Rome',
  email: 'zegerrol@gmail.com',
  linkedin: 'https://www.linkedin.com/in/zyril-errol-gatchalian-146473295/',
}

export const experience = {
  company: 'Zucchetti / TCPOS',
  role: 'Junior Software Developer',
  periods: [
    { type: 'Full-time', start: '2023-06', startLabel: 'Jun 2023', end: null, endLabel: 'Present' },
    { type: 'Part-time', start: '2019-09', startLabel: 'Sep 2019', end: '2023-06', endLabel: 'Jun 2023' },
  ],
}

export const education = {
  institution: 'SUPSI',
  fullName: 'University of Applied Sciences and Arts of Southern Switzerland',
  field: 'Computer Engineering',
  masterPeriod: 'Sep 2019 – Sep 2023',
  bachelorPeriod: 'Sep 2016 – Sep 2019',
  thesis: 'A blockchain-based training management system.',
  source: 'https://www.fuzzbug.com/teaching.php',
}

export const certification = {
  name: 'ASP.NET Core in .NET 6: Dependency Injection',
  issuer: 'LinkedIn',
  date: '2023-11',
  dateLabel: 'Nov 2023',
}

export const skills = [
  { title: 'Backend & desktop', tools: ['C#', '.NET Framework 4.7.2', '.NET 6 / 8 / 10', 'ASP.NET Core', 'DevExpress WinForms & XtraReports', 'AutoMapper', 'Autofac', 'OpenIddict', 'Serilog'] },
  { title: 'Frontend', tools: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'] },
  { title: 'Data', tools: ['SQL Server', 'Oracle SQL', 'PostgreSQL', 'Redis'] },
  { title: 'Testing & delivery', tools: ['xUnit v3', 'NSubstitute', 'Docker', 'Podman', 'WSL2', 'Nginx', 'Keycloak', 'Git', 'Azure DevOps', 'GitHub', 'Vercel'] },
]

export const projects: Project[] = [
  {
    format: 'Desktop',
    category: 'Windows desktop for photographers',
    title: 'Photo Cull',
    description: 'I built Photo Cull to spend less time sorting RAW shoots. It groups similar frames, scores sharpness and exposure, and saves my picks locally without altering the originals.',
    stack: ['Tauri v2', 'Rust', 'Python', 'React', 'TypeScript', 'Tailwind CSS'],
    repository: 'https://github.com/ItsMeZy/photo-cull',
    feature: 'photo-cull',
  },
  {
    format: 'Web',
    category: 'Self-hosted web and Android app',
    title: 'Smart Pantry',
    description: 'I wanted a better answer to “what can I cook before this goes bad?” Smart Pantry checks expiry dates and suggests meals based on what’s on hand, how much time I have, and my nutrition goals.',
    stack: ['ASP.NET Core 8', 'PostgreSQL', 'React', 'TypeScript', 'Kotlin', 'Semantic Kernel', 'Docker'],
    feature: 'smart-pantry',
  },
  {
    format: 'Web',
    category: 'Personal automation',
    title: 'Expense Tracking Dashboard',
    description: 'A personal dashboard that turns monthly PDF bank statements into structured expense records for review.',
    stack: ['Google Apps Script', 'Google Drive', 'HTML', 'JSON'],
  },
  {
    format: 'Web',
    category: 'Progressive web app',
    title: 'Audio Player',
    description: 'A browser audio player with a live frequency visualizer. It uses the Web Audio API to analyze playback and a Web Worker to draw the visualization off the main thread.',
    stack: ['JavaScript', 'Web Audio API', 'Web Workers'],
    repository: 'https://github.com/ItsMeZy/PWA_audioplayer',
  },
  {
    format: 'Research',
    category: 'University project',
    title: 'Recommender System',
    description: 'A C# project that explores recommendations from transaction history using collaborative filtering and Apriori association rules.',
    stack: ['C#', '.NET', 'Accord.NET'],
    repository: 'https://github.com/ItsMeZy/RecommenderSystem',
  },
  {
    format: 'Web',
    category: 'Frontend',
    title: 'Personal Portfolio',
    description: 'My portfolio, built with React and TypeScript. It includes a filterable project gallery, animated navigation, and a saved color theme.',
    stack: ['React', 'TypeScript', 'Framer Motion'],
    repository: 'https://github.com/ItsMeZy/my-portfolio',
  },
]
