const CAR_URL = "https://nadoo-traffic-car.vercel.app";

const CHIPS = [
  { label: "부동산", href: "https://nadoo-traffic-realestate.vercel.app" },
  { label: "코인", href: "https://nadoo-traffic-coin.vercel.app" },
] as const;

const linkClass =
  "underline decoration-line underline-offset-4 hover:text-gold";

export function TrafficLightPromo() {
  return (
    <aside
      aria-label="나두 유튜브 신호등"
      className="mt-6 max-w-3xl rounded-lg border border-line bg-card/70 px-3 py-2.5 sm:px-4"
    >
      <p className="text-sm leading-6">
        <a
          href={CAR_URL}
          className={`${linkClass} text-paper`}
          target="_blank"
          rel="noopener noreferrer"
        >
          🚦 자동차 유튜브 신호등
        </a>
      </p>
      <p className="mt-1 text-xs leading-5 text-muted">
        유튜브, 보기 전에 신호등부터 — AI가 볼만한 영상만 골라줘요
      </p>
      <ul className="mt-2 flex flex-wrap gap-1.5">
        {CHIPS.map((chip) => (
          <li key={chip.href}>
            <a
              href={chip.href}
              className="inline-block rounded-full border border-line px-2 py-0.5 text-[11px] leading-4 text-muted hover:border-gold/60 hover:text-gold"
              target="_blank"
              rel="noopener noreferrer"
            >
              {chip.label}
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}
