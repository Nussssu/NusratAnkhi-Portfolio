export default function Marquee({ skills }) {
    const items = [...new Set((skills ?? []).flatMap((g) => g.items))];
    if (!items.length) return null;
    const row = (
        <ul className="flex shrink-0 items-center gap-10 pr-10">
            {items.map((s) => (
                <li key={s} className="flex items-center gap-10 font-display text-4xl text-muted/70 md:text-5xl">
                    {s}<span className="text-accent" aria-hidden="true">✦</span>
                </li>
            ))}
        </ul>
    );
    return (
        <div className="marquee overflow-hidden border-y border-line py-6" aria-label="Skills">
            <div className="marquee-track flex w-max">{row}<div aria-hidden="true">{row}</div></div>
        </div>
    );
}
