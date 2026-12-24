import {useEffect, useRef, useState} from 'react';
import {VStack, HStack} from '@astryxdesign/core/Layout';
import {Grid} from '@astryxdesign/core/Grid';
import {Text, Heading} from '@astryxdesign/core/Text';
import {Button} from '@astryxdesign/core/Button';
import {Link} from '@astryxdesign/core/Link';
import {ProgressBar} from '@astryxdesign/core/ProgressBar';
import {AircraftHero, PlaneGlyph} from './Aircraft';
import {Approach} from './Approach';

const APP = 'iCAMS.html';
const REPO = 'https://github.com/smemon117/icams';

/* ---------- small product fragments (sample data from the app's demo fleet) ---------- */

function M({children, tone}: {children: React.ReactNode; tone?: 'cool' | 'amber' | 'ok' | 'bad' | 'muted'}) {
  return <span className={`m${tone ? ` m--${tone}` : ''}`}>{children}</span>;
}

function Was({from, to, unit}: {from: string; to: string; unit: string}) {
  return (
    <span className="was">
      <span className="was__old m">{from}</span>
      <span className="was__new m">{to}&nbsp;{unit}</span>
    </span>
  );
}

const DUE = [
  {ref: 'AD 2024-0912', ac: '9M-BYY', what: 'Fan blade inspection', left: '20 FH over', s: 'bad'},
  {ref: 'DD-0001 Cat A', ac: '9M-BYY', what: 'Pack 1 flow valve', left: '1 day', s: 'amber'},
  {ref: '05-A-CHECK', ac: '9M-AXX', what: 'A-check package', left: '68 FH', s: 'amber'},
  {ref: 'HPT stage 1 disk', ac: '9M-AXX', what: 'Life limit', left: '820 FC', s: 'amber'},
  {ref: 'AD 2025-0714', ac: '9M-CZZ', what: 'Windshield wiring', left: '75 days', s: 'ok'},
] as const;

