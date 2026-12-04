export type ShowcaseTabId = 'overview' | 'files' | 'requests' | 'governance' | 'audit';

export interface ShowcaseTab {
  id: ShowcaseTabId;
  label: string;
  screenshotPath: string;
  alt: string;
  caption: string;
}

export const SHOWCASE_TABS: ShowcaseTab[] = [
  {
    id: 'overview',
    label: 'Overview',
    screenshotPath: '/screenshots/overview.png',
    alt: 'DPDP Vault Overview showing readiness score, priority queue, and compliance controls',
    caption: 'See your readiness score, priority actions, and compliance status at a glance.',
  },
  {
    id: 'files',
    label: 'Files',
    screenshotPath: '/screenshots/files.png',
    alt: 'DPDP Vault Files view showing local folder discovery and offline OCR inspection',
    caption: 'Scan local folders and read image-only KYC PDFs with built-in offline OCR.',
  },
  {
    id: 'requests',
    label: 'Requests',
    screenshotPath: '/screenshots/requests.png',
    alt: 'DPDP Vault Requests view showing 90-day DSAR countdown and 72-hour breach report kit',
    caption: 'Track 90-day DSAR requests and prepare 72-hour breach reports without guesswork.',
  },
  {
    id: 'governance',
    label: 'Governance',
    screenshotPath: '/screenshots/governance.png',
    alt: 'DPDP Vault Governance view showing RoPA data map, retention limits, and multilingual privacy notices',
    caption: 'Auto-map your folders into a live RoPA, track retention limits, and export notices in 8 languages.',
  },
  {
    id: 'audit',
    label: 'Audit & Backups',
    screenshotPath: '/screenshots/audit.png',
    alt: 'DPDP Vault Audit and Backups view showing hash-chained logs and encrypted local rollback snapshots',
    caption: 'Verify tamper-evident audit logs, export signed certificates, and manage encrypted local backups.',
  },
];

export interface EditorialChapter {
  id: string;
  heading: string;
  paragraphs: string[];
  screenshotPath: string;
  screenshotAlt: string;
  reversed?: boolean;
  footerLine: string;
  hasStatusDot?: boolean;
}

export const EDITORIAL_CHAPTERS: EditorialChapter[] = [
  {
    id: 'discovery',
    heading: 'Find what’s hiding in folders, scans, and old backups.',
    paragraphs: [
      'Most Indian businesses don’t keep personal data in one neat database. It lives in Shopify exports, HR Excel masters, scanned Aadhaar and PAN photocopies, clinic lab PDFs, and four-year-old backups nobody remembers.',
      'DPDP Vault scans your folders locally, reads image-only KYC scans with offline OCR, checks hidden file metadata, and flags under-18 employee or patient records automatically under Section 9.',
    ],
    screenshotPath: '/screenshots/files.png',
    screenshotAlt: 'DPDP Vault Files view showing local folder scan results and offline OCR inspection',
    footerLine: 'Works across PDF, XLSX, CSV, DOCX, EML, JSON, XML, and scanned PNG/JPG files.',
  },
  {
    id: 'dsar-breach',
    heading: 'Handle 90-day DSARs and 72-hour breach rules calmly.',
    paragraphs: [
      'Track Data Principal access, correction, and erasure requests on a live 90-day countdown. Generate clean Section 11 access summaries without exposing anyone else’s rows, and redact specific records without breaking shared spreadsheet fields.',
      'If a file is exposed, select the affected documents to calculate impacted individuals immediately and export ready-to-file 72-hour DPBI breach reports and user notices.',
    ],
    screenshotPath: '/screenshots/requests.png',
    screenshotAlt: 'DPDP Vault Requests view showing 90-day DSAR countdown and 72-hour breach reporting',
    reversed: true,
    footerLine: 'Covers Section 11 access packages, Section 12 erasure, and Rule 7 breach packets.',
  },
  {
    id: 'governance-audit',
    heading: 'Audit proof you can hand straight to a regulator.',
    paragraphs: [
      'Every scan auto-maps your folders into a live Record of Processing Activities (RoPA), flags stale archives past retention limits with 48-hour pre-erasure notices, and generates Section 5 privacy notices offline in English plus seven Indian languages.',
      'Before any file is modified, DPDP Vault saves an encrypted local rollback snapshot. Restore an original in one click, or cryptographically shred backups once verified—all recorded in a tamper-evident hash-chained log with signed certificates.',
    ],
    screenshotPath: '/screenshots/audit.png',
    screenshotAlt: 'DPDP Vault Audit and Backups view showing signed certificates and encrypted rollback snapshots',
    footerLine: 'Signed locally with Ed25519 · Tamper-evident SHA-256 log · Encrypted rollback backups',
    hasStatusDot: true,
  },
];

