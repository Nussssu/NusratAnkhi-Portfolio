import Section from './Section';

export default function Experience({ items }) {
    if (!items?.length) return null;
    return (
        <Section id="experience" n={1} title="Experience">
            <ol className="relative space-y-10 border-l border-line pl-8">
                {items.map((e) => (
                    <li key={e.title + e.period} className="relative">
                        <span className="absolute -left-[2.45rem] top-2 h-3 w-3 rounded-full bg-accent" aria-hidden="true" />
                        <p className="text-sm text-accent">{e.period}</p>
                        <h3 className="font-display text-2xl font-semibold">{e.title}</h3>
                        <p className="text-muted">{e.org}</p>
                        <p className="mt-2 max-w-2xl leading-relaxed">{e.summary}</p>
                    </li>
                ))}
            </ol>
        </Section>
    );
}
