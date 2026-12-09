import { useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

export default function CursorGlow() {
    const x = useMotionValue(-500);
    const y = useMotionValue(-500);
    const sx = useSpring(x, { stiffness: 90, damping: 22 });
    const sy = useSpring(y, { stiffness: 90, damping: 22 });

    useEffect(() => {
        const move = (e) => { x.set(e.clientX - 300); y.set(e.clientY - 300); };
        window.addEventListener('pointermove', move, { passive: true });
        return () => window.removeEventListener('pointermove', move);
    }, [x, y]);

    return (
        <motion.div
            aria-hidden="true"
            style={{ x: sx, y: sy, background: 'radial-gradient(circle, var(--glow), transparent 65%)' }}
            className="pointer-events-none fixed left-0 top-0 z-0 hidden h-[600px] w-[600px] [@media(pointer:fine)]:block"
        />
    );
}
