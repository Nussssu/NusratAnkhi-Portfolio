import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import RollingNumber from './RollingNumber';

export default function About({ about, stats }) {
    if (!about?.length) return null;
    return (
        <section id="about" className="mx-auto max-w-6xl px-6 py-24 md:py-32">
            <SectionHeading n={1} label="about" title="A little" em="about me" />
            <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
                <div className="space-y-6">
                    <Reveal><p className="font-display text-3xl leading-snug md:text-4xl">{about[0]}</p></Reveal>
                    {about.slice(1).map((p, i) => (
                        <Reveal key={p} delay={0.1 * (i + 1)}><p className="max-w-2xl text-lg leading-relaxed text-muted">{p}</p></Reveal>
                    ))}
                </div>
                <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line">
                    {stats?.map((s, i) => (
                        <Reveal key={s.label} delay={0.08 * i} className="bg-paper p-6">
                            <dd className="font-display text-5xl text-accent md:text-6xl"><RollingNumber value={s.value} decimals={s.decimals} suffix={s.suffix} /></dd>
                            <dt className="mt-2 font-mono text-[11px] uppercase tracking-[0.15em] text-muted">{s.label}</dt>
                        </Reveal>
                    ))}
                </dl>
            </div>
        </section>
    );
}
