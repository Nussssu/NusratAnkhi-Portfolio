import { motion } from 'motion/react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const chip = { hidden: { opacity: 0, scale: 0.85 }, show: { opacity: 1, scale: 1 } };

export default function Skills({ items }) {
    if (!items?.length) return null;
    return (
        <section id="skills" className="mx-auto max-w-6xl px-6 py-24 md:py-32">
            <SectionHeading n={3} label="skills" title="The" em="toolbox" />
            <div className="grid gap-5 md:grid-cols-3">
                {items.map((g, i) => (
                    <Reveal key={g.group} delay={0.1 * i} className="rounded-2xl border border-line bg-card p-6 transition hover:border-accent">
                        <h3 className="mb-5 font-mono text-sm text-accent">&gt; {g.group.toLowerCase().replace(/[^a-z]+/g, '_')}_</h3>
                        <motion.ul
                            initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }}
                            transition={{ staggerChildren: 0.04 }}
                            className="flex flex-wrap gap-2"
                        >
                            {g.items.map((s) => (
                                <motion.li key={s} variants={chip} className="rounded-md border border-line px-3 py-1.5 font-mono text-xs transition hover:border-accent hover:text-accent">{s}</motion.li>
                            ))}
                        </motion.ul>
                    </Reveal>
                ))}
            </div>
        </section>
    );
}