export type RemediationStrategy = 'original' | 'redact' | 'mask' | 'tokenize';

export interface StrategyMeta {
  id: RemediationStrategy;
  label: string;
  description: string;
}

export const REMEDIATION_STRATEGIES: StrategyMeta[] = [
  {
    id: 'original',
    label: 'Original',
    description: 'Unmodified values discovered in Row 14 of HR_Employee_KYC_Master.xlsx.',
  },
  {
    id: 'redact',
    label: 'Full Redact',
    description: 'Replaces sensitive fields cleanly after saving an encrypted local backup.',
  },
  {
    id: 'mask',
    label: 'Format-Preserving Mask',
    description: 'Keeps trailing characters and domains visible for accounting and payroll checks.',
  },
  {
    id: 'tokenize',
    label: 'Deterministic Token',
    description: 'Swaps values for consistent local tokens so cross-sheet references still match.',
  },
];

export interface RemediationField {
  key: 'name' | 'pan' | 'mobile' | 'email' | 'upi' | 'ifsc';
  label: string;
  values: Record<RemediationStrategy, string>;
}

export const PRIMARY_RECORD_FIELDS: RemediationField[] = [
  {
    key: 'name',
    label: 'Full Name',
    values: {
      original: 'Rohan Deshmukh',
      redact: '[REDACTED-DPDP]',
      mask: 'R**** D*******',
      tokenize: '[TOK-NAME-4A19C0]',
    },
  },
  {
    key: 'pan',
    label: 'PAN',
    values: {
      original: 'ABCPD4821K',
      redact: '[REDACTED-DPDP]',
      mask: 'XXXXXX821K',
      tokenize: '[TOK-PAN-8F2A19]',
    },
  },
  {
    key: 'mobile',
    label: 'Mobile',
    values: {
      original: '+91 9765432109',
      redact: '[REDACTED-DPDP]',
      mask: '+91-XXXXXX2109',
      tokenize: '[TOK-MOBI-3C91E4]',
    },
  },
  {
    key: 'email',
    label: 'Email',
    values: {
      original: 'rohan.deshmukh@yahoo.in',
      redact: '[REDACTED-DPDP]',
      mask: 'r***@yahoo.in',
      tokenize: '[TOK-EMAI-7D04B2]',
    },
  },
  {
    key: 'upi',
    label: 'UPI ID',
    values: {
      original: 'rohan.d@okaxis',
      redact: '[REDACTED-DPDP]',
      mask: 'ro***@okaxis',
      tokenize: '[TOK-UPI-91A6F0]',
    },
  },
  {
    key: 'ifsc',
    label: 'Bank IFSC',
    values: {
      original: 'HDFC0001234',
      redact: '[REDACTED-DPDP]',
      mask: 'HDFC0XXXX34',
      tokenize: '[TOK-IFSC-5E2B88]',
    },
  },
];

export interface SpecRow {
  mandate: string;
  reference: string;
  exposure: string;
  exposureTone: 'neutral' | 'warning' | 'critical';
  deliverable: string;
}

