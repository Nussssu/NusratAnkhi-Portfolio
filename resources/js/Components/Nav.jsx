import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MotionToggle, ThemeToggle } from './Toggles';
import { Arrow } from './icons';

const links = [
    ['About', 'about'],
    ['Experience', 'experience'],
    ['Skills', 'skills'],
    ['Projects', 'projects'],
    ['Research', 'research'],
    ['Contact', 'contact'],
];

export default function Nav({ name, email }) {
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState('');

    useEffect(() => {
        const obs = new IntersectionObserver(
            (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
            { rootMargin: '-45% 0px -50% 0px' },
        );
        links.forEach(([, id]) => { const el = document.getElementById(id); el && obs.observe(el); });
        return () => obs.disconnect();
    }, []);

    return (
        <motion.header
            initial={{ y: -40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="fixed left-1/2 top-4 z-50 w-[min(94%,66rem)] -translate-x-1/2"
        >
            <nav aria-label="Primary" className="flex items-center justify-between rounded-2xl border border-line bg-paper/70 px-4 py-2.5 backdrop-blur-xl">
                <a href="#top" className="font-display text-2xl leading-none">{name}</a>
                <ul className="hidden items-center gap-1 md:flex">
                    {links.map(([label, id]) => (
                        <li key={id}>
                            <a
                                href={`#${id}`}
                                className={`rounded-full px-3 py-1.5 text-sm transition ${active === id ? 'bg-ink text-paper' : 'text-muted hover:text-ink'}`}
                            >
                                {label}
                            </a>
                        </li>
                    ))}
                </ul>
                <div className="flex items-center gap-2">
                    <MotionToggle />
                    <ThemeToggle />
                    <a href={`mailto:${email}`} className="hidden items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-sm font-medium text-paper transition hover:opacity-90 sm:flex">
                        Let&rsquo;s talk <Arrow width={14} height={14} />
                    </a>
                    <button
                        type="button"
                        aria-expanded={open}
                        aria-controls="mobile-menu"
                        onClick={() => setOpen(!open)}
                        className="rounded-full border border-line px-3 py-1.5 text-sm md:hidden"
                    >
                        {open ? 'Close' : 'Menu'}
                    </button>
                </div>
            </nav>
            <AnimatePresence>
                {open && (
                    <motion.ul
                        id="mobile-menu"
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        className="mt-2 rounded-2xl border border-line bg-paper/90 p-3 backdrop-blur-xl md:hidden"
                    >
                        {links.map(([label, id]) => (
                            <li key={id}>
                                <a href={`#${id}`} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2.5 text-muted hover:text-ink">{label}</a>
                            </li>
                        ))}
                        <li>
                            <a href={`mailto:${email}`} className="mt-1 block rounded-lg bg-accent px-3 py-2.5 text-center font-medium text-paper">Let&rsquo;s talk</a>
                        </li>
                    </motion.ul>
                )}
            </AnimatePresence>
        </motion.header>
    );
}
