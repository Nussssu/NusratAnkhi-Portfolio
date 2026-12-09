import { useEffect, useRef, useState } from 'react';
import { animate, useInView } from 'motion/react';
import { useMotionPref } from '../lib/motion';

export default function CountUp({ value, decimals = 0, suffix = '' }) {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: '-60px' });
    const { on } = useMotionPref();
    const [n, setN] = useState(on ? 0 : value);

    useEffect(() => {
        if (!inView) return;
        if (!on) { setN(value); return; }
        const c = animate(0, value, { duration: 1.6, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setN(v) });
        return () => c.stop();
    }, [inView, on, value]);

    return <span ref={ref}>{n.toFixed(decimals)}{suffix}</span>;
}
