import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function Experience({ items }) {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] });
    const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 26 });
    if (!items?.length) return null;
    return (
        <section id="experience" className="mx-auto max-w-6xl px-6 py-24 md:py-32">
            <SectionHeading n={2} label="experience" title="Where I" em="build" />
            <div ref={ref} className="relative pl-8 md:pl-12">
                <span aria-hidden="true" className="absolute left-0 top-2 h-[calc(100%-1rem)] w-px bg-line" />
                <motion.span aria-hidden="true" style={{ scaleY }} className="absolute left-0 top-2 h-[calc(100%-1rem)] w-px origin-top bg-accent" />
                <ol className="space-y-14">
                    {items.map((e, i) => (
                        <Reveal as="li" key={e.title + e.period} delay={0.05 * i} className="relative">
                            <span aria-hidden="true" className="absolute -left-[2.45rem] top-3 h-3 w-3 rounded-full border-2 border-accent bg-paper md:-left-[3.45rem]" />
                            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{e.period}</p>
                            <h3 className="mt-2 font-display text-4xl md:text-5xl">{e.title}</h3>
                            <p className="mt-1 text-muted">{e.org}</p>
                            <p className="mt-4 max-w-2xl text-lg leading-relaxed">{e.summary}</p>
                        </Reveal>
                    ))}
                </ol>
            </div>
        </section>
    );
}
