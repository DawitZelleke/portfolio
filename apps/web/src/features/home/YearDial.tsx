/**
 * The Ethiopian year 2019 as a dial: thirteen months round the outside, the
 * thirty days of the moon inside. The positions are fixed facts about one year.
 * No date is calculated here; 13thmonth.ca does that.
 */
const MONTHS = [
  'Meskerem', 'Tikimt', 'Hidar', 'Tahsas', 'Tir', 'Yekatit',
  'Megabit', 'Miyazya', 'Ginbot', 'Sene', 'Hamle', 'Nehase',
];
const DAY = 360 / 366; // 2019 is a leap year, so Pagume has six days
const EASTER = (7 * 30 + 23.5) * DAY; // Miyazya 24
const PAGUME = (12 * 30 + 3) * DAY;

const OUTER = 430;
const INNER = 344;
const MOONS = 290;
const CENTRE = 236;

const at = (angle: number, r: number) => {
  const t = ((angle - 90) * Math.PI) / 180;
  return `${(r * Math.cos(t)).toFixed(2)} ${(r * Math.sin(t)).toFixed(2)}`;
};

const arc = (from: number, to: number, r: number) =>
  `M${at(from, r)}A${r} ${r} 0 0 ${to > from ? 1 : 0} ${at(to, r)}`;

const wedge = (from: number, to: number) =>
  `${arc(from, to, OUTER)}L${at(to, INNER)}A${INNER} ${INNER} 0 0 0 ${at(from, INNER)}Z`;

/** Text on the ring, flipped on the lower half so it never reads upside down. */
function RingText({
  id,
  angle,
  r,
  className,
  children,
}: {
  id: string;
  angle: number;
  r: number;
  className: string;
  children: string;
}) {
  const low = angle > 90 && angle < 270;
  return (
    <>
      <path
        id={id}
        fill="none"
        d={low ? arc(angle + 45, angle - 45, r) : arc(angle - 45, angle + 45, r)}
      />
      <text className={className} textAnchor="middle" dominantBaseline="central">
        <textPath href={`#${id}`} startOffset="50%">
          {children}
        </textPath>
      </text>
    </>
  );
}

/** One day of the moon, 1 to 30: full on day 15, dark on day 30. */
function Moon({ day }: { day: number }) {
  const r = 23;
  const waning = day > 15;
  const phase = (waning ? 30 - day : day) / 30;
  const rx = Math.abs(Math.cos(2 * Math.PI * phase)) * r;
  return (
    <g transform={`rotate(${(day - 0.5) * 12}) translate(0 ${-MOONS})`}>
      <circle r={r} className="fill-accent-bright" />
      {day < 30 && (
        <path
          className="fill-moon"
          transform={waning ? 'scale(-1 1)' : undefined}
          d={`M0 ${-r}A${r} ${r} 0 0 1 0 ${r}A${rx.toFixed(2)} ${r} 0 0 ${phase > 0.25 ? 1 : 0} 0 ${-r}Z`}
        />
      )}
    </g>
  );
}

export function YearDial({ className = '' }: { className?: string }) {
  const [easterX, easterY] = at(EASTER, OUTER).split(' ');
  return (
    <svg
      viewBox="-500 -500 1000 1000"
      role="img"
      aria-label="The Ethiopian year drawn as a dial: twelve months of thirty days, a short thirteenth month, and Easter marked in the eighth month. In 2027 Ethiopian Easter is May 2."
      className={`font-sans ${className}`}
    >
      {MONTHS.map((name, i) => {
        const from = i * 30 * DAY;
        const to = from + 30 * DAY;
        return (
          <g key={name}>
            <path
              d={wedge(from, to)}
              className={`stroke-ink ${i % 2 ? 'fill-surface-2' : 'fill-surface'}`}
              strokeWidth={1.5}
            />
            <RingText
              id={`month-${i}`}
              angle={(from + to) / 2}
              r={(OUTER + INNER) / 2}
              className="fill-ink text-[34px] font-medium"
            >
              {name}
            </RingText>
          </g>
        );
      })}
      <path d={wedge(360 * DAY, 360)} className="fill-wax stroke-ink" strokeWidth={1.5} />

      <circle r={INNER} className="fill-footer" />
      <g className="dial-moon">
        {Array.from({ length: 30 }, (_, i) => (
          <Moon key={i} day={i + 1} />
        ))}
      </g>
      <circle r={CENTRE} className="fill-canvas" />

      <text textAnchor="middle" y={-52} className="fill-ink-soft text-[40px] font-medium">
        Ethiopian Easter
      </text>
      <text textAnchor="middle" y={38} className="fill-ink text-[92px] font-semibold">
        May 2
      </text>
      <text textAnchor="middle" y={98} className="fill-ink-soft text-[40px] font-medium">
        2027
      </text>

      <circle cx={easterX} cy={easterY} r={17} className="fill-easter" />
      <RingText id="label-easter" angle={EASTER} r={474} className="fill-easter text-[38px] font-semibold">
        Easter
      </RingText>
      <RingText id="label-pagume" angle={PAGUME} r={462} className="fill-ink text-[38px] font-semibold">
        The 13th month
      </RingText>
    </svg>
  );
}