function DueList() {
  return (
    <table className="due" aria-label="Sample attention list">
      <thead>
        <tr><th scope="col">Item</th><th scope="col">Aircraft</th><th scope="col">Remaining</th></tr>
      </thead>
      <tbody>
        {DUE.map(r => (
          <tr key={r.ref} className={`due__row due__row--${r.s}`}>
            <td><span className="m">{r.ref}</span><span className="due__what">{r.what}</span></td>
            <td><M tone="cool">{r.ac}</M></td>
            <td><M tone={r.s === 'bad' ? 'bad' : r.s === 'ok' ? 'ok' : 'amber'}>{r.left}</M></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/* ---------- pinned chapter: one flight, three due points move ---------- */

const ROUTE = 'M40,112 Q300,-8 560,112';

const STEPS = [
  {n: 1, head: 'Log the flight', line: 'Hours and cycles from the tech log page.'},
  {n: 2, head: 'Due points move', line: 'Every limit counts down, whichever comes first.'},
  {n: 3, head: 'The change is recorded', line: 'Who, when and what, kept in the audit trail.'},
];

function Chapter() {
  // Server render shows the finished state (step 3); the client walks the steps on scroll.
  const [step, setStep] = useState(3);
  const [flight, setFlight] = useState(1); // 0 at KUL, 1 landed at BKI
  const flown = useRef(false);
  const armed = useRef(false);
  const marks = useRef<(HTMLElement | null)[]>([]);

  // Logging the flight flies the sector: the aircraft crosses the arc while the airframe hours count up.
  useEffect(() => {
    if (!armed.current || step < 1 || flown.current) return;
    flown.current = true;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setFlight(1); return; }
    let raf = 0;
    const t0 = performance.now() + 250;
    const tick = (t: number) => {
      const k = Math.min(1, Math.max(0, (t - t0) / 1600));
      setFlight(k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [step]);

  const hours = 18425.6 + 6.4 * flight;
  const cycles = 12186 + Math.round(4 * flight);
  // Position and heading on the quadratic route M40,112 Q300,-8 560,112
  const u = flight, iu = 1 - u;
  const px = iu * iu * 40 + 2 * iu * u * 300 + u * u * 560;
  const py = iu * iu * 112 + 2 * iu * u * -8 + u * u * 112;
  const heading = (Math.atan2(2 * iu * (-8 - 112) + 2 * u * (112 + 8), 2 * iu * (300 - 40) + 2 * u * (560 - 300)) * 180) / Math.PI;

  useEffect(() => {
    const wide = window.matchMedia('(min-width: 60rem)');
    if (!wide.matches || !('IntersectionObserver' in window)) return;
    armed.current = true;
    setStep(0);
    setFlight(0);
    const io = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) setStep(Number((e.target as HTMLElement).dataset.step));
        });
      },
      {rootMargin: '-45% 0px -45% 0px'},
    );
    marks.current.forEach(m => m && io.observe(m));
    return () => io.disconnect();
  }, []);

  return (
    <section className="chapter" id="how" aria-labelledby="how-head" data-step={step}>
      <div className="chapter__marks" aria-hidden="true">
        {[1, 2, 3].map((n, i) => (
          <span key={n} data-step={n} ref={el => { marks.current[i] = el; }} />
        ))}
      </div>
      <div className="chapter__pin container">
        <VStack gap={6} className="chapter__copy">
          <Heading level={2} id="how-head">One flight, three due points move.</Heading>
          <ol className="steps">
            {STEPS.map(s => (
              <li key={s.n} className="steps__item" aria-current={step === s.n ? 'step' : undefined}>
                <span className="steps__n m">{s.n}</span>
                <span className="steps__text">
                  <span className="steps__head">{s.head}</span>
                  <span className="steps__line">{s.line}</span>
                </span>
              </li>
            ))}
          </ol>
        </VStack>

        <div className="panels chapter__panel" role="group" aria-label="9M-AXX after tech log page TL-4512">
          <div className="panel panel--head">
            <Text weight="medium">9M-AXX</Text>
            <Text color="secondary" size="sm">Boeing 737-800</Text>
          </div>

          <div className="panel route" aria-label="Tech log TL-4512: four sectors between Kuala Lumpur and Kota Kinabalu">
            <svg className="route__svg" viewBox="0 0 600 150" aria-hidden="true">
              <path className="route__arc" d={ROUTE} />
              <circle className="route__apt" cx="40" cy="112" r="6" />
              <circle className="route__apt" cx="560" cy="112" r="6" />
              <path className="route__flown" d={ROUTE} pathLength={1} style={{strokeDashoffset: 1 - flight} as React.CSSProperties} />
              <g className="plane" transform={`translate(${px.toFixed(1)} ${py.toFixed(1)}) rotate(${heading.toFixed(1)})`}>
                <PlaneGlyph />
              </g>
            </svg>
            <span className="route__ends">
              <span className="route__end"><span className="m">KUL</span><span className="label">Kuala Lumpur</span></span>
              <span className="route__end route__end--b"><span className="m">BKI</span><span className="label">Kota Kinabalu</span></span>
            </span>
          </div>

          <div className="panel stage stage--1">
            <span className="label">Tech log TL-4512, four sectors</span>
            <div className="reading">
              <span className="was">
                <span className="was__old m">18,425.6</span>
                <span className="m">{hours.toLocaleString('en-US', {minimumFractionDigits: 1, maximumFractionDigits: 1})}&nbsp;FH</span>
              </span>
            </div>
            <div className="kv">
              <span className="label">Cycles</span><span className="was"><span className="was__old m">12,186</span><span className="m">{cycles.toLocaleString('en-US')}&nbsp;FC</span></span>
              <span className="label">Logged by</span><M tone="amber">Duty engineer</M>
              <span className="label">At</span><M tone="cool">09:41</M>
            </div>
          </div>

          <div className="panel stage stage--2">
            <span className="label">Due points, recalculated</span>
            <div className="kv kv--rows">
              <span>A-check package</span><Was from="74.4" to="68.0" unit="FH" />
              <span>APU inlet lubrication</span><Was from="54.4" to="48.0" unit="FH" />
              <span>HPT stage 1 disk</span><Was from="824" to="820" unit="FC" />
            </div>
          </div>

          <div className="panel stage stage--3">
            <span className="label">Audit trail</span>
            <ol className="trail">
              <li><M tone="cool">09:41</M><M tone="amber">Duty engineer</M><span>Added 6.4 FH and 4 FC from TL-4512</span></li>
              <li><M tone="cool">08:02</M><M tone="amber">CAMO engineer</M><span>Closed DD-0006 with CRS-30587</span></li>
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- page ---------- */

export default function Landing() {
  useEffect(() => {
    document.documentElement.classList.add('js');
    const els = document.querySelectorAll<HTMLElement>('[data-reveal]');
    if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('is-seen')); return; }
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('is-seen'); io.unobserve(e.target); }
    }), {rootMargin: '0px 0px -15% 0px'});
    els.forEach(e => io.observe(e));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="nav">
        <HStack className="container nav__bar" vAlign="center" hAlign="between" gap={4}>
          <a className="wordmark" href="./" aria-label="iCAMS home">
            <svg viewBox="0 0 24 24" aria-hidden="true" className="wordmark__mark"><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z" /></svg>
            <span>iCAMS</span>
          </a>
          <HStack gap={5} vAlign="center" as="nav" aria-label="Page" className="nav__links">
            <a href="#how">How it works</a>
            <a href="#modules">Modules</a>
            <a href="#needs">What it needs</a>
            <Button label="Open iCAMS" variant="primary" size="sm" href={APP} />
          </HStack>
        </HStack>
      </header>

      <main id="main">
        {/* Hero: Corridor */}
        <section className="hero container" aria-labelledby="hero-head">
          <VStack gap={6} hAlign="start" className="hero__copy">
            <Heading level={1} id="hero-head" type="display-1" textWrap="balance">
              Airworthiness, calculated from the tech log.
            </Heading>
            <Text as="p" type="large" weight="normal" color="secondary" textWrap="pretty">
              Free, offline compliance tracking for operators with a handful of aircraft.
            </Text>
            <HStack gap={3} wrap="wrap">
              <Button label="Open iCAMS" variant="primary" size="lg" href={APP} />
              <Button label="View the source" variant="secondary" size="lg" href={REPO} />
            </HStack>
            <Text type="supporting" color="secondary">
              Opens with a demo fleet. Your data stays in your browser.
            </Text>
          </VStack>

          <AircraftHero />

        </section>

        <Approach />

        <Chapter />

        {/* Modules: Bento */}
        <section className="section container" id="modules" aria-labelledby="modules-head">
          <VStack gap={3} className="section__head">
            <Heading level={2} id="modules-head">Everything a small CAMO tracks.</Heading>
            <Text as="p" color="secondary">One file, every module reading the same records.</Text>
          </VStack>

          <Grid className="bento" columns={4} gap={0}>
            <div className="tile tile--lead" data-reveal style={{'--i': 0} as React.CSSProperties}>
              <Heading level={3}>What needs you this week</Heading>
              <Text as="p" color="secondary">Overdue first, then whatever comes due soonest.</Text>
              <DueList />
            </div>

            <div className="tile" data-reveal style={{'--i': 1} as React.CSSProperties}>
              <Heading level={3}>Deferral clocks</Heading>
              <span className="reading">2&nbsp;days</span>
              <Text color="secondary">DD-0003, Cat B, hydraulic low-level indication</Text>
            </div>

            <div className="tile" data-reveal style={{'--i': 2} as React.CSSProperties}>
              <Heading level={3}>Life-limited parts</Heading>
              <ProgressBar label="HPT stage 1 disk, cycles used" value={95.9} variant="warning" hasValueLabel formatValueLabel={() => '95.9%'} />
              <Text color="secondary"><M>19,180</M> of <M>20,000&nbsp;FC</M>, back to birth</Text>
            </div>

            <div className="tile" data-reveal style={{'--i': 3} as React.CSSProperties}>
              <Heading level={3}>ADs and SBs</Heading>
              <Text as="p" color="secondary">Applicability by serial, recurring by FH, FC or months.</Text>
              <span className="m"><M tone="cool">AD 2025-0714</M> due in <M tone="ok">75&nbsp;days</M></span>
            </div>

            <div className="tile" data-reveal style={{'--i': 4} as React.CSSProperties}>
              <Heading level={3}>ARC validity</Heading>
              <span className="reading">148&nbsp;days</span>
              <Text color="secondary">Review checklist kept beside the certificate</Text>
            </div>

            <div className="tile tile--wide" data-reveal style={{'--i': 5} as React.CSSProperties}>
              <Heading level={3}>Bring your spreadsheets</Heading>
              <Text as="p" color="secondary">Columns are matched by name; every row is checked before it lands.</Text>
              <div className="map">
                <span className="label">Your column</span><span className="label">iCAMS field</span><span className="label">Row 9</span>
                <span className="m">Tail No</span><span>Aircraft registration</span><M tone="ok">ready</M>
                <span className="m">Hrs at Compliance</span><span>Last done at FH</span><M tone="ok">ready</M>
                <span className="m">Last Complied</span><span>Last done date</span><M tone="bad">31/13/2026</M>
              </div>
            </div>

            <div className="tile tile--wide" data-reveal style={{'--i': 6} as React.CSSProperties}>
              <Heading level={3}>Reports that print</Heading>
              <Text as="p" color="secondary">AD compliance status, due list and parts sheet, ready to sign.</Text>
              <div className="doc">
                <span className="doc__title">Airworthiness Directive Compliance Status</span>
                <span className="kv kv--doc">
                  <span className="label">Registration</span><M tone="cool">9M-AXX</M>
                  <span className="label">Airframe</span><M>18,432.0&nbsp;FH</M>
                  <span className="label">Prepared by</span><M tone="amber">CAMO engineer</M>
                </span>
              </div>
            </div>
          </Grid>
        </section>

        {/* Before and after: Diff */}
        <section className="section container" aria-labelledby="diff-head">
          <VStack gap={3} className="section__head">
            <Heading level={2} id="diff-head">The spreadsheet, then the calculation.</Heading>
            <Text as="p" color="secondary">Typed figures drift apart. Calculated ones cannot.</Text>
          </VStack>
          <div className="diff panels" data-reveal>
            <div className="diff__row diff__row--head">
              <span />
              <span className="label">Typed by hand</span>
              <span className="label">Calculated by iCAMS</span>
            </div>
            <div className="diff__row">
              <span>ARC remaining</span>
              <span className="diff__cell diff__cell--bad m">98 days</span>
              <span className="diff__cell diff__cell--ok m">64 days</span>
            </div>
            <div className="diff__row">
              <span>A-check due at</span>
              <span className="diff__cell diff__cell--bad m">9,200 FH</span>
              <span className="diff__cell diff__cell--ok m">9,000 FH</span>
            </div>
            <div className="diff__row">
              <span>Shock strut forecast</span>
              <span className="diff__cell diff__cell--bad m">~22 days</span>
              <span className="diff__cell diff__cell--ok m">335 days</span>
            </div>
          </div>
        </section>

        {/* The line at night */}
        <section className="section container line" aria-labelledby="line-head">
          <VStack gap={3} className="section__head">
            <Heading level={2} id="line-head">Ready before the first sector.</Heading>
            <Text as="p" color="secondary">The due list is current the moment the night shift signs off.</Text>
          </VStack>
          <figure className="line__fig" data-reveal>
            <div className="line__frame" data-slot="apron" data-alt="A wide-body airliner at a jet bridge at night, ground service vehicles on the apron">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/bc/Airliner_at_a_jet_bridge_at_Paris-Charles_de_Gaulle_Airport_at_night.jpg/1920px-Airliner_at_a_jet_bridge_at_Paris-Charles_de_Gaulle_Airport_at_night.jpg"
                srcSet="https://upload.wikimedia.org/wikipedia/commons/thumb/b/bc/Airliner_at_a_jet_bridge_at_Paris-Charles_de_Gaulle_Airport_at_night.jpg/960px-Airliner_at_a_jet_bridge_at_Paris-Charles_de_Gaulle_Airport_at_night.jpg 960w, https://upload.wikimedia.org/wikipedia/commons/thumb/b/bc/Airliner_at_a_jet_bridge_at_Paris-Charles_de_Gaulle_Airport_at_night.jpg/1920px-Airliner_at_a_jet_bridge_at_Paris-Charles_de_Gaulle_Airport_at_night.jpg 1920w, https://upload.wikimedia.org/wikipedia/commons/thumb/b/bc/Airliner_at_a_jet_bridge_at_Paris-Charles_de_Gaulle_Airport_at_night.jpg/2560px-Airliner_at_a_jet_bridge_at_Paris-Charles_de_Gaulle_Airport_at_night.jpg 2560w"
                sizes="(min-width: 90rem) 1312px, 100vw"
                width={7159}
                height={4592}
                loading="lazy"
                decoding="async"
                alt="A wide-body airliner at a jet bridge at night, ground service vehicles on the apron"
              />
            </div>
            <figcaption className="line__cap">
              <span>Night turnaround, Paris-Charles de Gaulle.</span>
            </figcaption>
          </figure>
        </section>

        {/* What it needs */}
        <section className="section container needs" id="needs" aria-labelledby="needs-head">
          <VStack gap={3} className="section__head">
            <Heading level={2} id="needs-head">A browser. Nothing else.</Heading>
          </VStack>
          <ul className="needs__list" data-reveal>
            <li><span className="needs__k">Chrome or Edge</span><span>On Windows, macOS or Linux. No install, no account.</span></li>
            <li><span className="needs__k">Works offline</span><span>Save the single HTML file and run it without a connection.</span></li>
            <li><span className="needs__k">Your data stays local</span><span>Stored in your browser, backed up to a file you keep.</span></li>
            <li><span className="needs__k">Decision support</span><span>As your record system it needs your CAME and CAAM acceptance.</span></li>
          </ul>
        </section>

        {/* Close: the action beside one last screen */}
        <section className="section container close" aria-labelledby="close-head">
          <VStack gap={5} className="close__copy">
            <Heading level={2} id="close-head">Open it with the demo fleet.</Heading>
            <Text as="p" color="secondary">Three sample aircraft, nothing to sign up for.</Text>
            <HStack gap={3} wrap="wrap">
              <Button label="Open iCAMS" variant="primary" size="lg" href={APP} />
              <Button label="Download the file" variant="secondary" size="lg" href={APP} />
            </HStack>
          </VStack>
          <div className="panels close__panel" aria-label="Sample fleet status">
            {[
              {reg: '9M-AXX', type: 'Boeing 737-800', s: 'Attention', t: 'amber'},
              {reg: '9M-BYY', type: 'Airbus A320-200', s: 'Overdue item', t: 'bad'},
              {reg: '9M-CZZ', type: 'ATR 72-600', s: 'In limits', t: 'ok'},
            ].map(a => (
              <div className="panel fleet" key={a.reg}>
                <span className="fleet__reg m">{a.reg}</span>
                <Text color="secondary" size="sm">{a.type}</Text>
                <span className={`chip chip--${a.t}`}>{a.s}</span>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer: mast */}
      <footer className="foot">
        <div className="container foot__inner">
          <span className="foot__mast" aria-hidden="true">iCAMS</span>
          <HStack gap={6} wrap="wrap" vAlign="center" className="foot__links">
            <Link href={APP}>Open the app</Link>
            <Link href={REPO} isExternalLink>Source on GitHub</Link>
            <Text color="secondary" size="sm">Demo data is fictional. Not affiliated with CAAM or EASA.</Text>
            <Text color="secondary" size="sm">Photograph: <Link href="https://commons.wikimedia.org/wiki/File:Airliner_at_a_jet_bridge_at_Paris-Charles_de_Gaulle_Airport_at_night.jpg" isExternalLink>Wilfredo Rodríguez</Link> (CC0, Wikimedia Commons)</Text>
          </HStack>
        </div>
      </footer>
    </>
  );
}