export const DPDP_SPEC_ROWS: SpecRow[] = [
  {
    mandate: 'Privacy & Consent Notices',
    reference: 'Sec 5 · Rule 3',
    exposure: 'Statutory prerequisite',
    exposureTone: 'neutral',
    deliverable:
      'Offline notice generator producing clear HTML and JSON notices in English plus seven Indian languages, complete with DPO contact and withdrawal details.',
  },
  {
    mandate: 'Security Safeguards & Access Logs',
    reference: 'Sec 8(5) · Rule 6',
    exposure: 'Up to ₹250 Cr',
    exposureTone: 'critical',
    deliverable:
      'Tamper-evident 1-year local audit log, signed certificates, and encrypted local backups you can restore or permanently shred.',
  },
  {
    mandate: '72-Hour Data Breach Reporting',
    reference: 'Sec 8(6) · Rule 7',
    exposure: 'Up to ₹200 Cr',
    exposureTone: 'critical',
    deliverable:
      'Ready-to-file 72-hour DPBI breach kit with affected people counts across selected files and pre-structured Rule 7 user notices.',
  },
  {
    mandate: 'Retention Limits & 48-Hr Notice',
    reference: 'Sec 8(7) · Rule 8 · Schedule III',
    exposure: 'Up to ₹50 Cr',
    exposureTone: 'warning',
    deliverable:
      'Retention radar flagging stale exports by file age, paired with 48-hour pre-erasure notices and before-and-after previews.',
  },
  {
    mandate: "Children's Data Safeguards",
    reference: 'Sec 9 · Rule 10',
    exposure: 'Up to ₹200 Cr',
    exposureTone: 'critical',
    deliverable:
      'Automatic detection of under-18 records in HR and patient sheets, plus a review queue for verifiable parental consent.',
  },
  {
    mandate: 'Data Principal Rights & 90-Day SLA',
    reference: 'Sec 11–14 · Rule 14',
    exposure: 'Up to ₹50 Cr',
    exposureTone: 'warning',
    deliverable:
      'Live 90-day DSAR countdown queue, single-person Section 11 access summaries, and exact cell-level Section 12 erasure.',
  },
  {
    mandate: 'Record of Processing Activities',
    reference: 'Sec 10 · Rule 13',
    exposure: 'Significant Fiduciary / Audit',
    exposureTone: 'neutral',
    deliverable:
      'Auto-discovered RoPA data map linking local folders, detected Indian personal data categories, purpose tags, and retention owners.',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Does any file or data ever leave our computer?',
    answer:
      'No. Scanning, OCR on scanned PDFs, redaction, and audit logging all run locally on your machine. Nothing is uploaded, and there is no background telemetry.',
  },
  {
    question: 'Why not use a cloud DPDP platform?',
    answer:
      'Most cloud compliance tools ask you to upload raw HR sheets, patient reports, and KYC PDFs to their servers first. Keeping discovery and redaction on your own desk avoids adding a new vendor risk just to get compliant.',
  },
  {
    question: 'What if someone redacts the wrong record?',
    answer:
      'Every redaction shows a before-and-after preview first and saves an encrypted local rollback copy. You can restore the exact original file in one click—or permanently shred the backup once you’ve verified the erasure.',
  },
  {
    question: 'Does it read scanned KYC PDFs and regional Indian languages?',
    answer:
      'Yes. Built-in offline OCR scans image-only PDFs and photos and redacts sensitive fields directly on the page. Privacy notices can be exported offline in English, Hindi, Tamil, Marathi, Kannada, Bengali, Telugu, and Gujarati.',
  },
  {
    question: 'Who is DPDP Vault built for?',
    answer:
      'Indian businesses that store customer or employee records in local folders and shared drives: clinics and labs, D2C brands, CA firms, HR teams, and lean startups.',
  },
  {
    question: 'Can we test it without pointing it at real company files?',
    answer:
      'Yes. DPDP Vault includes a one-click synthetic 8-file Indian SMB workspace (orders CSV, HR Excel with a minor record, clinic PDF, scanned KYC PDF, vendor DOCX, stale 2022 JSON backup, support email, and a clean control file) so your team can test every workflow safely.',
  },
];
