type PreviewKind = 'queue' | 'flow' | 'voice' | 'social' | 'churn';

const queue = [
  { name: 'Babatunde A.', issue: 'Third call this week, no data', score: 94 },
  { name: 'Hauwa M.', issue: 'Charged twice for a bundle', score: 71 },
  { name: 'Chidi O.', issue: 'Slow network in Yaba', score: 38 },
];

const posts = [
  { from: 'X', text: 'Never again. Three calls, no fix.', tone: 'Critical' },
  { from: 'Facebook', text: 'My airtime vanished overnight', tone: 'High' },
  { from: 'Reddit', text: 'Is the network down in Ibadan?', tone: 'Medium' },
];

const regions = [
  { name: 'Lagos', value: 82 },
  { name: 'Kano', value: 64 },
  { name: 'Rivers', value: 47 },
  { name: 'Oyo', value: 31 },
];

function Queue() {
  return (
    <ul className="w-full divide-y divide-[#262626]">
      {queue.map(({ name, issue, score }) => (
        <li key={name} className="flex items-center justify-between gap-4 py-2.5">
          <div className="min-w-0">
            <p className="text-sm font-semibold text-[#FAFAFA]">{name}</p>
            <p className="truncate text-[13px] text-[#A3A3A3]">{issue}</p>
          </div>
          <span
            className={`rounded-md px-2 py-1 font-mono text-sm ${
              score > 90 ? 'bg-[#FACC15] text-black' : 'bg-[#262626] text-[#FAFAFA]'
            }`}
          >
            {score}
          </span>
        </li>
      ))}
    </ul>
  );
}

function Flow() {
  const steps = [
    ['Calls', 'Social posts'],
    ['ORCA scores the risk'],
    ['Resolve', 'Escalate', 'Retain'],
  ];
  return (
    <div className="flex w-full items-center justify-between gap-2 sm:gap-6">
      {steps.map((items, i) => (
        <div key={items[0]} className="contents">
          {i > 0 && <span aria-hidden className="h-px flex-1 bg-[#FACC15]/50" />}
          <div className="flex flex-col gap-2">
            {items.map((item) => (
              <span
                key={item}
                className={`rounded-lg px-3 py-2 text-center text-xs sm:text-sm font-medium ${
                  i === 1 ? 'bg-[#FACC15] text-black' : 'border border-[#333] text-[#FAFAFA]'
                }`}
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function Voice() {
  return (
    <div className="w-full space-y-2.5 text-sm">
      <p className="mr-10 rounded-xl bg-[#262626] px-4 py-2.5 text-[#FAFAFA]">
        My data finished in one day. This is the third time.
      </p>
      <p className="ml-10 rounded-xl bg-[#FACC15] px-4 py-2.5 text-black">
        I can see the bundle you bought on Monday. Let me check the usage.
      </p>
    </div>
  );
}

function Social() {
  return (
    <ul className="w-full divide-y divide-[#262626]">
      {posts.map(({ from, text, tone }) => (
        <li key={from} className="flex items-center justify-between gap-3 py-2.5 text-[13px]">
          <p className="min-w-0 truncate text-[#FAFAFA]">
            <span className="mr-2 text-[#A3A3A3]">{from}</span>
            {text}
          </p>
          <span className={tone === 'Critical' ? 'text-[#FACC15]' : 'text-[#A3A3A3]'}>{tone}</span>
        </li>
      ))}
    </ul>
  );
}

function Churn() {
  return (
    <ul className="w-full space-y-3">
      {regions.map(({ name, value }) => (
        <li key={name} className="flex items-center gap-3 text-[13px]">
          <span className="w-12 text-[#A3A3A3]">{name}</span>
          <span className="h-2.5 flex-1 rounded-full bg-[#262626]">
            <span className="block h-full rounded-full bg-[#FACC15]" style={{ width: `${value}%` }} />
          </span>
          <span className="w-6 text-right font-mono text-[#FAFAFA]">{value}</span>
        </li>
      ))}
    </ul>
  );
}

const previews: Record<PreviewKind, { label: string; Body: () => React.JSX.Element }> = {
  queue: { label: 'Example agent queue, sorted by churn score', Body: Queue },
  flow: { label: 'Calls and social posts are scored, then resolved, escalated or retained', Body: Flow },
  voice: { label: 'Example voice call transcript', Body: Voice },
  social: { label: 'Example social complaints, sorted by urgency', Body: Social },
  churn: { label: 'Example churn risk by region', Body: Churn },
};

/** Sample data drawn in the product's own style. */
export default function ProductPreview({ kind, className = '' }: { kind: PreviewKind; className?: string }) {
  const { label, Body } = previews[kind];
  return (
    <div role="img" aria-label={label} className={`flex items-center bg-[#0F0F0F] p-5 sm:p-7 ${className}`}>
      <Body />
    </div>
  );
}
