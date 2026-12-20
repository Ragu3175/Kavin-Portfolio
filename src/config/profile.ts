export interface NavSectionItem {
  id: string;
  number: string;
  label: string;
  fullTitle: string;
}

export interface PrincipleItem {
  id: string;
  title: string;
  summary: string;
  exampleLabel: string;
  exampleDetail: string;
  takeaway: string;
}

export interface ArchitectureNode {
  id: string;
  layer: string;
  title: string;
  detail: string;
}

export interface ProjectCaseStudy {
  id: string;
  name: string;
  shortDescription: string;
  statusLabel: string;
  problem: string;
  approach: string;
  stack: string[];
  keyFunctionality: string[];
  architectureOverview: ArchitectureNode[];
  repositoryUrl: string | null;
  demoUrl: string | null;
}

export interface IncidentStage {
  id: string;
  step: string;
  title: string;
  summary: string;
  activities: string[];
}

export interface TechItem {
  id: string;
  name: string;
  group: 'backend' | 'frontend' | 'databases' | 'tools';
  contextTag: string;
  summary: string;
  usageContext: string;
}

export interface ToolkitGroup {
  id: 'backend' | 'frontend' | 'databases' | 'tools';
  label: string;
  description: string;
  subgroups?: {
    label: string;
    itemIds: string[];
  }[];
}

export const PORTFOLIO_SECTIONS: NavSectionItem[] = [
  { id: 'introduction', number: '01', label: 'Intro', fullTitle: 'The Introduction' },
  { id: 'how-i-think', number: '02', label: 'Thinking', fullTitle: 'How I Think' },
  { id: 'selected-work', number: '03', label: 'Work', fullTitle: 'Selected Work' },
  { id: 'inside-production', number: '04', label: 'Production', fullTitle: 'Inside Production' },
  { id: 'toolkit', number: '05', label: 'Toolkit', fullTitle: 'My Engineering Toolkit' },
  { id: 'journey', number: '06', label: 'Journey', fullTitle: 'The Journey' },
  { id: 'contact', number: '07', label: 'Contact', fullTitle: 'Get in Touch' },
];

export const contact = {
  email: 'kavinks8847@gmail.com',
  phone: '+918438318847',
  github: 'https://github.com/Kavin-Developer26',
  linkedin: 'https://www.linkedin.com/in/kavin-s-1405772a5/',
  website: 'https://kavin-subramani-portfolio.vercel.app/',
} as const;

export interface ContactChannel {
  value: string | null;
  verified: boolean;
}

const UNVERIFIED_URL_PATTERNS = [
  /^https?:\/\/(www\.)?linkedin\.com\/feed\/?$/i,
  /^https?:\/\/(www\.)?github\.com\/?$/i,
  /mysite\.com/i,
];

export function isVerifiedChannel(channel: ContactChannel): channel is { value: string; verified: true } {
  if (!channel.verified || !channel.value) return false;
  const trimmed = channel.value.trim();
  if (!trimmed) return false;
  return !UNVERIFIED_URL_PATTERNS.some((pattern) => pattern.test(trimmed));
}

export function getVerifiedContactValue(channel: ContactChannel): string | null {
  return isVerifiedChannel(channel) ? channel.value.trim() : null;
}

/**
 * Centralized profile and external link configuration.
 * All confirmed contact channels and resume asset paths are derived from `contact`.
 */
