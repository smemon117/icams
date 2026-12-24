import {useEffect, useRef, useState} from 'react';
import {Heading} from '@astryxdesign/core/Text';

/**
 * A night runway in perspective. Scrolling through the section flies the
 * final approach: approach lights, the green threshold, touchdown-zone bars
 * and the centreline stream toward the viewer, and the cycle counter clicks
 * over at touchdown. Server render and reduced motion show the touchdown.
 */

const TOUCHDOWN = 0.82;
// Positions are % down the track: far end at the top, the viewer at the bottom.
// Runway beyond the threshold (20%), approach lights before it, nearer the viewer.
const EDGE = Array.from({length: 60}, (_, i) => 20 - i * 2.4);
const CENTRE = Array.from({length: 50}, (_, i) => 18 - i * 2.8);
const APPROACH = Array.from({length: 8}, (_, i) => 23 + i * 3);
const TDZ = [17, 14, 11, 8, 5];

export function Approach() {
  const ref = useRef<HTMLElement | null>(null);
  const [p, setP] = useState(1);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    let on = false;
    const measure = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const run = r.height - window.innerHeight;
      setP(run > 0 ? Math.min(1, Math.max(0, -r.top / run)) : 1);
    };
    const onScroll = () => { if (on && !raf) raf = requestAnimationFrame(measure); };
    const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on) onScroll(); });
    io.observe(el);
    window.addEventListener('scroll', onScroll, {passive: true});
    window.addEventListener('resize', onScroll, {passive: true});
    measure();
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const landed = p >= TOUCHDOWN;
  // Track moves toward the viewer; it settles once the wheels are down.
  const travel = 50 + Math.min(p / TOUCHDOWN, 1) * 23 + Math.max(0, p - TOUCHDOWN) * 16;
  const height = Math.round(Math.max(0, (1 - Math.min(p / TOUCHDOWN, 1)) * 1500));

  return (
    <section ref={ref} className="approach" aria-labelledby="approach-head" data-landed={landed ? 'true' : 'false'}>
      <div className="approach__sticky">
        <div className="approach__copy container">
          <Heading level={2} id="approach-head">Every landing moves a due point.</Heading>
          <dl className="approach__readout">
            <div><dt className="label">Radio altitude</dt><dd className="m m--cool">{height.toLocaleString('en-US')}&nbsp;ft</dd></div>
            <div><dt className="label">9M-AXX cycles</dt><dd className="m">{landed ? '12,190' : '12,189'}</dd></div>
            <div><dt className="label">Status</dt><dd className={`m ${landed ? 'm--amber' : 'm--muted'}`}>{landed ? 'Touchdown, cycle logged' : 'On final approach'}</dd></div>
          </dl>
        </div>

        <div className="runway" aria-hidden="true">
          <div className="runway__plane">
            <div className="runway__track" style={{transform: `translateY(${travel.toFixed(2)}%)`}}>
              <span className="runway__strip" />
              {APPROACH.map(t => <span key={`a${t}`} className="rw-approach" style={{top: `${t}%`}} />)}
              <span className="rw-threshold" style={{top: '19.6%'}} />
              {TDZ.map(t => <span key={`z${t}`} className="rw-tdz" style={{top: `${t}%`}} />)}
              {CENTRE.map(t => <span key={`c${t}`} className="rw-centre" style={{top: `${t}%`}} />)}
              {EDGE.map(t => (
                <span key={`e${t}`}>
                  <span className="rw-edge rw-edge--l" style={{top: `${t}%`}} />
                  <span className="rw-edge rw-edge--r" style={{top: `${t}%`}} />
                </span>
              ))}
            </div>
          </div>
          <span className="runway__horizon" />
        </div>
      </div>
    </section>
  );
}
