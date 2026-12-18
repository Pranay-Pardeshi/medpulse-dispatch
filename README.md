# MedPulse Dispatch — Physician Medical News Portal

An editorial medical and physician news portal built with React, TypeScript, Vite, and Tailwind CSS, featuring a broadsheet layout, peer-reviewed clinical digests, FDA regulatory alerts, and interactive clinician workflows.

## Key Features

- **Slim Regulatory Alert Wire & Single-Line Sticky Navbar**: Breaking clinical wire (`32px`) with pause/dismiss controls and a single-line navigation header (`Latest`, `Specialties`, `Research`, `CME`, `Cases`, expandable search, Saved Reading List, and Physician Sign-In).
- **Above-the-Fold Broadsheet Hero**: Two-column lead story with *Newsreader* serif typography, clinical verification badge, and a 4-item *Today's Quick Briefs* rail.
- **Specialty Filtering & Live Search**: Minimal horizontal text-tab bar across 7 specialties (*Cardiology*, *Oncology*, *Neurology*, *Internal Medicine*, *Infectious Disease*, *AI & Digital Health*, *Healthcare Policy*) plus keyword search (`/` shortcut).
- **Interactive Article Reader & Reading List**: Distraction-free reader modal with a *30-Second Clinical Takeaway* box, `A-`/`A+` font-size scaling, citation copy, primary references, and a `localStorage`-persisted Saved Articles drawer.
- **Clinical Engagement Modules**: Interactive *Case Challenge of the Week* with live peer voting consensus, *Audio & Video Clinical Briefings* player, *ACCME CME & 2027 Conferences*, *Morning Briefing Newsletter*, and *Medical Advisory Board* governance footer.

## Scripts

```bash
npm install
npm run dev
npm run lint
npm run build
```
