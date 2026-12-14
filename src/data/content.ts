export type ViewMode = 'webinar' | 'administration';

export type StakeholderTrackId = 'hospitals' | 'insurers' | 'corporate' | 'staff';

export interface StakeholderTrackOption {
  id: StakeholderTrackId;
  selectLabel: string;
  title: string;
  shortDescription: string;
  overviewDescription: string;
  ctaLabel: string;
  iconName: 'hospital' | 'handshake' | 'building' | 'award';
}

export interface EmpathyChallenge {
  id: string;
  title: string;
  mobileTitle: string;
  description: string;
  mobileDescription: string;
  coveredInModule: string;
}

export interface ProblemMetricCard {
  id: string;
  stat: string;
  title: string;
  description: string;
  colSpan: 'md:col-span-7' | 'md:col-span-5';
  surfaceVariant: 'container' | 'low';
  accentTone: 'gold' | 'emerald';
  iconName: 'alert' | 'payments' | 'folderOff' | 'school';
}

export interface SolutionPillar {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  overviewDescription: string;
  timeWindow: string;
  deliverable: string;
  featured: boolean;
  iconName: 'factCheck' | 'shield' | 'wallet' | 'gavel';
}

export interface ResultMetric {
  id: string;
  eyebrow?: string;
  stat?: string;
  title: string;
  description: string;
  featured: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  mobileQuestion?: string;
  answer: string;
}

export interface AiPromptItem {
  id: string;
  title: string;
  useCase: string;
  prompt: string;
}

export const HERO_IMAGE_SRC = '/src/assets/images/hero_emerald_architecture_1797239040005.jpg';
export const WORKSPACE_IMAGE_SRC = '/src/assets/images/bento_claims_workspace_1797239044209.jpg';

export const STAKEHOLDER_TRACKS: StakeholderTrackOption[] = [
  {
    id: 'hospitals',
    selectLabel: 'Hospital or Medical Clinic',
    title: 'Hospitals & Medical Clinics',
    shortDescription: 'Standardize cashless desks, discharge speed, and payer recovery.',
    overviewDescription:
      'Eliminate unbilled discharges, accelerate cashless desk turnaround, and protect hospital margins from arbitrary deductions.',
    ctaLabel: 'Join Hospital Track',
    iconName: 'hospital',
  },
  {
    id: 'insurers',
    selectLabel: 'Insurer or TPA Partner',
    title: 'Insurers & TPA Partners',
    shortDescription: 'Improve clean-claim intake and verifiable adjudication SLAs.',
    overviewDescription:
      'Standardize clean-claim intake, reduce back-and-forth adjudication cycles, and enforce verifiable audit documentation.',
    ctaLabel: 'Join Payer Track',
    iconName: 'handshake',
  },
  {
    id: 'corporate',
    selectLabel: 'Corporate Healthcare Client',
    title: 'Corporate Healthcare Clients',
    shortDescription: 'Streamline group health benefits administration and employee advocacy.',
    overviewDescription:
      'Streamline group health benefits administration, employee reimbursement advocacy, and quarterly utilization MIS reporting.',
    ctaLabel: 'Join Corporate Track',
    iconName: 'building',
  },
  {
    id: 'staff',
    selectLabel: 'Healthcare Staff Seeking Training',
    title: 'Healthcare Staff Training',
    shortDescription: 'Master practical 360° claims operations without sales targets.',
    overviewDescription:
      'Equip billing coordinators, nurses, and graduates with practical 360° claims processing and audit-handling mastery.',
    ctaLabel: 'Join Training Track',
    iconName: 'award',
  },
];

