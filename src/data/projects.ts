export interface ProjectMetric {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  services: string[];
  outcome: string;
  highlight: string;
  stack: string[];
  problem: string;
  solution: string[];
  results: string[];
  before: string[];
  after: string[];
  // Add only verified figures. Metric tiles render only when this array has entries.
  metrics?: ProjectMetric[];
  // Live deployment of the project. Rendered as a "Visit live site" link when present.
  url?: string;
  // Preview image. High-res sources in src/assets/projects/ (same file name) are optimised automatically.
  image?: string;
  previewLabel?: string;
  // Extra screenshots for the case-study gallery.
  gallery?: { src: string; alt: string }[];
  // ISO date of the last meaningful content change. Used for sitemap <lastmod>.
  updated?: string;
  featured: boolean;
  accent: string;
}

export const projects: Project[] = [
  {
    slug: 'request-hub',
    title: 'Request Hub',
    category: 'Internal platform',
    services: ['azure-devops', 'managed-it'],
    outcome: 'A single place to raise, route, and track requests, with live dashboards for every role.',
    highlight: 'Real-time dashboards',
    stack: ['Azure App Service', 'Static Web Apps', 'Role-based access', 'Dashboards'],
    problem:
      'Requests arrived through email threads and chat messages. Nobody had a reliable view of what was open, who owned it, or how long it had been waiting.',
    solution: [
      'Designed a ticketing and request-management platform with role-based workflows',
      'Hosted on Azure App Service and Static Web Apps with automated deployments',
      'Built real-time dashboards so leads can see workload and bottlenecks at a glance',
    ],
    results: [
      'One source of truth for every request',
      'Clear ownership and status at each step',
      'Managers see workload and ageing in real time',
    ],
    before: ['Requests scattered across email and chat', 'No ownership or status tracking', 'Reporting compiled manually'],
    after: ['Single request portal with routing', 'Role-based workflow with clear owners', 'Live dashboards, no manual reports'],
    url: 'https://esgrequesthub.com/',
    image: '/assets/projects/request-hub.webp',
    updated: '2026-12-04',
    featured: true,
    accent: '#3b6cf6',
  },
  {
    slug: 'azure-csp-calculator',
    title: 'Azure CSP Calculator',
    category: 'Pricing tool',
    services: ['managed-it'],
    outcome: 'Consistent Cloud Solution Provider quotes without spreadsheet back-and-forth.',
    highlight: 'Consistent quoting',
    stack: ['Pricing engine', 'CSP workflow', 'Azure'],
    problem:
      'CSP licensing quotes were assembled by hand in spreadsheets, so the same request could produce different numbers depending on who prepared it.',
    solution: [
      'Built a cost-estimation engine for Cloud Solution Provider licensing',
      'Standardized pricing inputs and margin rules in one place',
      'Produced clean, shareable quote outputs',
    ],
    results: ['Repeatable quotes from shared pricing rules', 'Less manual spreadsheet work', 'Faster turnaround on licensing requests'],
    before: ['Spreadsheet-based quoting', 'Inconsistent numbers between preparers', 'Slow turnaround'],
    after: ['Central pricing engine', 'Same inputs → same quote', 'Faster quote preparation'],
    url: 'https://azurecsp.clouditechsolution.com/',
    image: '/assets/projects/azure-csp-calculator.webp',
    updated: '2026-12-04',
    featured: true,
    accent: '#14b8a6',
  },
  {
    slug: 'learning-portal',
    title: 'Learning & Development Portal',
    category: 'Learning platform',
    services: ['support', 'azure-devops'],
    outcome: 'Structured learning paths with progress tracking and rich content delivery.',
    highlight: 'Tracked learning paths',
    stack: ['Learning platform', 'Progress tracking', 'Azure'],
    problem:
      'Training material lived in shared folders with no structure, and there was no way to see who had completed what.',
    solution: [
      'Built a learning platform with structured paths and modules',
      'Added progress tracking for learners and managers',
      'Delivered rich content in a consistent, accessible format',
    ],
    results: ['Clear learning paths instead of loose files', 'Visible progress for learners and leads', 'Easier onboarding for new team members'],
    before: ['Files in shared folders', 'No completion visibility', 'Ad-hoc onboarding'],
    after: ['Structured learning paths', 'Progress tracking per learner', 'Repeatable onboarding'],
    url: 'https://ldp.clouditechsolution.com/',
    image: '/assets/projects/learning-portal.svg',
    previewLabel: 'Illustrative preview',
    updated: '2026-12-04',
    featured: true,
    accent: '#8b5cf6',
  },
  {
    slug: 'putocopy',
    title: 'PutoCopy',
    category: 'Productivity utility',
    services: ['ai-automation'],
    outcome: 'A focused utility that removes repetitive document-copy steps from everyday workflows.',
    highlight: 'Fewer manual steps',
    stack: ['Productivity', 'Workflow automation'],
    problem: 'Copying and reformatting content between documents was a repetitive, error-prone daily task.',
    solution: [
      'Designed a single-purpose utility around the exact repetitive workflow',
      'Kept the interface minimal so it is usable without training',
    ],
    results: ['Repetitive copy steps reduced to a single action', 'Fewer formatting mistakes'],
    before: ['Manual copy and reformat', 'Frequent formatting errors'],
    after: ['One-step content copy', 'Consistent output every time'],
    updated: '2026-12-04',
    featured: false,
    accent: '#ff7a45',
  },
  {
    slug: 'seller-development-request-form',
    title: 'Seller Development Request Form',
    category: 'Request workflow',
    services: ['azure-devops', 'managed-it'],
    outcome: 'A guided intake form that captures seller development requests in one place and routes them for approval.',
    highlight: 'Guided intake & approval',
    stack: ['Intake form', 'Approval workflow', 'Azure hosting'],
    problem:
      'Seller development requests arrived through email and chat with missing details, so the team chased information and rebuilt the same request by hand before anything could be actioned.',
    solution: [
      'Designed a step-by-step request form with required fields and validation',
      'Built a submission workflow with status tracking and an admin review view',
      'Hosted the app on Azure with automated deployments from source control',
    ],
    results: [
      'Every request captured with complete, consistent details',
      'Requests triaged and approved from one dashboard',
      'Less back-and-forth chasing missing information',
    ],
    before: ['Requests sent by email and chat', 'Missing details and manual rework', 'No visibility of approval status'],
    after: ['Guided form with required fields', 'Structured review and approval flow', 'Clear status for every request'],
    url: 'https://sellerdevelopmentrf.clouditechsolution.com/',
    image: '/assets/projects/seller-development-request-form.webp',
    updated: '2026-12-04',
    featured: true,
    accent: '#f97316',
  },
  {
    slug: 'pesopath',
    title: 'PesoPath',
    category: 'Personal finance app',
    services: ['azure-devops'],
    outcome: 'Track spending, manage installments, and plan debt payments in one app that works offline.',
    highlight: 'Offline budgeting & debt planning',
    stack: ['JavaScript', 'Progressive Web App', 'Browser storage', 'Azure Static Web Apps'],
    problem:
      'When spending, bills, and debts are tracked separately, it is hard to see what is left to spend or decide which debt to pay first.',
    solution: [
      'Combined transactions, monthly budgets, upcoming bills, and installments in one dashboard',
      'Added debt payoff projections for the snowball and avalanche methods',
      'Made the app installable and usable offline, with financial records stored in the browser',
    ],
    results: [
      'Monthly spending and upcoming payments are visible together',
      'Users can compare payoff timelines before deciding which debt to prioritize',
      'Financial records can be reviewed offline without uploading them',
    ],
    before: ['Separate spending and bill records', 'Manual checks for installment due dates', 'Rough payoff estimates'],
    after: ['One dashboard for spending and bills', 'Upcoming installment payments at a glance', 'Payoff projections by strategy'],
    url: 'https://pesopath.clouditechsolution.com/',
    image: '/assets/projects/pesopath.webp',
    updated: '2026-12-04',
    featured: false,
    accent: '#22c55e',
  },
];
