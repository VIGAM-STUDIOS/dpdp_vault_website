# DESIGN.md — DPDP Vault Marketing Website (by VIGAM Labs)

## 1. Brand & Design Philosophy
DPDP Vault is a 100% on-device, zero-telemetry DPDP Act 2023 & Rules 2025 compliance workspace for Indian SMBs (clinics, D2C brands, CA firms, HR agencies, and small SaaS teams).

The website must feel like a direct continuation of the desktop application—not a separate marketing template. Follow Apple's product and privacy page principles:
- **Calm authority over fearmongering:** Never open with screaming red penalty banners. Lead with architectural clarity: compliance that never uploads sensitive Indian records to a third-party cloud.
- **Real UI over decorative graphics:** Showcase real application screenshots inside clean light frames. No abstract 3D blobs, no neon gradients, no fake hand-drawn SVG dashboards.
- **High-craft minimalism:** Generous whitespace, strict typographic hierarchy, crisp 1px hairlines, and purposeful micro-interactions.
- **Zero-telemetry ethos on the site itself:** Self-host fonts (`@fontsource/inter`, `@fontsource/jetbrains-mono`), keep JS lean, and avoid bloated animation libraries.

---

## 2. Colour System (Matched to App UI)

### Surfaces & Neutrals
| Token | Hex | Usage |
| :--- | :--- | :--- |
| `--bg-canvas` | `#F5F5F7` | Primary page canvas & alternating section background |
| `--bg-surface` | `#FFFFFF` | Elevated cards, app window frame, active segmented tab, table container |
| `--bg-subtle` | `#ECEEEF` | Segmented control track, secondary pill button fill, subtle dividers |
| `--bg-sidebar-tint` | `#F8F9FA` | Alternating light band / specification table header fill |
| `--border-hairline` | `rgba(0, 0, 0, 0.08)` | Primary 1px card, input, and table borders |
| `--border-subtle` | `rgba(0, 0, 0, 0.05)` | Inner dividers and row separators |

### Ink & Typography
| Token | Hex | Usage |
| :--- | :--- | :--- |
| `--ink-primary` | `#1D1D1F` | Headlines, section titles, primary card titles, strong metrics |
| `--ink-secondary` | `#52555A` | Body copy, feature descriptions, table cells |
| `--ink-tertiary` | `#6E6E73` | Captions, metadata labels, uppercase micro-headers, footer links |

### Brand Accent (Pine Teal — Directly from App Chrome)
| Token | Hex | Usage |
| :--- | :--- | :--- |
| `--brand-primary` | `#2F6F65` | Primary CTA pill buttons, active focus rings, key links |
| `--brand-hover` | `#255A52` | Hover state for primary CTAs |
| `--brand-tint` | `#E6F0EE` | Soft pill highlight, active nav tint, subtle callout fill |
| `--brand-border` | `#C5DDD9` | Hairline border for soft teal badges/banners |

### Semantic Status Colours (Muted, Never Neon)
| Token | Hex | Soft Fill | Usage |
| :--- | :--- | :--- | :--- |
| `--status-critical` | `#D93025` | `#FDECEC` | Critical ID findings, Section 9 minor alerts, original unredacted diff strike-through |
| `--status-warning` | `#C97A00` | `#FEF5E6` | Retention radar age tags, stale files, 72-hr breach urgency |
| `--status-verified` | `#1F8B4C` | `#E9F6EE` | "On-device" indicator dot, hash-chain verified badge, redacted diff output |

---

## 3. Typography

- **Sans / Display:** `'Inter', -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Segoe UI', sans-serif`
- **Monospace:** `'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`

### Type Scale
- **Hero H1:** `clamp(2.5rem, 5vw, 4rem)` (`40px–64px`), weight `650`/`700`, line-height `1.06`, letter-spacing `-0.035em`.
- **Section H2:** `clamp(1.875rem, 3.2vw, 2.75rem)` (`30px–44px`), weight `650`, line-height `1.12`, letter-spacing `-0.025em`.
- **Card / Chapter H3:** `1.25rem` (`20px`), weight `600`, line-height `1.3`, letter-spacing `-0.015em`.
- **Lead Subhead:** `1.125rem–1.25rem` (`18px–20px`), weight `400`, line-height `1.55`, colour `--ink-secondary`, max-width `62ch`.
- **Body Copy:** `0.95rem–1rem` (`15px–16px`), weight `400`, line-height `1.6`, colour `--ink-secondary`.
- **Eyebrow / Table Header:** `0.72rem` (`11.5px`), weight `600`, uppercase, letter-spacing `0.06em`, colour `--ink-tertiary`.
- **Data / Metrics / Hashes:** Always apply `font-variant-numeric: tabular-nums`. Use JetBrains Mono for statutory tags (`Sec 8(5)`), file extensions (`.xlsx`, `.pdf`, `.eml`), redaction tokens (`[REDACTED-DPDP]`), and Ed25519/SHA-256 snippets.

