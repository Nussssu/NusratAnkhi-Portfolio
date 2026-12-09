import { useEffect, useState } from 'react';
import { Moon, Pulse, Sun } from './icons';
import { useMotionPref } from '../lib/motion';

const btn = 'flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition hover:border-accent hover:text-ink';

export function ThemeToggle() {
    const [dark, setDark] = useState(true);
    useEffect(() => { setDark(document.documentElement.classList.contains('dark')); }, []);
    const toggle = () => {
        const next = !dark;
        document.documentElement.classList.toggle('dark', next);
        try { localStorage.setItem('theme', next ? 'dark' : 'light'); } catch (e) {}
        setDark(next);
    };
    return (
        <button type="button" onClick={toggle} className={btn} aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}>
            {dark ? <Sun /> : <Moon />}
        </button>
    );
}

export function MotionToggle() {
    const { on, toggle } = useMotionPref();
    return (
        <button type="button" onClick={toggle} className={btn} aria-pressed={!on} aria-label={on ? 'Turn motion off' : 'Turn motion on'} title={on ? 'Motion on' : 'Motion off'}>
            <Pulse className={on ? '' : 'opacity-40'} />
        </button>
    );
}