export const EMPATHY_CHALLENGES: EmpathyChallenge[] = [
  {
    id: 'stalled-claims',
    title: '12.5% Stalled or Repudiated Claims',
    mobileTitle: '12.5% Stalled or Repudiated Claims',
    description:
      'High rejection rates from incomplete clinical justification or missed pre-auth timelines.',
    mobileDescription:
      'High rejection rates from incomplete clinical justification or missed pre-auth timelines.',
    coveredInModule: 'Pre-Submission Clinical Audit',
  },
  {
    id: 'uncontested-deductions',
    title: '14.0% Uncontested Post-Approval Deductions',
    mobileTitle: '14.0% Uncontested Deductions',
    description:
      'Room-rent capping, non-payable consumables, and unchallenged MOU tariff cuts.',
    mobileDescription:
      'Room-rent capping, non-payable consumables, and unchallenged MOU tariff cuts.',
    coveredInModule: 'MOU Dispute Recovery',
  },
  {
    id: 'unsubmitted-admissions',
    title: '20–30% Unsubmitted Eligible Admissions',
    mobileTitle: '20–30% Unsubmitted Admissions',
    description:
      'Clinics and nursing homes losing revenue without a dedicated cashless desk protocol.',
    mobileDescription:
      'Clinics losing revenue without a dedicated cashless desk protocol.',
    coveredInModule: 'Pre-Submission Clinical Audit',
  },
  {
    id: 'unreconciled-tds',
    title: 'Unreconciled Bulk NEFT & 10% TDS Ledgers',
    mobileTitle: 'Unreconciled NEFT & 10% TDS',
    description:
      'Payer bulk UTR settlements left unmatched against patient bills and Form 26AS.',
    mobileDescription:
      'Bulk UTR settlements left unmatched against patient bills and Form 26AS.',
    coveredInModule: 'UTR & 10% TDS Closure',
  },
  {
    id: 'investigator-friction',
    title: 'Field Investigator Audit Friction',
    mobileTitle: 'Investigator Audit Friction',
    description:
      'Delayed audit closures or unverified handover of original IPD patient records.',
    mobileDescription:
      'Delayed audit closures or unverified handover of original IPD records.',
    coveredInModule: '48-Hr Audit Defense',
  },
  {
    id: 'staff-skill-gap',
    title: 'Staff Skill Gap Beyond Basic Portal Uploads',
    mobileTitle: 'Staff Skill Gap Beyond Uploads',
    description:
      '70%+ of billing staff lack end-to-end policy literacy, escalation, and AI workflow skills.',
    mobileDescription:
      '70%+ of billing staff lack end-to-end policy literacy and AI workflow skills.',
    coveredInModule: 'All 4 Live Walkthrough Modules',
  },
];

export const PROBLEM_BENTO_CARDS: ProblemMetricCard[] = [
  {
    id: 'rejected-volume',
    stat: '12.5%',
    title: 'Rejected & Stalled Claim Volume',
    description:
      'Roughly 1 in 8 processed healthcare claims face repudiation or indefinite pending holds due to missing clinical justification, unsigned IPD notes, or late query responses.',
    colSpan: 'md:col-span-7',
    surfaceVariant: 'container',
    accentTone: 'gold',
    iconName: 'alert',
  },
  {
    id: 'uncontested-deductions',
    stat: '14.0%',
    title: 'Uncontested Post-Approval Deductions',
    description:
      'Even approved claims lose margin to arbitrary room-rent capping, non-payable consumable disputes, and unverified MOU tariff mismatches.',
    colSpan: 'md:col-span-5',
    surfaceVariant: 'low',
    accentTone: 'gold',
    iconName: 'payments',
  },
  {
    id: 'unsubmitted-admissions',
    stat: '20–30%',
    title: 'Unsubmitted Eligible Admissions',
    description:
      'Mid-sized hospitals and specialty clinics without structured cashless desks miss eligible coverage submissions before patient discharge.',
    colSpan: 'md:col-span-5',
    surfaceVariant: 'low',
    accentTone: 'emerald',
    iconName: 'folderOff',
  },
  {
    id: 'skill-gap',
    stat: '70%+',
    title: 'Reactive Data-Entry Skill Gap',
    description:
      'Over 70% of administrative staff operate at basic portal-upload level—leaving bulk NEFT/UTR reconciliation, 10% TDS Form 26AS matching, and investigator audits unmanaged.',
    colSpan: 'md:col-span-7',
    surfaceVariant: 'container',
    accentTone: 'emerald',
    iconName: 'school',
  },
];

