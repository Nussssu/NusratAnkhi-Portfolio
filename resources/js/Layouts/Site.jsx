import Nav from '../Components/Nav';
import ProgressBar from '../Components/ProgressBar';
import CursorGlow from '../Components/CursorGlow';
import { MotionProvider } from '../lib/motion';

export default function Site({ name, email, children }) {
    return (
        <MotionProvider>
            <ProgressBar />
            <CursorGlow />
            <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[70] focus:rounded focus:bg-accent focus:px-3 focus:py-2 focus:text-paper">
                Skip to content
            </a>
            <Nav name={name} email={email} />
            <main className="relative z-10">{children}</main>
            <footer className="relative z-10 border-t border-line px-6 py-10 text-center font-mono text-xs uppercase tracking-[0.2em] text-muted">
                &copy; {new Date().getFullYear()} {name}
            </footer>
        </MotionProvider>
    );
}
