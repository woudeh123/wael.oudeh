// -----------------------------------------------------------------------------
// Portfolio content — single source of truth.
// Edit this file to update copy, experiences, projects, certifications, etc.
// -----------------------------------------------------------------------------

export interface Experience {
  company: string;
  role: string;
  client?: string;
  location: string;
  period: string;
  current?: boolean;
  bullets: string[];
  stack?: string[];
}

export interface Project {
  name: string;
  tagline: string;
  description: string;
  url?: string;
  stack: string[];
  featured?: boolean;
}

export interface Certification {
  name: string;
  issuer: string;
  verificationUrl?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface LanguageEntry {
  language: string;
  level: string;
}

export interface FunFact {
  text: string;
}

export interface EducationEntry {
  qualification: string;
  institution: string;
  period: string;
}

export const profile = {
  name: 'Wael Oudeh',
  title: 'Cloud, AI & Digital Solutions',
  location: 'Düsseldorf, North Rhine-Westphalia, Germany',
  email: 'wael.oudeh98@gmail.com',
  phone: '+49 176 70713556',
  linkedin: 'https://www.linkedin.com/in/wael-oudeh-401b48207/',
  github: 'https://github.com/woudeh123',
  githubHandle: 'woudeh123',
  website: 'https://wael.oudehonline.com',
  cvPath: 'cv/wael-oudeh-cv.pdf',
  tagline: 'AI · Websites · Online Shops · SaaS · Cloud',
} as const;

export const about = {
  headline:
    'I turn ideas and everyday business problems into useful digital products.',
  paragraphs: [
    'I help businesses create professional AI videos from their own images, build AI receptionists that answer customers automatically, and launch websites that look credible and convert visitors into enquiries.',
    'From online shops to SaaS products, I connect a clear customer experience with dependable cloud infrastructure, automation, and integrations behind the scenes.',
    'Tell me what is slowing your business down or what you want to launch. I will help shape it into a focused, working solution.',
  ],
} as const;

export const experiences: Experience[] = [
  {
    company: 'Capgemini',
    role: 'Cloud DevOps Engineer',
    client: 'Bayer',
    location: 'Düsseldorf, Germany',
    period: 'Feb 2025 – Present',
    current: true,
    bullets: [
      'Cloud DevOps engineering across a large-scale AWS landscape supporting 4,000+ AWS accounts.',
      'Centralized AWS account administration, provisioning, and onboarding at enterprise scale.',
      'Building and maintaining CI/CD pipelines that automate cloud operations end-to-end.',
      'Automating cloud processes and integrating additional platforms with the central AWS environment.',
      'Driving infrastructure automation and continuous process optimization across teams.',
      'Collaborating closely with cross-functional engineering and platform teams.',
    ],
    stack: ['AWS', 'CI/CD', 'Automation', 'Infrastructure as Code', 'Python', 'Bash'],
  },
  {
    company: 'Yareto GmbH',
    role: 'Apprenticeship — Application Development',
    location: 'Neuss, Germany',
    period: 'Aug 2021 – Jul 2024',
    bullets: [
      'Full-stack application development with Python, Flask, SQLAlchemy, and PostgreSQL.',
      'Designed and maintained REST APIs, data models, and integration layers.',
      'Built ETL processes, data pipelines, and data warehouse workflows on Google Cloud Platform.',
      'Delivered software in agile teams using Scrum and Kanban, working closely with cross-functional stakeholders.',
      'Contributed to CI/CD, containerization with Docker/Kubernetes, and automated testing (Pytest, JUnit, PgTap).',
    ],
    stack: [
      'Python', 'Java', 'JavaScript', 'Flask', 'SQLAlchemy',
      'PostgreSQL', 'Docker', 'Kubernetes', 'Jenkins', 'GCP',
      'Apache Airflow', 'Power BI', 'Jira',
    ],
  },
  {
    company: 'ZAKK Zentrum Aktionen',
    role: 'Coordinator',
    location: 'Düsseldorf, Germany',
    period: 'Feb 2020 – Jul 2021',
    bullets: [
      'Coordinated events, youth and community projects, and stakeholder communication.',
      'Provided first-level IT support and hardware implementation.',
      'Designed logos and posters for community campaigns.',
    ],
  },
  {
    company: 'VERO MODA',
    role: 'Salesperson',
    location: 'Jeddah, Saudi Arabia',
    period: 'Apr 2014 – Jul 2015',
    bullets: [
      'Customer acquisition, sales, and long-term relationship building in a fast-paced retail environment.',
      'Developed strong communication skills in a multicultural professional setting.',
    ],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: 'Core capabilities',
    items: [
      'AI Solutions',
      'Websites & Web Applications',
      'AI Video Generation',
      'Online Shops & SaaS Products',
      'Business Automation',
      'Cloud Solutions with AWS',
      'Infrastructure as Code',
      'CI/CD & DevOps',
      'API Development & Integration',
      'Database Design & Data Management',
      'Data Processing & Pipelines',
      'Web Testing & Quality Assurance',
      'Security-Focused Solutions',
      'GitHub & Collaborative Development',
      'Software Development',
    ],
  },
];

export const certifications: Certification[] = [
  { name: 'AWS Certified Developer — Associate',           issuer: 'Amazon Web Services' },
  { name: 'AWS Certified Solutions Architect — Associate', issuer: 'Amazon Web Services' },
  { name: 'AWS Certified Cloud Practitioner',              issuer: 'Amazon Web Services' },
  { name: 'GitHub Foundations',                            issuer: 'GitHub' },
  { name: 'GitHub Actions',                                issuer: 'GitHub' },
  { name: 'GitHub Copilot',                                issuer: 'GitHub' },
  { name: 'GitHub Administration',                         issuer: 'GitHub' },
];

export const projects: Project[] = [
  {
    name: 'Yazan Shop',
    tagline: 'Full-stack serverless e-commerce platform on AWS',
    description:
      'A production e-commerce platform for laptops, built on AWS serverless with Angular on the frontend, Python Lambdas on the backend, and end-to-end IaC deployment via SAM. Uses Cognito for auth, DynamoDB for data, and CloudFront/S3 for global delivery.',
    url: 'https://shop.oudehonline.com/products',
    stack: [
      'Angular', 'Python', 'AWS Lambda', 'DynamoDB', 'Cognito',
      'API Gateway', 'CloudFront', 'S3', 'Route 53', 'AWS WAF',
      'AWS Shield', 'AWS SAM', 'Step Functions', 'PayPal',
    ],
    featured: true,
  },
  {
    name: 'Portfolio Website',
    tagline: 'This site — Angular + AWS static hosting with fully automated CI/CD',
    description:
      'The site you are reading. Built with Angular 17 and deployed via GitHub Actions to AWS: S3 for object storage, CloudFront for global HTTPS delivery with Origin Access Control, Route 53 for DNS, and ACM for TLS. All infrastructure provisioned as code with AWS SAM/CloudFormation.',
    url: 'https://wael.oudehonline.com',
    stack: ['Angular 17', 'TypeScript', 'AWS SAM', 'CloudFront', 'S3', 'Route 53', 'ACM', 'GitHub Actions', 'OIDC'],
    featured: true,
  },
  {
    name: 'Personal Website',
    tagline: 'oudeh-online.de — personal and business site',
    description: 'My personal and business online presence.',
    url: 'https://oudeh-online.de/',
    stack: [],
  },
];

export const education: EducationEntry[] = [
  {
    qualification: 'IT Specialist for Application Development',
    institution: 'IHK',
    period: 'Aug 2021 – Jul 2024',
  },
  {
    qualification: 'Realschulabschluss',
    institution: 'Volkshochschule Esslingen',
    period: 'Aug 2018 – Dec 2021',
  },
];

export const languages: LanguageEntry[] = [
  { language: 'Arabic',  level: 'Native' },
  { language: 'English', level: 'Full Professional' },
  { language: 'German',  level: 'Full Professional' },
];

export const funFacts: FunFact[] = [
  { text: 'I once fixed a problem by turning something off and on again.' },
  { text: 'I once appeared on television.' },
  { text: 'I have more hobbies than free time.' },
  { text: 'I have a surprisingly low tolerance for spicy food.' },
];

export const hobbies =
  'I have more hobbies than free time: staying active, exploring new places, enjoying good coffee and conversations, dancing, learning languages, playing board games, and collecting random facts.';

export const navSections = [
  { id: 'about',          label: 'About' },
  { id: 'experience',     label: 'Experience' },
  { id: 'fun-facts',      label: 'Fun Facts' },
  { id: 'hobbies',        label: 'Hobbies' },
  { id: 'skills',         label: 'Skills' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'projects',       label: 'Projects' },
  { id: 'education',      label: 'Education' },
  { id: 'contact',        label: 'Contact' },
] as const;
