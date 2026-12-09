import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function Education({ items, awards, leadership }) {
    if (!items?.length) return null;
    const list = (arr) => (
        <ul className="space-y-3 text-base leading-relaxed text-muted">
            {arr.map((a) => <li key={a} className="flex gap-3"><span className="mt-2.5 h-px w-4 shrink-0 bg-accent" aria-hidden="true" />{a}</li>)}
        </ul>
    );
    return (
        <section id="education" className="mx-auto max-w-6xl px-6 py-24 md:py-32">
            <SectionHeading n={6} label="education" title="Learning &" em="recognition" />
            <div className="grid gap-12 lg:grid-cols-2">
                <ul className="space-y-8">
                    {items.map((e, i) => (
                        <Reveal as="li" key={e.school} delay={0.08 * i} className="border-l border-line pl-6 transition hover:border-accent">
                            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{e.period}</p>
                            <p className="mt-2 font-display text-3xl">{e.school}</p>
                            <p className="mt-1 text-muted">{e.degree} · {e.result}</p>
                        </Reveal>
                    ))}
                </ul>
                <div className="space-y-10">
                    {awards?.length > 0 && <Reveal><h3 className="mb-4 font-mono text-sm text-accent">&gt; awards_</h3>{list(awards)}</Reveal>}
                    {leadership?.length > 0 && <Reveal delay={0.1}><h3 className="mb-4 font-mono text-sm text-accent">&gt; leadership_</h3>{list(leadership)}</Reveal>}
                </div>
            </div>
        </section>
    );
}
