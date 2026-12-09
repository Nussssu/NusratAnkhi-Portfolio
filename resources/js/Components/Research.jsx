import Section from './Section';

export default function Research({ items, certifications }) {
    if (!items?.length && !certifications?.length) return null;
    return (
        <Section id="research" n={4} title="Research and learning">
            <div className="space-y-8">
                {items?.map((r) => (
                    <article key={r.title} className="border-b border-line pb-8 last:border-0">
                        <p className="text-sm text-accent">{r.venue}</p>
                        <h3 className="mt-1 font-display text-xl font-semibold leading-snug">{r.title}</h3>
                        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted marker:text-accent">
                            {r.points?.map((pt) => <li key={pt}>{pt}</li>)}
                        </ul>
                        <p className="mt-3 flex flex-wrap gap-4 text-sm font-medium">
                            {r.doi && (
                                <a href={`https://doi.org/${r.doi}`} target="_blank" rel="noreferrer" className="text-accent hover:underline">DOI: {r.doi}</a>
                            )}
                            {r.url && (
                                <a href={r.url} target="_blank" rel="noreferrer" className="text-accent hover:underline">Code &rarr;</a>
                            )}
                        </p>
                    </article>
                ))}
                {certifications?.length > 0 && (
                    <div>
                        <h3 className="mb-3 text-sm uppercase tracking-[0.15em] text-muted">Certifications</h3>
                        <ul className="space-y-2">
                            {certifications.map((c) => (
                                <li key={c.title}>
                                    {c.url ? (
                                        <a href={c.url} target="_blank" rel="noreferrer" className="text-accent hover:underline">{c.title}</a>
                                    ) : (
                                        <span className="font-medium">{c.title}</span>
                                    )}
                                    <span className="text-muted"> · {c.issuer}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
        </Section>
    );
}
