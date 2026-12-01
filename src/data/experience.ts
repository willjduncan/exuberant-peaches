export interface Stat {
  value: string;
  label: string;
}

export interface Job {
  company: string;
  title: string;
  location: string;
  dates: string;
  stats?: Stat[];
  bullets: string[];
  tags: string[];
}

export const jobs: Job[] = [
  {
    company: 'Armstrong Transport Group',
    title: 'Software Developer',
    location: 'Charlotte, NC',
    dates: 'Jan 2023 – Present',
    stats: [
      { value: '4% → 14%', label: 'LTL share of total loads' },
      { value: '~3,000', label: 'LTL loads per week, up from <250' },
      { value: '2% → 90%+', label: 'LTL load tracking coverage' },
      { value: 'up to 70%', label: 'faster backend response times' },
    ],
    bullets: [
      'Connected our LTL quoting and tracking to more than a dozen third-party platforms, and built the API’s token-based authentication and rate limiting.',
      'Mentor 3 developers through code reviews and one-on-one pair programming, approve code for senior engineers, and own features end to end, from writing tickets and design through implementation.',
      'Led a redesign of 30+ database tables and migrated users to the new schema. As part of it I created a new database repository, introduced trunk-based branching, and cut backend response times by up to 70%.',
      'Raised LTL load tracking from 2% to over 90% by integrating with a third party and building a robust mechanism for handling changes in tracking numbers.',
      'Onboarded 30+ freight carriers and implemented Customer Specific Pricing, which drove a 27% increase in agents using LTL and a 32% increase in new agents.',
    ],
    tags: ['C#', '.NET', 'SQL', 'REST APIs', 'Datadog'],
  },
  {
    company: 'House Rounds',
    title: 'Full-Stack Developer',
    location: 'Startup',
    dates: 'May 2025 – Present',
    bullets: [
      'Building a home-maintenance subscription platform with a small team on .NET, EF Core, Azure SQL, and Lit/TypeScript web components, deployed via Azure Static Web Apps, Container Apps, and Azure DevOps pipelines.',
      'Delivered the homeowner portal and sign-up app end to end: customer accounts and identity, a dedicated backend-for-frontend API, and a mobile-first UI.',
      'Built core features of the inspector app (spaces, fixtures, appliances, photo gallery, punch lists) and shared UI components tested with Vitest and documented in Storybook.',
      'Work in an AI-assisted workflow with shared agent rules and custom skills for implementation, refactoring, and PR review.',
    ],
    tags: ['.NET', 'EF Core', 'Azure', 'TypeScript', 'Lit', 'Storybook'],
  },
];

export const education = [
  {
    school: 'Wiley Edge',
    credential: 'Java Developer Training Program',
    detail: 'Oct – Dec 2022 · Java, Spring Boot, SQL, React',
  },
  {
    school: 'UNC Charlotte',
    credential: 'Full Stack Coding Bootcamp',
    detail: 'Jan – Jul 2022 · 96% average',
  },
  {
    school: 'UNC Chapel Hill',
    credential: 'B.A. in Economics',
    detail: 'May 2018 · 3.82 GPA · Phi Beta Kappa, Carolina Scholar, Honors Carolina, Dean’s List',
  },
];
