import { useState } from 'react';
import ThemeToggle from './ThemeToggle';

const links = [
    ['Experience', '#experience'],
    ['Skills', '#skills'],
    ['Projects', '#projects'],
    ['Research', '#research'],
    ['Education', '#education'],
    ['Contact', '#contact'],
];

export default function Nav({ name }) {
    const [open, setOpen] = useState(false);

    return (
        <header className="sticky top-0 z-40 border-b border-line bg-paper/85 backdrop-blur">
            <nav aria-label="Primary" className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3">
                <a href="#top" className="font-display text-lg font-semibold">{name}</a>
                <ul className="hidden items-center gap-6 text-sm text-muted md:flex">
                    {links.map(([label, href]) => (
                        <li key={href}><a href={href} className="transition hover:text-ink">{label}</a></li>
                    ))}
                    <li><ThemeToggle /></li>
                </ul>
                <div className="flex items-center gap-2 md:hidden">
                    <ThemeToggle />
                    <button
                        type="button"
                        aria-expanded={open}
                        aria-controls="mobile-menu"
                        onClick={() => setOpen(!open)}
                        className="rounded-full border border-line px-3 py-1.5 text-sm"
                    >
                        Menu
                    </button>
                </div>
            </nav>
            {open && (
                <ul id="mobile-menu" className="border-t border-line px-5 py-3 text-sm md:hidden">
                    {links.map(([label, href]) => (
                        <li key={href}>
                            <a href={href} onClick={() => setOpen(false)} className="block py-2 text-muted">{label}</a>
                        </li>
                    ))}
                </ul>
            )}
        </header>
    );
}
