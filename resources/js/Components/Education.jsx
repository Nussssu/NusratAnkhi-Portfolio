import Section from './Section';

export default function Education({ items, awards, leadership }) {
    if (!items?.length) return null;
    return (
        <Section id="education" n={5} title="Education and recognition">
            <div className="grid gap-10 md:grid-cols-2">
                <ul className="space-y-5">
                    {items.map((e) => (
                        <li key={e.school}>
                            <p className="font-medium">{e.school}</p>
                            <p className="text-sm text-muted">{e.degree}</p>
                            <p className="text-sm text-muted">{e.period} · {e.result}</p>
                        </li>
                    ))}
                </ul>
                <div className="space-y-6">
                    {awards?.length > 0 && (
                        <div>
                            <h3 className="mb-2 text-sm uppercase tracking-[0.15em] text-muted">Awards</h3>
                            <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed marker:text-accent">
                                {awards.map((a) => <li key={a}>{a}</li>)}
                            </ul>
                        </div>
                    )}
                    {leadership?.length > 0 && (
                        <div>
                            <h3 className="mb-2 text-sm uppercase tracking-[0.15em] text-muted">Leadership</h3>
                            <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed marker:text-accent">
                                {leadership.map((a) => <li key={a}>{a}</li>)}
                            </ul>
                        </div>
                    )}
                </div>
            </div>
        </Section>
    );
}
