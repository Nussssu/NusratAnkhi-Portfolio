import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { Arrow } from './icons';

export default function Research({ items, certifications }) {
    if (!items?.length && !certifications?.length) return null;
    return (
        <section id="research" className="mx-auto max-w-6xl px-6 py-24 md:py-32">
            <SectionHeading n={5} label="research and learning" title="Published" em="research" />
            <div className="grid gap-6 lg:grid-cols-2">
                {items?.map((r, i) => (
                    <Reveal key={r.title} delay={0.1 * i} className={`group flex flex-col rounded-3xl border border-line bg-card p-8 transition duration-500 hover:-translate-y-1 hover:border-accent ${i === 0 ? 'lg:row-span-1' : ''}`}>
                        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{r.venue}</p>
                        <h3 className="mt-4 font-display text-3xl leading-tight md:text-4xl">{r.title}</h3>
                        <ul className="mt-6 space-y-2.5 text-base leading-relaxed text-muted">
                            {r.points?.map((pt) => <li key={pt} className="flex gap-3"><span className="mt-2.5 h-px w-4 shrink-0 bg-accent" aria-hidden="true" />{pt}</li>)}
                        </ul>
                        {(r.doi || r.url) && (
                            <div className="mt-auto flex flex-wrap gap-3 pt-8">
                                {r.doi && <a href={`https://doi.org/${r.doi}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition hover:bg-accent">Read paper (DOI) <Arrow width={14} height={14} /></a>}
                                {r.url && <a href={r.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-medium transition hover:border-accent">Code <Arrow width={14} height={14} /></a>}
                            </div>
                        )}
                    </Reveal>
                ))}
            </div>
            {certifications?.length > 0 && (
                <Reveal className="mt-10 flex flex-wrap items-center gap-4 rounded-2xl border border-line p-6">
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Certification</span>
                    {certifications.map((c) => (
                        <span key={c.title} className="font-display text-2xl">
                            {c.url ? <a href={c.url} target="_blank" rel="noreferrer" className="text-accent hover:underline">{c.title}</a> : c.title}
                            <span className="ml-2 font-sans text-base text-muted">· {c.issuer}</span>
                        </span>
                    ))}
                </Reveal>
            )}
        </section>
    );
}
