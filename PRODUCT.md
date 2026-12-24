# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

- App: single-file static HTML/JS (`iCAMS.html`), no build, offline, data in browser localStorage.
- Landing page: React + Astryx (`@astryxdesign/core`), built with Vite to static files and served by GitHub Pages at https://smemon117.github.io/icams/ (user's choice).

## Users

Small aircraft operators and their CAMOs (continuing airworthiness management organisations): CAMO engineers, maintenance controllers and accountable managers running a handful of aircraft with a one- or two-person team, typically in Malaysia under CAAM Part M. Their job is keeping every aircraft airworthy and provably compliant: tracking ADs/SBs, life-limited parts, maintenance programme tasks, deferred defects/MEL and ARC validity, usually today in spreadsheets.

## Product Purpose

iCAMS replaces the operator's tracking spreadsheets with one tool that calculates every due point from the tech log utilisation, flags what is overdue or due soon, and keeps traceable records. Success: an engineer can open it, load their existing spreadsheets, and see the fleet's compliance status without setup, servers or licences.

## Positioning

Free, offline, single-file and built for small fleets: no server, no subscription, no IT department. Due dates are calculated (whichever-first across FH, FC, days, months) rather than typed, so the figures cannot contradict each other. Enterprise CAMO suites (AMOS, Ramco, CAMP) target airlines; iCAMS targets the operator with three aircraft.

## Operating Context

Tech log entries (daily FH/FC), AD/SB lists, AMP task lists, LLP back-to-birth records, MEL deferrals with Cat A/B/C/D intervals, ARC reviews, CRS references, CAAM monthly AD compliance reporting, Excel spreadsheets as the current system of record.

## Capabilities and Constraints

- Modules: Fleet dashboard, Utilisation log, AD/SB tracker, Component life limits, Maintenance programme, Deferred defects/MEL (with interaction risk score and repetitive-defect detection), ARC manager, Technical records with audit trail, Reports (print/PDF), Import from Excel (.xlsx/.csv) with templates and undo, Backup/restore, CSV export.
- Single user, no login; data stays in the user's browser.
- Decision support: use as the official record system requires CAME description and authority acceptance.

## Brand Commitments

Name: iCAMS (Intelligent Continuing Airworthiness Management System). No logo beyond the existing aircraft glyph mark in the app.

## Evidence on Hand

- The live app with fictional demo data (Demo Air Sdn Bhd; 9M-AXX, 9M-BYY, 9M-CZZ).
- Source on GitHub: https://github.com/smemon117/icams (public).
- Absent, never fabricate: customer names or logos, testimonials, user counts, uptime or adoption metrics, pricing beyond "free", certification or authority approval.
- Imagery: the user does not want raw screenshots; show built fragments of the product UI (due lists, MEL clocks, life-limit bars) that convey what it does.

## Product Principles

1. Calculated, never typed: every figure derives from records.
2. Traceable: every change leaves a record; nothing is silently deleted.
3. Small-fleet first: zero setup, works offline, imports what they already have.
4. Honest about scope: decision support, not certification.

## Accessibility & Inclusion

No product-specific requirement established; meet WCAG 2.2 AA on the landing page.
