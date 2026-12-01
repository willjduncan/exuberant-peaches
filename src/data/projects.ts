const base = import.meta.env.BASE_URL;

export interface Project {
  name: string;
  tagline: string;
  description: string;
  highlights: string[];
  stack: string[];
  image: string;
  imageAlt: string;
  repoUrl?: string;
  /** Leave undefined while a demo is offline; the card shows a "demo returning" badge. */
  liveUrl?: string;
  note?: string;
}

export const featured = {
  name: 'House Rounds',
  tagline: 'Home-maintenance subscription platform',
  role: 'Full-Stack Developer · May 2025 – Present',
  summary:
    'House Rounds sends trained home stewards on scheduled visits to inspect a home and track its repairs, and homeowners follow along from their phones. I’m part of the small engineering team building the platform.',
  apps: [
    {
      name: 'Steward app',
      detail:
        'Tablet-first inspection tool: spaces, fixtures, appliances, checklists, photo gallery, and punch lists.',
    },
    {
      name: 'Homeowner portal',
      detail:
        'Mobile-first view of a home, upcoming visits, open issues, and visit reports with photos.',
    },
    {
      name: 'Sign-up flow',
      detail: 'Account, identity, and home onboarding for new subscribers.',
    },
  ],
  myWork: [
    'Delivered the homeowner portal and sign-up app end to end: customer accounts and identity, a dedicated backend-for-frontend API, and the mobile-first UI.',
    'Built core inspector features (spaces, fixtures, appliances, photo gallery, punch lists) and shared web components tested with Vitest and documented in Storybook.',
    'Work in an AI-assisted workflow with shared agent rules and custom skills for implementation, refactoring, and PR review.',
  ],
  engineering: [
    {
      title: 'Domain services + BFFs',
      detail:
        'Separate .NET services for identity, properties, fieldwork, and inspections, each with its own database. Every app talks to its own backend-for-frontend API.',
    },
    {
      title: 'Build once, promote everywhere',
      detail:
        'Azure DevOps pipelines build only what changed, then promote the same artifact through dev, QA, and production with EF Core migration bundles.',
    },
    {
      title: 'Component-driven frontend',
      detail:
        'A TypeScript monorepo of Lit web components with Redux Toolkit, light and dark themes, automated accessibility checks, and a Storybook preview on every PR.',
    },
    {
      title: 'Decisions on record',
      detail:
        'Architecture decision records document the major calls, from Lit over React to the service boundaries and the auth provider.',
    },
  ],
  stack: [
    'C#',
    '.NET',
    'EF Core',
    'Azure SQL',
    'Azure Blob Storage',
    'Azure Static Web Apps',
    'Azure Container Apps',
    'Azure DevOps',
    'TypeScript',
    'Lit',
    'Redux Toolkit',
    'Vitest',
    'Storybook',
    'xUnit',
  ],
  note: 'Private codebase. Architecture shown at a high level.',
};

export const projects: Project[] = [
  {
    name: 'National Park Picker',
    tagline: 'Plan a trip to any U.S. National Park',
    description:
      'A team project that pulls live data from the National Park Service and a weather API, so you can explore any park’s photos, activities, tours, alerts, and forecast in one place.',
    highlights: [
      'Search with autocomplete across every park code',
      'Parallel fetches render each section independently as it loads',
      'Save and rank parks by priority, with favorites on the home screen',
    ],
    stack: ['JavaScript', 'HTML', 'CSS', 'Materialize', 'NPS API', 'OpenWeather API'],
    image: `${base}img/park-planner.jpg`,
    imageAlt: 'Mountain valley in Glacier National Park',
    repoUrl: 'https://github.com/joshuad1590/national-park-picker',
    liveUrl: 'https://joshuad1590.github.io/national-park-picker/',
  },
  {
    name: 'Hidden Gems',
    tagline: 'Discover places the crowds haven’t found',
    description:
      'A full-stack community site for sharing lesser-known destinations (under 100,000 visitors a year). Users post gems with photos and locations, then like, comment on, and search them.',
    highlights: [
      'Session-based auth with bcrypt-hashed passwords',
      'RESTful Express API with a Sequelize/MySQL data model',
      'Dashboard for creating, editing, and deleting your own gems',
    ],
    stack: ['Node.js', 'Express', 'MySQL', 'Sequelize', 'Handlebars', 'Mapbox'],
    image: `${base}img/hidden-gems.jpg`,
    imageAlt: 'Traveler reading a map on an empty country road',
    repoUrl: 'https://github.com/willjduncan/Hidden-Gems',
  },
];