export const PROFILE_CONFIG = {
  identity: {
    name: 'Kavin Subramani',
    monogram: 'KS',
    title: 'Java Backend Developer',
    availability: 'Open to opportunities',
    positioning: 'Building reliable software, one problem at a time.',
    techSummary: ['Java', 'Spring Boot', 'REST APIs', 'SQL'],
    shortIntro:
      'Software engineer focused on Java backend development, relational data modeling, and calm production problem-solving—combining hands-on production support discipline with full-stack Java engineering.',
    mobileIntro:
      'Java backend developer focused on building reliable applications with Java, Spring Boot and SQL, with hands-on production support experience.',
    /**
     * Drop a real portrait image in `public/` (e.g. `/kavin-portrait.jpg`)
     * and set `photoUrl: '/kavin-portrait.jpg'` to replace the placeholder seamlessly.
     */
    photoUrl: '/kavin-portrait.jpg' as string | null,
    photoAlt: 'Kavin Subramani portrait',
  },

  contact: {
    email: { value: contact.email, verified: true } satisfies ContactChannel,
    phone: { value: contact.phone, verified: true } satisfies ContactChannel,
    linkedin: { value: contact.linkedin, verified: true } satisfies ContactChannel,
    github: { value: contact.github, verified: true } satisfies ContactChannel,
    website: { value: contact.website, verified: true } satisfies ContactChannel,
  },

  links: {
    get email(): string | null {
      return getVerifiedContactValue(PROFILE_CONFIG.contact.email);
    },
    get phone(): string | null {
      return getVerifiedContactValue(PROFILE_CONFIG.contact.phone);
    },
    get githubUrl(): string | null {
      return getVerifiedContactValue(PROFILE_CONFIG.contact.github);
    },
    get linkedinUrl(): string | null {
      return getVerifiedContactValue(PROFILE_CONFIG.contact.linkedin);
    },
    get websiteUrl(): string | null {
      return getVerifiedContactValue(PROFILE_CONFIG.contact.website);
    },
    resumeUrl: '/Kavin_Subramani_Resume.pdf' as string | null,
    resumeFileName: 'Kavin_Subramani_Resume.pdf',
    contactEndpoint: null as string | null, // Optional POST endpoint for contact form
  },

  principles: [
    {
      id: 'problem-solving',
      title: 'Problem Solving',
      summary:
        'Break ambiguous issues down into verifiable inputs, state transitions, and expected outputs before writing a fix.',
      exampleLabel: 'Practical approach in debugging & queries',
      exampleDetail:
        'When a data discrepancy surfaces in production, isolating whether the mismatch originates in user input, batch processing, or query conditions narrows the search quickly—for example, inspecting exact record fields with targeted SOQL queries before proposing changes.',
      takeaway: 'Reproduce and isolate first; patch symptoms never.',
    },
    {
      id: 'maintainability',
      title: 'Maintainability',
      summary:
        'Structure modules, responsibilities, and database operations cleanly so future engineers can read and extend them without guesswork.',
      exampleLabel: 'Practical approach in application design',
      exampleDetail:
        'Separating record management actions—creation, retrieval, filtering, updating, and deletion—into clear, single-purpose operations keeps business rules easy to inspect and test as requirements grow.',
      takeaway: 'Clarity today reduces cognitive load tomorrow.',
    },
    {
      id: 'reliability',
      title: 'Reliability',
      summary:
        'Design and support software with predictable behavior, consistent validation, and steady respect for operational commitments.',
      exampleLabel: 'Practical approach in production operations',
      exampleDetail:
        'Monitoring scheduled batch runs, validating data integrity, and respecting SLA timelines build trust in the system—turning reactive incident handling into repeatable, documented resolution steps.',
      takeaway: 'Software earns trust when it stays predictable under real usage.',
    },
  ] satisfies PrincipleItem[],

  projects: [
    {
      id: 'student-dashboard',
      name: 'Student Dashboard',
      shortDescription:
        'A structured student records management application supporting full relational CRUD workflows and filtered lookup in MySQL.',
      statusLabel: 'Verified Project',
      problem:
        'Managing student records manually or across scattered sheets leads to inconsistent entries, slow lookups, and error-prone updates.',
      approach:
        'Built a focused Java application backed by a MySQL database to centralize student records around predictable create, view, filter, update, and delete workflows.',
      stack: ['Java', 'MySQL'],
      keyFunctionality: [
        'Create new student records with structured field entry',
        'View organized student listings directly from MySQL storage',
        'Filter records to locate specific students efficiently',
        'Update existing student information accurately',
        'Delete obsolete or duplicate student entries safely',
      ],
      architectureOverview: [
        {
          id: 'interface',
          layer: 'Layer 01',
          title: 'Dashboard Interface',
          detail: 'Accepts user actions for creating, viewing, filtering, updating, and deleting student records.',
        },
        {
          id: 'java-core',
          layer: 'Layer 02',
          title: 'Java Application Logic',
          detail: 'Coordinates CRUD workflows, validates record operations, and formats data between the interface and database.',
        },
        {
          id: 'mysql-db',
          layer: 'Layer 03',
          title: 'MySQL Database',
          detail: 'Persists structured student records and executes filtered retrieval and state updates.',
        },
      ],
      repositoryUrl: null,
      demoUrl: null,
    },
  ] satisfies ProjectCaseStudy[],

  production: {
    roleTitle: 'Salesforce Production Support & Administration',
    period: 'July 2024 – Present',
    overview:
      'Supporting live production environments by triaging ServiceNow incidents, investigating data and batch anomalies, running diagnostic SOQL queries, and collaborating across technical teams to uphold SLA commitments.',
    responsibilities: [
      'ServiceNow incident management',
      'Production troubleshooting',
      'Root-cause analysis',
      'SOQL queries (Apex Workbench & Salesforce Inspector)',
      'Data validation',
      'Batch job monitoring',
      'SLA adherence',
      'Collaboration with technical teams',
    ],
    illustrativeNote:
      'Illustrative workflow: represents typical production support responsibilities and investigation stages, rather than a claim about one specific incident or metric.',
    stages: [
      {
        id: 'received',
        step: '01',
        title: 'Incident received',
        summary:
          'An issue is logged and tracked in ServiceNow with initial impact context and SLA priority.',
        activities: [
          'Review incident details and affected scope in ServiceNow',
          'Acknowledge priority aligned with SLA expectations',
          'Check whether related batch jobs or recent changes align with the report',
        ],
      },
      {
        id: 'investigation',
        step: '02',
        title: 'Investigation',
        summary:
          'Inspect live record states, run targeted SOQL queries, and verify batch execution logs.',
        activities: [
          'Query affected records using Apex Workbench and Salesforce Inspector',
          'Perform data validation against expected field states',
          'Review scheduled batch job statuses for failures or delays',
        ],
      },
      {
        id: 'rca',
        step: '03',
        title: 'Root-cause analysis',
        summary:
          'Pinpoint the underlying data, configuration, or process cause rather than stopping at surface symptoms.',
        activities: [
          'Correlate SOQL query findings with production behavior',
          'Distinguish between data anomalies, access/admin settings, and application defects',
          'Document clear reproduction findings for technical escalation when needed',
        ],
      },
      {
        id: 'resolution',
        step: '04',
        title: 'Resolution',
        summary:
          'Apply or coordinate the verified fix, confirm data integrity, and close the ServiceNow record cleanly.',
        activities: [
          'Collaborate with technical teams to verify remediation',
          'Re-validate affected records and batch outputs in production',
          'Update incident notes in ServiceNow within SLA guidelines',
        ],
      },
    ] satisfies IncidentStage[],
  },

  toolkitGroups: [
    {
      id: 'backend',
      label: 'Backend',
      description: 'Core server-side Java engineering, API design, object-oriented structure, and algorithmic foundations.',
    },
    {
      id: 'frontend',
      label: 'Frontend',
      description: 'Web and mobile interface technologies for building responsive, usable user-facing layers.',
    },
    {
      id: 'databases',
      label: 'Databases',
      description: 'Relational and document storage systems for structured persistence and querying.',
    },
    {
      id: 'tools',
      label: 'Tools and Practices',
      description: 'Development environments, version control, engineering discipline, and Salesforce production operations.',
      subgroups: [
        {
          label: 'Engineering & Workflow',
          itemIds: [
            'git',
            'github',
            'intellij',
            'eclipse',
            'api-integration',
            'exception-handling',
            'debugging',
          ],
        },
        {
          label: 'Salesforce Production Operations',
          itemIds: ['soql', 'salesforce-inspector', 'apex-workbench', 'servicenow'],
        },
      ],
    },
  ] satisfies ToolkitGroup[],

  toolkitItems: [
    // Backend
    {
      id: 'java',
      name: 'Java',
      group: 'backend',
      contextTag: 'Core Language',
      summary: 'Primary backend programming language for structured, strongly typed application logic.',
      usageContext: 'Used across backend learning, data structures practice, and the Student Dashboard project.',
    },
    {
      id: 'spring-boot',
      name: 'Spring Boot',
      group: 'backend',
      contextTag: 'Java Backend Framework',
      summary: 'Convention-driven Java framework for building production-ready standalone backend services.',
      usageContext: 'Focused on backend service setup, configuration, and REST endpoint development.',
    },
    {
      id: 'spring-mvc',
      name: 'Spring MVC',
      group: 'backend',
      contextTag: 'Web Layer',
      summary: 'Request-handling architecture separating controllers, routing, and domain models.',
      usageContext: 'Designing structured HTTP request mapping and response flow in Java services.',
    },
    {
      id: 'spring-data-jpa',
      name: 'Spring Data JPA',
      group: 'backend',
      contextTag: 'Java Persistence',
      summary: 'Repository abstraction over JPA for clean Java data access and query derivation.',
      usageContext: 'Part of the Java backend persistence stack alongside Hibernate and relational SQL.',
    },
    {
      id: 'hibernate',
      name: 'Hibernate',
      group: 'backend',
      contextTag: 'ORM',
      summary: 'Object-relational mapping framework bridging Java domain entities and relational tables.',
      usageContext: 'Entity mapping, persistence lifecycle management, and relational state synchronization.',
    },
    {
      id: 'rest-apis',
      name: 'REST APIs',
      group: 'backend',
      contextTag: 'API Design',
      summary: 'Resource-oriented HTTP interfaces using predictable status codes, payloads, and contracts.',
      usageContext: 'Connecting backend services cleanly with web or mobile clients.',
    },
    {
      id: 'oop',
      name: 'OOP',
      group: 'backend',
      contextTag: 'Software Design',
      summary: 'Encapsulation, abstraction, inheritance, and polymorphism for modular code organization.',
      usageContext: 'Applied daily to keep Java classes cohesive and responsibilities well bounded.',
    },
    {
      id: 'dsa',
      name: 'DSA',
      group: 'backend',
      contextTag: 'Problem Solving',
      summary: 'Data structures and algorithms for analyzing time/space trade-offs and writing efficient logic.',
      usageContext: 'Applied to algorithmic problem solving, sorting, searching, and complexity-aware backend code.',
    },

    // Frontend
    {
      id: 'react',
      name: 'React',
      group: 'frontend',
      contextTag: 'UI Library',
      summary: 'Component-based interface library for building interactive single-page web applications.',
      usageContext: 'Creating clean frontend views that consume backend APIs.',
    },
    {
      id: 'javascript',
      name: 'JavaScript',
      group: 'frontend',
      contextTag: 'Web Language',
      summary: 'Core browser scripting language for state updates, DOM interaction, and async requests.',
      usageContext: 'Client-side logic, form validation, and frontend interactivity.',
    },
    {
      id: 'html5',
      name: 'HTML5',
      group: 'frontend',
      contextTag: 'Semantic Markup',
      summary: 'Accessible, structured document semantics for web interfaces.',
      usageContext: 'Building clear landmarks, forms, and accessible UI foundations.',
    },
    {
      id: 'css3',
      name: 'CSS3',
      group: 'frontend',
      contextTag: 'Styling & Layout',
      summary: 'Responsive Grid, Flexbox, and custom properties for clean visual hierarchy.',
      usageContext: 'Styling adaptable layouts across desktop, tablet, and mobile.',
    },
    {
      id: 'bootstrap',
      name: 'Bootstrap',
      group: 'frontend',
      contextTag: 'UI Framework',
      summary: 'Utility and grid framework for assembling responsive web interfaces rapidly.',
      usageContext: 'Structured responsive grids and consistent form/component styling.',
    },
    {
      id: 'react-native',
      name: 'React Native',
      group: 'frontend',
      contextTag: 'Mobile UI',
      summary: 'Cross-platform mobile development using React component architecture.',
      usageContext: 'Building mobile client interfaces connected to backend services.',
    },

    // Databases
    {
      id: 'mysql',
      name: 'MySQL',
      group: 'databases',
      contextTag: 'Relational Database',
      summary: 'Structured SQL database for transactional integrity, schemas, and filtered querying.',
      usageContext: 'Verified persistence layer for the Student Dashboard CRUD application.',
    },
    {
      id: 'mongodb',
      name: 'MongoDB',
      group: 'databases',
      contextTag: 'Document Database',
      summary: 'Schema-flexible NoSQL database storing JSON-like documents for varied data structures.',
      usageContext: 'Understanding document-oriented storage alongside relational databases.',
    },

    // Tools and Practices — Engineering & Workflow
    {
      id: 'git',
      name: 'Git',
      group: 'tools',
      contextTag: 'Version Control',
      summary: 'Distributed source tracking for incremental commits, branching, and safe code history.',
      usageContext: 'Maintaining clean change history and collaborating safely on codebases.',
    },
    {
      id: 'github',
      name: 'GitHub',
      group: 'tools',
      contextTag: 'Code Hosting',
      summary: 'Remote repository platform for project hosting, code review, and documentation.',
      usageContext: 'Sharing and organizing source repositories and technical work.',
    },
    {
      id: 'intellij',
      name: 'IntelliJ IDEA',
      group: 'tools',
      contextTag: 'Java IDE',
      summary: 'Primary IDE for Java development, refactoring, navigation, and step-through debugging.',
      usageContext: 'Writing, inspecting, and debugging Java and Spring projects.',
    },
    {
      id: 'eclipse',
      name: 'Eclipse',
      group: 'tools',
      contextTag: 'Java IDE',
      summary: 'Established Java IDE used for workspace management and core Java project builds.',
      usageContext: 'Developing and running Java applications.',
    },
    {
      id: 'api-integration',
      name: 'API Integration',
      group: 'tools',
      contextTag: 'Engineering Practice',
      summary: 'Connecting services reliably with request/response verification and payload handling.',
      usageContext: 'Bridging frontend views, backend endpoints, and external data flows.',
    },
    {
      id: 'exception-handling',
      name: 'Exception Handling',
      group: 'tools',
      contextTag: 'Engineering Practice',
      summary: 'Designing explicit failure paths so invalid states fail gracefully with actionable context.',
      usageContext: 'Preventing silent failures and surfacing meaningful diagnostics.',
    },
    {
      id: 'debugging',
      name: 'Debugging',
      group: 'tools',
      contextTag: 'Engineering Practice',
      summary: 'Systematic inspection of execution state, logs, and data flow to isolate defects.',
      usageContext: 'Applied across both Java codebases and live production troubleshooting.',
    },

    // Tools and Practices — Salesforce Production Operations (distinctly contextualized)
    {
      id: 'soql',
      name: 'SOQL',
      group: 'tools',
      contextTag: 'Salesforce Query Language',
      summary: 'Salesforce Object Query Language used specifically for inspecting CRM object records in production.',
      usageContext: 'Used in Salesforce Production Support (not Java/Spring Data JPA) to validate record states during incidents.',
    },
    {
      id: 'salesforce-inspector',
      name: 'Salesforce Inspector',
      group: 'tools',
      contextTag: 'Salesforce Production Tool',
      summary: 'Browser utility for quickly inspecting Salesforce object fields, metadata, and running SOQL queries.',
      usageContext: 'Daily diagnostic verification and data validation in Salesforce production support.',
    },
    {
      id: 'apex-workbench',
      name: 'Apex Workbench',
      group: 'tools',
      contextTag: 'Salesforce Admin Tool',
      summary: 'Web-based Salesforce utility for executing SOQL queries, inspecting records, and checking system behavior.',
      usageContext: 'Used in production troubleshooting, data checks, and root-cause investigation.',
    },
    {
      id: 'servicenow',
      name: 'ServiceNow',
      group: 'tools',
      contextTag: 'Incident Management',
      summary: 'ITSM platform for tracking production incidents, triage notes, escalation paths, and SLA timelines.',
      usageContext: 'Managing live production support tickets and cross-team resolution workflows.',
    },
  ] satisfies TechItem[],

  journey: {
    education: [
      {
        degree: 'Bachelor of Business Administration (BBA)',
        institution: 'Government Arts and Science College, Karur',
        period: '2020 – 2023',
        note: 'Undergraduate degree building foundational analytical, communication, and organizational discipline.',
      },
    ],
    certifications: [
      {
        title: 'Java Full Stack + AI',
        provider: 'Accord Info Matrix',
        period: 'April – June 2026',
        note: 'Structured full-stack Java training covering backend engineering, databases, and modern web integration.',
      },
    ],
    languages: [
      { name: 'Tamil', proficiency: 'Native' },
      { name: 'English', proficiency: 'Professional working proficiency' },
    ],
  },
};
