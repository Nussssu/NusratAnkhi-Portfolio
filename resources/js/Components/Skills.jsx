import Section from './Section';

export default function Skills({ items }) {
    if (!items?.length) return null;
    return (
        <Section id="skills" n={2} title="Skills">
            <div className="grid gap-8 md:grid-cols-3">
                {items.map((g) => (
                    <div key={g.group}>
                        <h3 className="mb-3 text-sm uppercase tracking-[0.15em] text-muted">{g.group}</h3>
                        <ul className="flex flex-wrap gap-2">
                            {g.items.map((s) => (
                                <li key={s} className="rounded-full border border-line bg-card px-3 py-1 text-sm">{s}</li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </Section>
    );
}