---

## 4. Layout, Spacing & Elevation

- **Max container width:** `1160px` (`max-w-[1160px] mx-auto px-6 sm:px-8`).
- **Editorial reading width:** `740px` for centred hero copy and FAQ.
- **Section vertical rhythm:** `py-20 lg:py-28` (`80px–112px`). Never crowd sections.
- **Border radii:**
  - App window showcase frame: `20px` (`rounded-[20px]`)
  - Primary cards & interactive panels: `16px` (`rounded-2xl`)
  - Inner panels / diff boxes: `12px` (`rounded-xl`)
  - Buttons, segmented tracks, and chips: `9999px` (`rounded-full`)
- **Shadows (Diffused Apple Elevation):**
  - Card resting: `0 1px 2px rgba(0, 0, 0, 0.03), 0 8px 24px rgba(0, 0, 0, 0.03)`
  - Hero app showcase: `0 2px 6px rgba(0, 0, 0, 0.04), 0 28px 70px rgba(0, 0, 0, 0.08)`
  - Active segmented pill: `0 1px 3px rgba(0, 0, 0, 0.08)`

---

## 5. Page Architecture (8 Sections — Exact Order)

### Section 1: Sticky Minimal Navbar
- Height `64px`, translucent light bar (`rgba(245, 245, 247, 0.82)` + `backdrop-filter: blur(16px)`), bottom `1px` hairline border.
- **Left:** DPDP Vault square pine-teal shield/check mark + `DPDP Vault` (bold) + subtle `by VIGAM Labs` caption.
- **Centre:** 4 plain text links: `Overview`, `Capabilities`, `DPDP Coverage`, `FAQ`.
- **Right:** Small green dot + `100% On-Device` micro-label (desktop only) + one pine-teal pill CTA (`Try Demo` or `Book Walkthrough`).

### Section 2: Editorial Hero + Interactive Real-App Showcase
- **Centred Header:**
  - No floating sparkle/gradient eyebrow pill. Start cleanly with a quiet status line: green dot + `Runs 100% locally · Zero telemetry`.
  - **H1:** `DPDP compliance that never leaves your desk.`
  - **Subhead:** `Discover Indian personal data across local PDFs, Excel HR sheets, scanned KYC copies, and legacy exports—then redact, fulfil DSARs, and generate audit proof without uploading a single file to the cloud.`
  - **CTAs:** Primary pine-teal pill (`Download for Windows / macOS` or `Request Early Access`) + Secondary quiet pill (`See how it works ↓`).
- **Interactive App Showcase (Hero Centrepiece):**
  - Directly above the framed screenshot, place an Apple-style segmented pill bar with 5 tabs matching the real app sidebar:
    1. `Overview` (`/screenshots/overview.png`) — "Readiness score, priority queue, and statutory penalty exposure across five DPDP controls."
    2. `Files` (`/screenshots/files.png`) — "Deep inspection across 12+ file formats including scanned image-only KYC PDFs via offline OCR."
    3. `Requests` (`/screenshots/requests.png`) — "90-day DSAR SLA queue, Section 11 access packages, and 72-hour DPBI breach kit."
    4. `Governance` (`/screenshots/governance.png`) — "Auto-discovered RoPA data map, Retention Radar, and 8-language privacy notices."
    5. `Audit & Backups` (`/screenshots/audit.png`) — "SHA-256 hash-chained Rule 6 logs, Ed25519 certificates, and AES-256 encrypted backup shredding."
  - Below the segmented bar: crisp `16:10` white-bordered window frame rendering the active screenshot with a smooth crossfade (`200ms ease`) and a single concise caption underneath.
  - Include a graceful fallback UI preview card ONLY if a screenshot file hasn't been dropped into `public/screenshots/` yet, clearly labelled with the expected filename so images drop in seamlessly.

