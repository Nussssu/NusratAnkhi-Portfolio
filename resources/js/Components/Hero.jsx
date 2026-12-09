import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Arrow, Down, Mail, socialIcons } from './icons';
import { useMotionPref } from '../lib/motion';
import HalftonePortrait from './HalftonePortrait';

function useTypewriter(words, enabled) {
    const [text, setText] = useState(words[0] ?? '');
    useEffect(() => {
        if (!enabled || words.length === 0) { setText(words[0] ?? ''); return; }
        let w = 0, i = 0, del = false, t;
        const tick = () => {
            const word = words[w];
            i += del ? -1 : 1;
            setText(word.slice(0, i));
            let wait = del ? 35 : 70;
            if (!del && i === word.length) { del = true; wait = 1600; }
            else if (del && i === 0) { del = false; w = (w + 1) % words.length; wait = 350; }
            t = setTimeout(tick, wait);
        };
        t = setTimeout(tick, 900);
        return () => clearTimeout(t);
    }, [enabled, words.join('|')]);
    return text;
}

const line = { hidden: { y: '110%' }, show: (i) => ({ y: 0, transition: { duration: 0.9, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] } }) };
const fade = (d) => ({ initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay: d, ease: [0.22, 1, 0.36, 1] } });

export default function Hero({ content }) {
    const { on } = useMotionPref();
    const role = useTypewriter(content.roles ?? [content.role], on);
    const [first, ...rest] = content.name.split(' ');
    const last = rest.pop();
    const middle = [first, ...rest].join(' ');
    const initials = (first[0] + last[0]).toUpperCase();

    return (
        <section id="top" className="relative flex min-h-screen flex-col justify-center overflow-hidden px-6 pb-16 pt-36">
            <div aria-hidden="true" className="bg-dots absolute inset-0 -z-10" />
            <motion.div aria-hidden="true" animate={{ y: [0, -24, 0] }} transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -right-24 top-24 -z-10 h-80 w-80 rounded-full bg-accent/20 blur-3xl" />

            <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1fr_auto]">
                <div>
                    <motion.p {...fade(0.05)} className="mb-8 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs uppercase tracking-[0.2em] text-muted">
                        <span className="flex items-center gap-2">
                            <span className="relative flex h-2 w-2">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                            </span>
                            {content.role} @ {content.company.replace(/ \(.*\)/, '')}
                        </span>
                        <span>{content.location}</span>
                    </motion.p>

                    <h1 className="font-display text-[clamp(3.4rem,11vw,9rem)] leading-[0.9] tracking-tight">
                        <span className="block overflow-hidden pb-2">
                            <motion.span custom={0} variants={line} initial="hidden" animate="show" className="block">{middle}</motion.span>
                        </span>
                        <span className="block overflow-hidden pb-3">
                            <motion.em custom={1} variants={line} initial="hidden" animate="show" className="block text-accent">{last}</motion.em>
                        </span>
                    </h1>

                    <motion.p {...fade(0.7)} className="mt-8 h-8 font-mono text-lg text-ink" aria-label={content.roles?.join(', ')}>
                        <span className="text-accent">&gt; </span>{role}<span className="caret text-accent">_</span>
                    </motion.p>
                    <motion.p {...fade(0.85)} className="mt-4 max-w-xl text-lg leading-relaxed text-muted">{content.tagline}</motion.p>

                    <motion.div {...fade(1)} className="mt-10 flex flex-wrap items-center gap-3">
                        <a href="#projects" className="flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-paper transition hover:bg-accent">
                            Explore my work <Down width={16} height={16} />
                        </a>
                        <a href={`mailto:${content.email}`} className="flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-medium transition hover:border-accent">
                            <Mail width={16} height={16} /> Start a conversation
                        </a>
                        {content.cvUrl && (
                            <a href={content.cvUrl} className="flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-medium transition hover:border-accent">
                                Download CV <Arrow width={14} height={14} />
                            </a>
                        )}
                        <span className="ml-1 hidden h-6 w-px bg-line sm:block" />
                        {content.socials.map((s) => {
                            const Icon = socialIcons[s.label];
                            return Icon && (
                                <a key={s.label} href={s.url} target="_blank" rel="noreferrer" aria-label={s.label}
                                    className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-muted transition hover:-translate-y-0.5 hover:border-accent hover:text-accent">
                                    <Icon />
                                </a>
                            );
                        })}
                    </motion.div>
                </div>

                {content.photo ? (
                    <div className="pointer-events-none absolute -right-16 top-28 -z-[5] h-[30rem] w-[30rem] opacity-25 sm:opacity-40 md:right-[2%] md:top-20 md:h-[46rem] md:w-[46rem] lg:opacity-100">
                        <motion.div {...fade(0.3)} className="h-full w-full">
                            <HalftonePortrait src={content.photo} alt={`Portrait of ${content.name}`} />
                        </motion.div>
                    </div>
                ) : (
                    <motion.div {...fade(0.5)} className="relative mx-auto h-72 w-72 md:h-[26rem] md:w-[26rem]">
                                        <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full animate-[spin_28s_linear_infinite] text-muted" aria-hidden="true">
                                            <defs><path id="circ" d="M100,100 m-86,0 a86,86 0 1,1 172,0 a86,86 0 1,1 -172,0" /></defs>
                                            <text fontSize="10.5" textLength="536" lengthAdjust="spacing" fill="currentColor" className="font-mono uppercase">
                                                <textPath href="#circ" textLength="536" lengthAdjust="spacing">{`${content.role} • ${content.location} • `}</textPath>
                                            </text>
                                        </svg>
                                        {content.photo ? (
                                            <div className="absolute inset-10"><HalftonePortrait src={content.photo} alt={`Portrait of ${content.name}`} /></div>
                                        ) : (
                                            <div className="absolute inset-8 flex items-center justify-center overflow-hidden rounded-full border border-line bg-card font-display text-7xl text-accent md:text-8xl" aria-hidden="true">{initials}</div>
                                        )}
                                    </motion.div>
                )}
            </div>

            <motion.a href="#about" {...fade(1.3)} className="mx-auto mt-16 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-muted hover:text-ink">
                Scroll to discover <Down width={14} height={14} className="animate-bounce" />
            </motion.a>
        </section>
    );
}
