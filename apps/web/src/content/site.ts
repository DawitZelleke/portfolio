/**
 * Static site content — the single source for copy that lives in code.
 * Jobs, skills, education and leadership repeat the resume word for word in
 * their facts: change one, change the other.
 */
export const site = {
  brand: 'Dawit Zelleke',
  name: 'Dawit Zelleke',
  role: 'Full-stack developer',
  tagline:
    'I built and launched 13thmonth.ca, a live Ethiopian calendar, with C#, .NET, React and TypeScript.',
  availability: 'Available January 2027',
  location: 'Ottawa, ON',
  email: 'dawit.zelleke13@gmail.com',
  github: 'https://github.com/DawitZelleke',
  linkedin: 'https://linkedin.com/in/DawitZelleke13',
  /** The PDF in apps/web/public. Set it to null to hide the resume buttons. */
  resumePath: '/Dawit_Zelleke_Resume.pdf' as string | null,
  meta: {
    title: 'Dawit Zelleke — Full-stack developer, Ottawa',
    description:
      'Full-stack developer in Ottawa: C#, .NET, React and TypeScript. Built and launched 13thmonth.ca. Available January 2027.',
  },
} as const;

export const navSections = [
  { id: 'top', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const;

export const skills = [
  {
    group: 'Languages',
    items: ['C#', 'TypeScript', 'JavaScript', 'SQL', 'PHP', 'HTML', 'CSS'],
  },
  {
    group: 'Frameworks',
    items: ['.NET', 'ASP.NET Core', 'Entity Framework Core', 'React', 'Laravel', 'Node.js'],
  },
  {
    group: 'Tools',
    items: ['Git', 'Docker', 'GitHub Actions (CI/CD)', 'Linux', 'xUnit', 'Vitest'],
  },
  {
    group: 'Databases and security',
    items: ['PostgreSQL', 'SQLite', 'OWASP practices'],
  },
] as const;

export type Role = {
  org: string;
  role: string;
  span: string;
  points: readonly string[];
};

export const experience: readonly Role[] = [
  {
    org: 'The Home Depot Canada',
    role: 'Flooring Associate',
    span: 'March 2025 – Present',
    points: [
      'Advise flooring customers and troubleshoot store systems, including POS terminals, scanners and printers.',
    ],
  },
  {
    org: 'Best Buy Canada',
    role: 'Seasonal Appliance Advisor',
    span: 'October 2023 – January 2024',
    points: [
      'Advised customers on home appliances through the holiday season on a three-month contract.',
    ],
  },
  {
    org: 'Azawent Seniors Association',
    role: 'Delivery Driver and Workshop Assistant',
    span: 'September 2022 – February 2023',
    points: [
      'Delivered food to seniors at retirement homes and apartments across Ottawa in a government-funded program.',
      'Helped 10–12 seniors one-on-one with phones, tablets and apps in weekly workshops with the lead instructor.',
    ],
  },
  {
    org: 'McDonald’s Canada',
    role: 'Crew Trainer',
    span: '2017 – 2022',
    points: [
      'Promoted from crew member to crew trainer in 2019, trained 3–5 new hires and handled customer complaints.',
    ],
  },
];

export const leadership: readonly Role[] = [
  {
    org: 'Mindtrust',
    role: 'Emerging Leader',
    span: 'May 2026 – December 2026',
    points: [
      'Completed the five-week Ascend cohort and the ten-week Apex pilot, an advanced track reserved for alumni.',
    ],
  },
  {
    org: '211 Kiwanis Air Cadet Squadron',
    role: 'Sergeant',
    span: '2013 – 2018',
    points: [
      'Rose through the ranks to Sergeant across five years of disciplined service, beginning at age 12.',
    ],
  },
];

export const education = [
  {
    school: 'Algonquin College',
    program: 'Diploma, Web Development and Internet Applications',
    span: 'December 2026',
  },
] as const;
