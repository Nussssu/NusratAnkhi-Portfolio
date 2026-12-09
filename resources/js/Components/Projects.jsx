import Section from './Section';

export default function Projects({ items }) {
    if (!items?.length) return null;
    return (
        <Section id="projects" n={3} title="Projects">
            <div className="grid gap-6 md:grid-cols-2">
                {items.map((p) => (
                    <article key={p.title} className="flex flex-col rounded-2xl border border-line bg-card p-6 transition hover:border-accent">
                        <h3 className="font-display text-xl font-semibold">{p.title}</h3>
                        {p.stack?.length > 0 && (
                            <p className="mt-2 text-sm text-accent">{p.stack.join(' · ')}</p>
                        )}
                        <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted marker:text-accent">
                            {p.points?.map((pt) => <li key={pt}>{pt}</li>)}
                        </ul>
                        {p.url && (
                            <a href={p.url} target="_blank" rel="noreferrer" className="mt-auto pt-5 text-sm font-medium text-accent hover:underline">
                                View on GitHub &rarr;
                            </a>
                        )}
                    </article>
                ))}
            </div>
        </Section>
    );
}
