const items = [
  "Delivery across Nigeria",
  "Packed in the Steez bag",
  "Order by Instagram DM",
  "Always Stay Steezy",
  "Caution: Authentic Energy",
  "New drops every season",
];

export function Marquee() {
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden border-y border-line bg-coal py-3">
      <div className="marquee flex w-max whitespace-nowrap">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center" aria-hidden={k === 1}>
            {row.map((t, i) => (
              <span key={i} className="eyebrow flex items-center gap-6 px-3 text-bone/80">
                {t}
                <span className="text-steez">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