export const SOLUTION_PILLARS: SolutionPillar[] = [
  {
    id: 'pre-submission',
    title: 'Pre-Submission Audit',
    shortTitle: 'Pre-Submission Clinical Audit',
    description:
      "Attach Doctor's DTC and policy-aligned clinical evidence before upload to prevent avoidable queries.",
    overviewDescription:
      "Every file carries verified Doctor's DTC, policy-aligned tariff mapping, and pre-empted query evidence before submission.",
    timeWindow: '00:00 – 00:25',
    deliverable: 'Pre-Auth & Discharge Readiness Checklist',
    featured: true,
    iconName: 'factCheck',
  },
  {
    id: 'audit-defense',
    title: '48-Hr Audit Defense',
    shortTitle: '48-Hour Investigator Defense',
    description:
      'Verify investigator IDs, protect original IPD files, and close field audits with signed checklists.',
    overviewDescription:
      'Credential verification, protected original IPD custody, and signed audit checklists close field queries within 48 hours.',
    timeWindow: '00:25 – 00:45',
    deliverable: 'Investigator Chain-of-Custody & Verification SOP',
    featured: false,
    iconName: 'shield',
  },
  {
    id: 'utr-tds',
    title: 'UTR & 10% TDS Closure',
    shortTitle: 'Bulk UTR & 10% TDS Closure',
    description:
      'Split bulk bank NEFT settlements by patient and reconcile 10% TDS entries against Form 26AS.',
    overviewDescription:
      'Patient-level breakdown of bulk bank NEFT/UTR settlements paired with Form 26AS TDS verification and ledger closure.',
    timeWindow: '00:45 – 01:10',
    deliverable: 'Bulk NEFT Allocation & Form 26AS Ledger Sheet',
    featured: false,
    iconName: 'wallet',
  },
  {
    id: 'mou-recovery',
    title: 'MOU Dispute Recovery',
    shortTitle: 'MOU & Escalation Recovery',
    description:
      'Draft Deduction Dispute Memos and structured escalations to recover short-paid settlements.',
    overviewDescription:
      'Structured Deduction Dispute Memos and regulatory escalation pathways recover unjustified payer short-payments.',
    timeWindow: '01:10 – 01:30',
    deliverable: 'Deduction Dispute Memo & Live Executive Q&A',
    featured: true,
    iconName: 'gavel',
  },
];

export const BEFORE_ITEMS: string[] = [
  'Uploads raw PDFs to TPA portals without pre-checking exclusion clauses or physician justification.',
  'Hands over original IPD files during field investigator visits without signed chain-of-custody checklists.',
  'Treats discharge as the finish line—leaving bulk NEFT credits and 10% TDS deductions unreconciled.',
];

export const OVERVIEW_RESULTS: ResultMetric[] = [
  {
    id: 'utr-traceability',
    stat: '100%',
    title: 'UTR & TDS Traceability',
    description:
      'Every bulk bank settlement is mapped down to individual patient ledgers with verified 10% TDS tax reconciliation.',
    featured: true,
  },
  {
    id: 'discharge-speed',
    stat: '42% Faster',
    title: 'Discharge-to-Settlement',
    description:
      'Pre-authorized clinical checklists prevent last-hour billing bottlenecks and accelerate patient discharge clearance.',
    featured: false,
  },
  {
    id: 'zero-writeoffs',
    stat: 'Zero',
    title: 'Unexplained Write-Offs',
    description:
      'Systematic MOU clause defense and Deduction Dispute Memos ensure every short-paid rupee is accounted for.',
    featured: false,
  },
];

export const WEBINAR_RESULTS: ResultMetric[] = [
  {
    id: 'clean-claims',
    stat: '98.4%',
    title: 'First-Pass Clean Claims',
    description:
      'Pre-submission verification eliminates avoidable query loops and speeds up settlement cycles.',
    featured: true,
  },
  {
    id: 'starter-kit',
    eyebrow: 'Free Bonus #1',
    title: 'Claims Governance Starter Kit',
    description:
      'Downloadable PDF featuring anonymized pre-auth templates, query reply scripts, and MOU audit checklists.',
    featured: false,
  },
  {
    id: 'ai-prompts',
    eyebrow: 'Free Bonus #2',
    title: '5 Claims AI Workflow Prompts',
    description:
      'Ready-to-use prompts for summarizing discharge summaries, drafting dispute memos, and auditing MIS sheets.',
    featured: false,
  },
];

export const FAQS_WEBINAR: FaqItem[] = [
  {
    id: 'who-attends',
    question: 'Who should attend this live Al Masood FZE session?',
    mobileQuestion: 'Who should attend this live session?',
    answer:
      'Hospital and clinic administrators, insurer and TPA operations leads, corporate healthcare managers, and healthcare staff seeking practical claims governance training.',
  },
  {
    id: 'how-receive-kit',
    question: 'How do I receive the Zoom link and Starter Kit bonuses?',
    mobileQuestion: 'How do I get the Starter Kit PDF?',
    answer:
      'Immediately upon submitting your seat reservation, your Zoom link is emailed and the Starter Kit PDF is unlocked at the close of the live session.',
  },
  {
    id: 'no-brokerage',
    question: 'Is there any policy sales or brokerage involved?',
    mobileQuestion: 'Is there any policy sales or brokerage?',
    answer:
      'No. Al Masood FZE operates with zero brokerage and zero policy sales—focusing strictly on healthcare management administration, claims processing, and operational training.',
  },
];