### Section 3: Architectural Proof Strip (Replaces Fake Customer Logos)
- Pure white full-width band bordered top and bottom by `1px` hairlines.
- 4 clean columns (no icon circles, just strong typographic specs):
  1. `100% On-Device` — `Runs locally on FastAPI + SQLite. No cloud sync, no external fonts, zero telemetry.`
  2. `18+ Indian Detectors` — `Verhoeff Aadhaar, PAN inside GSTIN, Luhn cards, 45+ NPCI UPI handles, ABHA & Section 9 minor DOBs.`
  3. `Offline RapidOCR` — `Reads image-only scanned KYC PDFs and photos locally and burns pixel-level redactions.`
  4. `Ed25519 + SHA-256` — `Hash-chained Rule 6 audit logs, AES-256 encrypted vault backups, and signed certificates.`

### Section 4: Three Editorial Chapters (Alternating 2-Column Split, No Generic 6-Card Grid)
Each chapter pairs calm editorial prose on one side (45%) with a high-craft visual frame on the other (55%).

- **Chapter 1 — Discovery & OCR:**
  - *Label:* `01 · DISCOVERY`
  - *Heading:* `Find what's hiding across folders, scans, and forgotten backups.`
  - *Copy:* Explain how Indian SMBs actually store data—Shopify exports, Tally/HR Excel masters, scanned KYC photocopies, clinic lab PDFs, and 4-year-old JSON archives. Highlight zero-false-positive math (Verhoeff/Luhn/GSTIN checksums), hidden metadata layers, and automatic Section 9 minor (`<18`) flagging.
  - *Visual:* Framed crop of `files.png` + a compact format strip (`PDF · XLSX · CSV · DOCX · EML · JSON · XML · PNG/JPG`).

- **Chapter 2 — Rights & Breach Response (Reversed Layout):**
  - *Label:* `02 · DSAR & BREACH RESPONSE`
  - *Heading:* `Meet 90-day DSAR and 72-hour DPBI timelines without panic.`
  - *Copy:* Highlight the full workflow: log Data Principal tickets with automatic 90-day SLA tracking, export Section 11 Access Summaries without leaking third parties, run coordinate-scoped Section 12 erasure that protects unrelated rows sharing an IFSC, and launch a 72-hour DPBI Breach Kit with automated blast-radius counts.
  - *Visual:* Framed crop of `requests.png` + a compact 3-step statutory timeline bar (`Sec 11 Access` → `Sec 12 Coordinate Erasure` → `Rule 7 72-Hr DPBI Packet`).

- **Chapter 3 — Governance & Cryptographic Proof:**
  - *Label:* `03 · GOVERNANCE & AUDIT`
  - *Heading:* `Stay audit-ready with verifiable local proof.`
  - *Copy:* Cover Auto-RoPA data mapping, Retention Radar with Rule 8 48-hour pre-erasure notices, Fernet AES-256 encrypted rollback snapshots that can be restored in one click or permanently cryptographically shredded for Section 12(3) final destruction, and tamper-evident Rule 6 logs.
  - *Visual:* Framed crop of `governance.png` or `audit.png` with a crisp inline hash-chain verification readout (`SHA-256 chain intact · Rule 6 1-year log · Ed25519 signed`).

### Section 5: Live Interactive Workbench (Two Real Micro-Demos in One Clean Card)
Give visitors hands-on proof of craft using a single elevated white card (`rounded-2xl`) with two segmented modes:
- **Mode A — Live Remediation Strategy Switcher:**
  - Segmented buttons: `Original` | `Full Redact` | `Format-Preserving Mask` | `Deterministic Token`.
  - Shows a realistic synthetic Indian SMB record (Name: `Rohan Deshmukh`, PAN: `ABCPD4821K`, Mobile: `+91 9765432109`, UPI: `rohan.d@okaxis`, IFSC: `HDFC0001234`, Email: `rohan.deshmukh@yahoo.in`) and dynamically transforms each field in monospace with smooth transitions:
    - Full Redact → `[REDACTED-DPDP]`
    - Mask → `XXXXXX821K`, `+91-XXXXXX2109`, `ro***@okaxis`, `HDFC0XXXX34`, `r***@yahoo.in`
    - Tokenize → `[TOK-PAN-8F2A19]`, `[TOK-MOBI-3C91E4]`, `[TOK-UPI-91A6F0]`, `[TOK-IFSC-5E2B88]`, `[TOK-EMAI-7D04B2]`
  - Note underneath explaining coordinate-scoped redaction (other rows sharing `HDFC0001234` remain untouched) and dry-run diff previews before any file is written.
