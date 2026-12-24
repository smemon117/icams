# iCAMS — Continuing Airworthiness Management for Small Operators

iCAMS is a single-file, offline web app for small aircraft operators and CAMOs (Continuing Airworthiness Management Organisations) running a handful of aircraft with a one- or two-person team. It follows the structure of EASA Part-M / CAAM Part M (CAD 6801/6802).

**Website:** https://smemon117.github.io/icams/ · **Live app:** https://smemon117.github.io/icams/iCAMS.html

You can also download `iCAMS.html` and open it in Chrome or Edge. There is nothing to install and no server, and it works without an internet connection. Data entered on the live site stays in your own browser; nothing is sent to a server.

## Features

- **Utilisation log:** daily flight hours and cycles from the tech log. Every total, remaining figure and forecast is calculated from it, using the last 90 days' average utilisation.
- **AD / SB tracker:** applicability per aircraft with a required reason for "not applicable"; one-time or recurring compliance by FH, FC, days or months (whichever comes first); method of compliance / AMOC; terminating actions; an evaluation decision for optional SBs.
- **Component life limits:** life-limited and hard-time parts with FH, FC and calendar limits. Life since new = life at installation + aircraft usage since installation, so parts transferred between aircraft are handled. Removal history is kept.
- **Maintenance programme:** AMP tasks with intervals, first-due points and AMP revision; a work package for items due soon.
- **Deferred defects / MEL:** Cat A (interval from MEL remarks), B 3 days, C 10 days, D 120 days, counted in calendar days excluding the day of discovery; one-time extensions with an approval reference; repetitive-defect detection; an MEL interaction risk score.
- **ARC manager:** validity tracking and an airworthiness review checklist.
- **Technical records:** compliance records with CRS references, a late-entry flag (more than 30 days after the work), void-with-reason instead of delete, and a full audit trail.
- **Reports:** printable or save-as-PDF aircraft status, due list, life-limited parts sheet and AD compliance status.
- **Import from Excel:** `.xlsx` and `.csv` with automatic column matching, validation preview, skip/update duplicates and undo. Downloadable Excel templates.
- **Backup:** JSON backup and restore, and CSV export on every table.

## Data storage

All data is stored in the browser's `localStorage` on the computer where the app is opened. Clearing browsing data deletes it. **Download a backup regularly** (the Backup button in the top bar).

The demo data uses a fictional operator and aircraft, dated relative to today. Use *Settings & Backup → Start empty* to begin with your own fleet, then import your spreadsheets.

## Try the import

`sample-ad-status.xlsx` is an operator-style AD list with messy headers and two deliberately bad rows. Open *Import from Excel*, choose **AD / SB**, and select the file.

## Limitations

- Single user: there is no login. The name in Settings is written to records and the audit trail.
- The AD compliance report follows the information in CAAM's AD Monthly Compliance Status form, not its exact layout. Check it against the current official template before you submit it.
- Old `.xls` files are not supported; save them as `.xlsx` first.

## Landing page

The landing page source is in `landing/` (React + Astryx design system, built with Vite and prerendered to static HTML). `npm run publish` inside `landing/` rebuilds it and copies the output (`index.html`, `assets/`) to the repository root that GitHub Pages serves. Design notes: `PRODUCT.md`.

## Disclaimer

iCAMS is a decision-support tool. To use it as an organisation's continuing airworthiness record system, it must be described in the CAME and accepted by the competent authority. Source documents (CRSs, Form 1s, AD/SB texts, the approved AMP and MEL) remain the controlling references.
