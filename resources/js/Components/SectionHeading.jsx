import Reveal from './Reveal';

export default function SectionHeading({ n, label, title, em }) {
    return (
        <Reveal className="mb-12 md:mb-16">
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.22em] text-accent">
                {String(n).padStart(2, '0')} / {label}
            </p>
            <h2 className="font-display text-5xl leading-[0.95] tracking-tight sm:text-6xl md:text-7xl">
                {title} {em && <em className="text-accent">{em}</em>}
            </h2>
        </Reveal>
    );
}