- **Mode B — Section 5 Multilingual Privacy Notice Switcher:**
  - Language pills for all 8 supported offline languages: `English`, `हिन्दी`, `தமிழ்`, `मराठी`, `ಕನ್ನಡ`, `বাংলা`, `తెలుగు`, `ગુજરાતી`.
  - Clicking any pill immediately updates a crisp live preview of a DPDP Section 5 & Rule 3 itemized privacy notice snippet (real native script translations pulled directly from the app's `NOTICE_TRANSLATIONS` map).

### Section 6: DPDP Act 2023 & Rules 2025 Specification Table
- Styled like an Apple Tech Specs sheet: clean `1px` horizontal hairlines, crisp left-aligned typography, no heavy coloured backgrounds.
- Columns: `Statutory Mandate` | `DPDP Reference & Exposure` | `What DPDP Vault Delivers Locally`.
- Rows covering:
  1. Privacy & Consent Notices (`Sec 5 · Rule 3`)
  2. Security Safeguards & Access Logs (`Sec 8(5) · Rule 6 · Up to ₹250 Cr`)
  3. 72-Hour Data Breach Reporting (`Sec 8(6) · Rule 7 · Up to ₹200 Cr`)
  4. Retention Limits & 48-Hr Notice (`Sec 8(7) · Rule 8 · Schedule III · Up to ₹50 Cr`)
  5. Children's Data Safeguards (`Sec 9 · Rule 10 · Up to ₹200 Cr`)
  6. Data Principal Rights & 90-Day SLA (`Sec 11–14 · Rule 14 · Up to ₹50 Cr`)
  7. Record of Processing Activities (`Sec 10 · Rule 13`)

### Section 7: Built-in Sandbox & FAQ
- **Compact Sandbox Callout Strip:** Highlight the built-in 1-click 8-file synthetic Indian SMB workspace (Shopify CSV, HR KYC XLSX with minor DOB, Clinic PDF, Vendor DOCX, Scanned KYC image PDF, 2022 stale JSON, Support EML, and Clean Control CSV) so teams can evaluate every workflow safely before scanning production folders.
- **Clean Accordion FAQ (5–6 real buyer questions):**
  - Does any file or metadata ever leave our machine?
  - Why not use a cloud DPDP SaaS?
  - What if someone accidentally redacts the wrong record? (Explain Fernet AES-256 vault backups, 1-click Restore, and Permanent Crypto Shred.)
  - Does it handle scanned Aadhaar/PAN PDFs and regional Indian languages?
  - Who is DPDP Vault built for? (Clinics, D2C brands, CA firms, HR/payroll teams, Indian SMBs.)
  - How is it deployed and licensed?

### Section 8: Quiet Closing CTA & Minimal Footer
- Soft elevated card on `#F5F5F7`:
  - Headline: `Start with the 8-file demo workspace. Move to your folders when ready.`
  - Subcopy: `No cloud account, no data sharing agreement required to test.`
  - Primary pine-teal pill CTA (`Book a 15-min Walkthrough` / `Request Download`) + subtle mailto contact (`hello@vigamai.com`).
- **Footer:** Single clean hairline top border, `DPDP Vault — A VIGAM Labs product`, links (`Overview`, `DPDP Coverage`, `FAQ`, `Contact`), and a quiet `100% local · Zero telemetry` indicator on the right.

---

## 6. Strict "Do Not Use" Guardrails (Anti-Vibecode Rules)
- **NO** dark mode default, purple/indigo neon gradients, glowing orbs, or animated mesh backgrounds.
- **NO** floating eyebrow pills with emojis or sparkle icons (`✨ AI-Powered...`).
- **NO** repetitive 6-card 3×2 feature grids with icons inside coloured circles.
- **NO** fake customer logo walls, fake testimonials, or invented metrics ("Trusted by 10,000+ enterprises").
- **NO** tilted 3D device mockups, browser traffic lights faked poorly, or heavy drop shadows.
- **NO** external CDN font links (Google Fonts) or third-party tracking scripts—import `@fontsource/inter` and `@fontsource/jetbrains-mono` locally.
- **NO** placeholder lorem ipsum or vague AI buzzwords ("revolutionise", "supercharge", "seamless next-gen synergy"). Every sentence must name concrete files, DPDP sections, or cryptographic primitives.
- **NO** hardcoded Aadhaar digit sequences anywhere in the code or interactive demo widgets.

---

## 7. Required Screenshot Assets (`public/screenshots/`)
Capture at `2×` DPI (`1440×900` viewport, light mode) after seeding clean non-test data (`Aarti Kulkarni (DPO)`, neutral folder path, diverse DSAR rows):
- `public/screenshots/overview.png`
- `public/screenshots/files.png`
- `public/screenshots/requests.png`
- `public/screenshots/governance.png`
- `public/screenshots/audit.png`