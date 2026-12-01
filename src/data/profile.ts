const base = import.meta.env.BASE_URL;

export const profile = {
  name: 'Will J. Duncan',
  role: 'Full-Stack Developer',
  stack: ['C# / .NET', 'TypeScript', 'SQL', 'Azure'],
  location: 'Charlotte, NC',
  summary:
    'Four-plus years building logistics APIs, partner integrations, and web apps. I take features from database design all the way to production.',
  photo: `${base}img/headshot.jpg`,
  resume: `${base}resume.pdf`,
  links: {
    email: 'mailto:willdunc12@gmail.com',
    emailLabel: 'willdunc12@gmail.com',
    github: 'https://github.com/willjduncan',
    linkedin: 'https://linkedin.com/in/will-j-duncan',
    author: 'https://www.willduncanauthor.com',
  },
};

export const about = {
  paragraphs: [
    "I took a roundabout path to software. I studied economics at UNC Chapel Hill's Honors College, and over the years I've found myself working in Uganda, Cambodia, and London. Eventually I found my way to code through UNC Charlotte's full-stack bootcamp, and I haven't stopped building since.",
    "At Armstrong Transport Group I work across our LTL (less-than-truckload) platform, four repos spanning frontend, backend, and database: carrier and customer integrations, partner-facing quoting and tracking APIs, and the schema underneath them. Alongside that, I'm part of a small team building House Rounds, a home-maintenance startup running on .NET and Azure. My economics background shows up in the work: I like features I can measure.",
  ],
  beyondCode: [
    { title: 'Eagle Scout', detail: 'Earned the rank through the Boy Scouts of America.' },
    {
      title: 'A year in New Zealand',
      detail: 'Highlights included spotting a wild kiwi and a takahē.',
    },
    {
      title: 'Published novelist',
      detail: 'Wrote and published Specks of Dust.',
      href: 'https://www.willduncanauthor.com',
    },
  ],
};