export const FAQS_ADMINISTRATION: FaqItem[] = [
  {
    id: 'who-attends-admin',
    question: 'Who should attend the Al Masood FZE live webinar?',
    answer:
      'Hospital and clinic administrators, insurer and TPA operations leads, corporate healthcare managers, and healthcare administrative staff looking to master clean-claim workflows and audit readiness.',
  },
  {
    id: 'no-medical-degree',
    question: 'Is a clinical or medical degree required to master claims administration?',
    answer:
      'No. Structured claims governance relies on policy-clause literacy, pre-submission checklists, and financial reconciliation—not clinical practice.',
  },
  {
    id: 'audits-tds',
    question: 'Does the session cover investigator audits and 10% TDS reconciliation?',
    answer:
      'Yes. We walk through live examples of investigator credential verification, protected IPD file custody, bulk NEFT/UTR patient mapping, and TDS ledger closure.',
  },
  {
    id: 'no-brokerage-admin',
    question: 'Is there any policy sales or brokerage obligation?',
    answer:
      'Zero brokerage and zero policy sales. Al Masood FZE focuses exclusively on healthcare management administration, claims processing governance, and operational training.',
  },
];

export const STARTER_KIT_PROMPTS: AiPromptItem[] = [
  {
    id: 'prompt-1',
    title: '01. Pre-Submission Clinical Justification Audit',
    useCase: 'Run before uploading any IPD pre-authorization or final bill',
    prompt:
      'Review this anonymized clinical note and discharge summary against standard surgical/medical necessity criteria. Flag missing vital signs, unsigned Doctor DTC dates, potential room-rent proportionality gaps, and suggest 3 concise clinical justification points to preempt payer queries.',
  },
  {
    id: 'prompt-2',
    title: '02. TPA Query Response Letter Generator',
    useCase: 'Close pending adjudication holds within 24 hours',
    prompt:
      'Draft a formal, point-by-point response to the attached payer query. Reference exact page numbers of the IPD chart, lab timestamps, and treating physician confirmation without altering clinical facts. Keep tone objective and audit-ready.',
  },
  {
    id: 'prompt-3',
    title: '03. Deduction Dispute Memo (MOU Tariff Defense)',
    useCase: 'Contest arbitrary post-approval consumable or room-rent cuts',
    prompt:
      'Compare the payer settlement sheet deductions against our agreed MOU tariff schedule. Separate valid policy co-pays from unjustified non-payable or package-inclusion deductions, and format a structured Deduction Dispute Memo citing clause references and recoverable totals.',
  },
  {
    id: 'prompt-4',
    title: '04. Bulk NEFT / UTR & 10% TDS Reconciliation',
    useCase: 'Match bulk payer bank remittances to individual patient ledgers',
    prompt:
      'Normalize this bulk TPA remittance table: verify that Gross Approved minus 10% TDS minus Co-Pay equals Net UTR Credited per patient claim ID, highlight any rounding variances or missing claim references, and prepare a Form 26AS reconciliation summary.',
  },
  {
    id: 'prompt-5',
    title: '05. Field Investigator Chain-of-Custody Checklist',
    useCase: 'Protect original IPD records during on-site payer verification',
    prompt:
      'Generate a structured field investigator verification checklist for an inpatient claim audit: include mandatory ID/authorization verification, non-release of original IPD bindings, attested photocopy log, and dual sign-off timestamps.',
  },
];

export const STARTER_KIT_CHECKLIST: string[] = [
  'Pre-Auth & Admission Eligibility Verification (Within 2 Hours of Admission)',
  'Signed Treating Doctor DTC & Line-of-Treatment Justification Attached',
  'Room Category Matched to Policy Sub-Limit (Zero Proportionate Deduction Trap)',
  'Field Investigator Credentials Verified & Original IPD Custody Retained',
  'Bulk NEFT/UTR Remittance Split by Patient ID & 10% TDS Logged for Form 26AS',
  'Short-Paid Line Items Audited Against Agreed MOU Tariff Within 7 Days',
];
