/**
 * Line-art airliner planform (top view, nose up) in a 1400 x 1000 viewBox.
 * The aircraft sits in the middle 1000 units; callouts live in the margins
 * as HTML so their text stays crisp and readable at every size.
 */

const FUSELAGE = 'M700,28 C727,34 744,88 745,152 L745,850 C745,900 724,950 700,972 C676,950 655,900 655,850 L655,152 C656,88 673,34 700,28 Z';
const WING_R = 'M745,382 L1128,548 C1138,552 1141,560 1137,571 L1134,584 L868,580 L792,618 L745,624 Z';
const WING_L = 'M655,382 L272,548 C262,552 259,560 263,571 L266,584 L532,580 L608,618 L655,624 Z';
const STAB_R = 'M742,812 L912,888 C917,891 917,899 913,905 L740,906 Z';
const STAB_L = 'M658,812 L488,888 C483,891 483,899 487,905 L660,906 Z';
const FIN = 'M700,792 L707,804 L707,956 L693,956 L693,804 Z';
const FAIRING = 'M655,455 Q700,442 745,455 L745,660 Q700,676 655,660 Z';
const COCKPIT = 'M678,96 Q700,80 722,96 L717,111 Q700,101 683,111 Z';

type Zone = {
  id: string;
  ata: string;
  part: string;
  value: string;
  tone: 'amber' | 'ok';
  side: 'left' | 'right';
  y: number; // label centre, viewBox units
  leader: string; // polyline points from the part to the label edge
  dot: [number, number];
};

export const ZONES: Zone[] = [
  {id: 'eng', ata: 'ATA 72, engine 1', part: 'HPT stage 1 disk', value: '820 FC left', tone: 'amber', side: 'left', y: 300, leader: '535,440 430,300 268,300', dot: [535, 440]},
  {id: 'gear', ata: 'ATA 32, left main gear', part: 'Shock strut', value: '2,980 FC left', tone: 'ok', side: 'left', y: 735, leader: '634,606 560,735 268,735', dot: [634, 606]},
  {id: 'cabin', ata: 'ATA 21, forward cabin', part: 'Zone temp controller', value: 'Cat C, repetitive', tone: 'amber', side: 'right', y: 250, leader: '700,300 820,250 1132,250', dot: [700, 300]},
  {id: 'apu', ata: 'ATA 26, APU bay', part: 'Fire loop AD', value: 'due in 8 days', tone: 'amber', side: 'right', y: 870, leader: '700,948 800,870 1132,870', dot: [700, 948]},
];

export function AircraftHero() {
  return (
    <figure className="craft" aria-label="9M-AXX, a Boeing 737-800, with four maintenance items called out on the airframe">
      <svg className="craft__svg" viewBox="0 0 1400 1000" role="presentation" aria-hidden="true">
        {/* drawing guides: centreline and the real 737-800 span */}
        <g className="craft__guides">
          <path d="M700,0 L700,1000" className="guide guide--centre" />
          <path d="M248,990 L1152,990 M248,978 L248,1000 M1152,978 L1152,1000" className="guide" />
        </g>
        <g className="craft__fill">
          <path d={WING_L} /><path d={WING_R} /><path d={STAB_L} /><path d={STAB_R} /><path d={FUSELAGE} />
          <rect x="513" y="380" width="44" height="118" rx="20" /><rect x="843" y="380" width="44" height="118" rx="20" />
        </g>
        {/* zone tints, over the fill, under the outline */}
        <g className="craft__zones">
          <rect className="zone zone--amber" x="513" y="380" width="44" height="118" rx="20" />
          <path className="zone zone--amber" d="M657,240 L743,240 L743,360 L657,360 Z" />
          <path className="zone zone--amber" d="M676,905 L724,905 L716,958 L700,970 L684,958 Z" />
          <rect className="zone zone--ok" x="612" y="586" width="44" height="40" rx="8" />
        </g>

        <g className="craft__lines">
          <path className="draw" pathLength={1} d={FUSELAGE} style={{'--d': 0} as React.CSSProperties} />
          <path className="draw" pathLength={1} d={WING_L} style={{'--d': 1} as React.CSSProperties} />
          <path className="draw" pathLength={1} d={WING_R} style={{'--d': 1} as React.CSSProperties} />
          <path className="draw" pathLength={1} d={STAB_L} style={{'--d': 2} as React.CSSProperties} />
          <path className="draw" pathLength={1} d={STAB_R} style={{'--d': 2} as React.CSSProperties} />
          <path className="draw" pathLength={1} d={FIN} style={{'--d': 2} as React.CSSProperties} />
          <path className="draw draw--fine" pathLength={1} d={FAIRING} style={{'--d': 3} as React.CSSProperties} />
          <path className="draw draw--fine" pathLength={1} d={COCKPIT} style={{'--d': 3} as React.CSSProperties} />
          {/* engines and intakes */}
          <rect className="draw" pathLength={1} x="513" y="380" width="44" height="118" rx="20" style={{'--d': 2} as React.CSSProperties} />
          <rect className="draw" pathLength={1} x="843" y="380" width="44" height="118" rx="20" style={{'--d': 2} as React.CSSProperties} />
          {/* flaps, ailerons, winglets, door and frame lines */}
          <g className="detail">
            <path d="M760,578 L1080,580 M640,578 L320,580 M1040,574 L1046,588 M360,574 L354,588" />
            <path d="M1130,555 L1152,538 M270,555 L248,538" />
            <path d="M665,180 L735,180 M665,720 L735,720 M520,392 L550,392 M850,392 L880,392" />
          </g>
        </g>

        {/* one inspection sweep, nose to tail */}
        <rect className="craft__scan" x="230" y="0" width="940" height="2" />

        <g className="craft__leaders">
          {ZONES.map(z => (
            <g key={z.id} className={`leader leader--${z.tone}`}>
              <polyline points={z.leader} />
              <circle cx={z.dot[0]} cy={z.dot[1]} r="7" />
            </g>
          ))}
        </g>
      </svg>

      <span className="craft__span m">35.8&nbsp;m span</span>
      <span className="craft__tag"><span className="m">9M-AXX</span> Boeing 737-800, sample data</span>
      {ZONES.map((z, i) => (
        <figcaption
          key={z.id}
          className={`callout callout--${z.side}`}
          style={{'--y': `${z.y / 10}%`, '--i': i} as React.CSSProperties}>
          <span className="callout__ata">{z.ata}</span>
          <span className="callout__part">{z.part}</span>
          <span className={`m m--${z.tone}`}>{z.value}</span>
        </figcaption>
      ))}
    </figure>
  );
}

/** Small top-view aircraft pointing right, for the route strip. */
export function PlaneGlyph() {
  return (
    <path className="plane__glyph" transform="translate(-17 -17) scale(0.7083)" d="M45,24 C45,22.6 43.2,21.7 40.5,21.7 L30,21.6 L20.5,6.5 L16.6,6.5 L22.2,21.5 L11.5,21.4 L7.6,16 L4.8,16 L7.2,24 L4.8,32 L7.6,32 L11.5,26.6 L22.2,26.5 L16.6,41.5 L20.5,41.5 L30,26.4 L40.5,26.3 C43.2,26.3 45,25.4 45,24 Z" />
  );
}
