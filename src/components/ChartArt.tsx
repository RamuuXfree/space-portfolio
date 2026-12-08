export function Compass({ size = 46 }: { size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      stroke="currentColor"
    >
      <circle cx="40" cy="40" r="28" />
      <circle cx="40" cy="40" r="23" strokeDasharray="1 3" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
        <g key={angle} transform={`rotate(${angle} 40 40)`}>
          <path
            d={i % 2 ? 'M40 20l4 20h-8z' : 'M40 3l6 37H34z'}
            fill="var(--compass-paper, #f4e7c7)"
          />
          <path d={i % 2 ? 'M40 20v20h4z' : 'M40 3v37h6z'} fill="currentColor" />
        </g>
      ))}
      <circle cx="40" cy="40" r="3" fill="currentColor" />
    </svg>
  );
}

const palm = (
  <g>
    <path d="M50 55q10-22 5-34l3-1q6 19-4 36z" />
    <path
      d="M56 22Q40 10 32 26q12-6 24-4Q39 24 39 36q8-9 17-14Q46 7 39 13q9 2 17 9Q57 5 67 8l-11 14q11-14 23-5l-23 5q15-5 19 10z"
      fill="#66704c"
    />
  </g>
);
const peaks = (
  <g>
    <path d="m14 56 22-31 13 14 14-25 30 41-37 8z" />
    <path
      d="m36 25-4 20 8-7 9 1m14-25-7 29 9-12 6 7 4-6m-20 9-8 14m18-14-7 13m11-9-5 8"
      fill="none"
    />
  </g>
);
const tower = (
  <g>
    <path d="m38 57 7-34h14l8 35zM42 22v-5h20v5zM46 16V7h12v10zM42 7l10-7 10 7z" />
    <path d="m43 39 18-6 1 7-21 7z" fill="#95714c" />
    <path d="M51 17V7m1 18v6m0 19v7" fill="none" />
  </g>
);
const fort = (
  <g>
    <path d="M19 55V34l8-1v-7h5v6h7v24m0-4V23l7-7 7 7v28m0 2V30h8v-8h6v9h6v24m0-1V40h9v16z" />
    <path d="m37 23 9-12 9 12zM24 40v3m6-4v4m15-15v5m16 5v6m-16 11v-9q3-8 6 0v10" fill="#80694a" />
  </g>
);
const sail = (
  <g>
    <path d="M22 48q26 8 58-1L69 58l-34-1z" fill="#997b50" />
    <path d="M53 49V6l-27 37q12-3 27 2zM57 13q6 20 20 29l-20 1z" />
    <path d="m50 17-17 23m14-15-8 11" fill="none" />
  </g>
);
const port = (
  <g>
    <path d="M21 54V40h17v14m-21-14 12-13 13 13zm19 15V36h18v19m-21-19 12-12 13 12zm24 15h24v4H58zm4 4v6m13-6v5" />
    <path d="M45 46v8m-18-8v5m37-3V21l12 4-12 4" fill="#9c3028" />
  </g>
);
const landmarks = [palm, peaks, tower, fort, sail, port];

export function Island({ index }: { index: number }) {
  const coast =
    'M8 56l7-4 8 1 5-5 13 2 8-4 13 3 6-3 7 5 10 1 5 4 10 2-6 5-15 2-8 4-12-2-10 3-9-2-12 1-7-5-10-1z';
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 110 78"
      width="110"
      height="78"
      fill="#d6c595"
      stroke="#544e37"
      strokeWidth="1.4"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path d={coast} transform={`rotate(${index * 3 - 6} 52 56)`} />
      <path
        d="m6 65 12 2 8 4 16 1m17 1 17-2 7-3 11-1M10 57l12 2m65 1 7-1m-65 5 13 2m15-5 9 1"
        fill="none"
        strokeWidth=".9"
      />
      {landmarks[index]}
      {index === 0 && <g transform="translate(93 20) scale(-.65 .65)">{palm}</g>}
    </svg>
  );
}
