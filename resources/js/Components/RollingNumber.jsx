import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { useMotionPref } from '../lib/motion';

const strip = Array.from({ length: 20 }, (_, i) => i % 10);

function Digit({ d, run, delay }) {
    return (
        <span className="relative inline-block h-[1.1em] overflow-hidden align-bottom leading-[1.1]" aria-hidden="true">
            <span className="invisible">{d}</span>
            <motion.span
                className="absolute inset-x-0 top-0 flex flex-col items-center"
                initial={false}
                animate={{ y: run ? `-${(d + 10) * 5}%` : '0%' }}
                transition={{ duration: 1.6, delay, ease: [0.16, 1, 0.3, 1] }}
            >
                {strip.map((n, i) => <span key={i} className="block h-[1.1em] leading-[1.1]">{n}</span>)}
            </motion.span>
        </span>
    );
}

export default function RollingNumber({ value, decimals = 0, suffix = '' }) {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: '-60px' });
    const { on } = useMotionPref();
    const text = value.toFixed(decimals) + suffix;
    let n = 0;
    return (
        <span ref={ref} aria-label={text} className="inline-flex">
            {text.split('').map((ch, i) => (
                /\d/.test(ch)
                    ? <Digit key={i} d={Number(ch)} run={inView || !on} delay={0.08 * n++} />
                    : <span key={i} aria-hidden="true">{ch}</span>
            ))}
        </span>
    );
}
