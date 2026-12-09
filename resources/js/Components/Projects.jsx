import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { Arrow } from './icons';

function spot(e) {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`);
}

export default function Projects({ items }) {
    if (!items?.length) return null;
    return (
        <section id="projects" className="mx-auto max-w-6xl px-6 py-24 md:py-32">
            <SectionHeading n={4} label="selected work" title="Things I have" em="built" />
            <div className="border-t border-line">
                {items.map((p, i) => (
                    <Reveal key={p.title} delay={0.04}>
                        <article onMouseMove={spot} className="group relative grid gap-6 overflow-hidden border-b border-line px-2 py-10 md:grid-cols-[4rem_1fr_1.1fr] md:gap-10 md:px-6">
                            <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                                style={{ background: 'radial-gradient(420px circle at var(--x,50%) var(--y,50%), var(--glow), transparent 60%)' }} />
                            <span className="relative font-mono text-sm text-accent">{String(i + 1).padStart(2, '0')}</span>
                            <div className="relative">
                                <h3 className="font-display text-4xl leading-tight transition-transform duration-500 group-hover:translate-x-2 md:text-5xl">{p.title}</h3>
                                {p.stack?.length > 0 && (
                                    <ul className="mt-5 flex flex-wrap gap-2">
                                        {p.stack.map((s) => <li key={s} className="rounded-full border border-line px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-muted">{s}</li>)}
                                    </ul>
                                )}
                            </div>
                            <div className="relative">
                                <ul className="space-y-2.5 text-base leading-relaxed text-muted">
                                    {p.points?.map((pt) => (
                                        <li key={pt} className="flex gap-3"><span className="mt-2.5 h-px w-4 shrink-0 bg-accent" aria-hidden="true" />{pt}</li>
                                    ))}
                                </ul>
                                {p.url && (
                                    <a href={p.url} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 border-b border-ink pb-1 text-sm font-medium transition hover:border-accent hover:text-accent">
                                        View on GitHub <Arrow width={14} height={14} />
                                    </a>
                                )}
                            </div>
                        </article>
                    </Reveal>
                ))}
            </div>
        </section>
    );
}
