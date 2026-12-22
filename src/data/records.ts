// Everything on the all-projects page: data projects, apps, roles, Year 2 coursework,
// and the Instagram page. Data projects
// take their year from their own page. Coursework shows a title and a status only: no marks,
// dates or names (18 Nov content plan).

export type Kind = 'data' | 'build' | 'role' | 'coursework' | 'page' | 'idea';
export interface Rec { no: string; name: string; what: string; out: string; kind: Kind; year?: number; slug?: string; href?: string; areas: string[] }

export const areaHub: Record<string, string> = {
  'Pharmacology': 'Health', 'Lifting': 'Health', 'Year 2 coursework': 'Health',
  'Drug-safety data': 'Tech', 'Patient data': 'Tech', 'Funding decisions': 'Tech', 'Language models': 'Tech',
  'Building': 'Build',
  'People': 'Lifestyle', 'Photography': 'Lifestyle',
};

export const kinds: [Kind, string][] = [
  ['data', 'Data projects'], ['build', 'Builds'], ['role', 'Roles'], ['coursework', 'Year 2 coursework'], ['page', 'Pages'],
];

export const records: Rec[] = [
  { no: '10', name: 'NICE Appraisals', what: 'Python, NICE’s own spreadsheet', out: 'Outcomes table', kind: 'data', slug: 'nice-appraisals', areas: ['Funding decisions'] },
  { no: '09', name: 'PV Intake Assistant', what: 'Triage, extraction, coding', out: 'CLI + repo', kind: 'data', slug: 'pv-intake', areas: ['Drug-safety data', 'Language models'] },
  { no: '08', name: 'Causal Safety', what: 'Propensity scores, SCCS', out: 'Causal estimate', kind: 'data', slug: 'rwe-causal', areas: ['Drug-safety data', 'Pharmacology'] },
  { no: '07', name: 'ADR Reader', what: 'NLP, 4 models', out: 'Benchmark', kind: 'data', slug: 'adr-reader', areas: ['Drug-safety data', 'Language models'] },
  { no: '06', name: 'EHR Survival Analysis', what: 'R, Kaplan-Meier, Cox', out: 'Survival curves', kind: 'data', slug: 'ehr-survival-r', areas: ['Patient data'] },
  { no: '05', name: 'EHR Risk Model', what: 'Logistic regression, forest', out: 'Risk model', kind: 'data', slug: 'ehr-ml', areas: ['Patient data'] },
  { no: '04', name: 'FAERS Signal Detection', what: 'PRR, ROR', out: 'Signal table', kind: 'data', slug: 'faers-signal', areas: ['Drug-safety data', 'Pharmacology'] },
  { no: '03', name: 'Synthea EHR', what: 'SQLite, JOINs', out: 'Cohort tables', kind: 'data', slug: 'synthea-ehr', areas: ['Patient data'] },
  { no: '02', name: 'FAERS in SQL', what: 'SQLite, SQL', out: 'Queries', kind: 'data', slug: 'faers-sql', areas: ['Drug-safety data'] },
  { no: '01', name: 'FAERS Explorer', what: 'Streamlit, openFDA', out: 'Dashboard', kind: 'data', slug: 'faers-explorer', areas: ['Drug-safety data'] },
  { no: 'b2', name: 'Notch', what: 'Swift, macOS', out: 'Notch app', kind: 'build', year: 2026, href: '/builds#notch', areas: ['Building'] },
  { no: 'b1', name: 'Mission Control', what: 'Electron, Node', out: 'Desktop app', kind: 'build', year: 2026, href: '/builds#mission-control', areas: ['Building'] },
  { no: 'b3', name: 'Feedback tool', what: 'For the cohort, as course rep', out: 'In progress', kind: 'build', year: 2026, areas: ['Building', 'People'] },
  { no: 'r4', name: 'Subject Ambassador', what: 'Brand and marketing, faculty subject', out: 'King’s', kind: 'role', year: 2026, href: '/letters#ambassador', areas: ['People'] },
  { no: 'r3', name: 'King’s Sport', what: 'Front of house, since 5 Oct', out: 'New Malden', kind: 'role', year: 2026, href: '/letters#lifting', areas: ['Lifting', 'People'] },
  { no: 'r2', name: 'Course rep', what: 'Pharmacology, year 2', out: 'King’s', kind: 'role', year: 2026, href: '/letters#course-rep', areas: ['People', 'Year 2 coursework'] },
  { no: 'r1', name: 'kcldxbsoc', what: 'For people raised in Dubai and the UAE', out: 'In planning', kind: 'role', year: 2026, areas: ['People'] },
  { no: 'c6', name: 'Epidemiology poster', what: 'Group poster on a paper', out: 'Upcoming', kind: 'coursework', year: 2027, areas: ['Year 2 coursework'] },
  { no: 'c5', name: 'Drug CV', what: 'A known drug, from the literature', out: 'Upcoming', kind: 'coursework', year: 2027, areas: ['Year 2 coursework', 'Pharmacology'] },
  { no: 'c4', name: 'Statins debate', what: 'For statins in the over-40s', out: 'In progress', kind: 'coursework', year: 2026, areas: ['Year 2 coursework', 'Pharmacology'] },
  { no: 'c3', name: 'Lay article', what: 'Science for a non-scientist, 500 words', out: 'Done', kind: 'coursework', year: 2026, areas: ['Year 2 coursework'] },
  { no: 'c2', name: 'Vas deferens mini-project', what: 'Lab project, oral and manuscript', out: 'In progress', kind: 'coursework', year: 2026, areas: ['Year 2 coursework', 'Pharmacology'] },
  { no: 'c1', name: 'Blood-glucose practical', what: 'Oral glucose tolerance test', out: 'In progress', kind: 'coursework', year: 2026, areas: ['Year 2 coursework', 'Pharmacology'] },
  { no: 'p1', name: '@belalzakyuk', what: 'Photos, a recap each Sunday', out: 'Instagram', kind: 'page', year: 2026, href: 'https://instagram.com/belalzakyuk', areas: ['Photography'] },
];
