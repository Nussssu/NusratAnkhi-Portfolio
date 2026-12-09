import Nav from '../Components/Nav';

export default function Site({ name, children }) {
    return (
        <div className="min-h-screen">
            <a href="#experience" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:rounded focus:bg-accent focus:px-3 focus:py-2 focus:text-paper">
                Skip to content
            </a>
            <Nav name={name} />
            <main>{children}</main>
            <footer className="border-t border-line py-8 text-center text-sm text-muted">
                &copy; {new Date().getFullYear()} {name}
            </footer>
        </div>
    );
}
