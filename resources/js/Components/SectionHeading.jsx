export default function SectionHeading({ n, title }) {
    return (
        <div className="mb-10 flex items-baseline gap-4 border-b border-line pb-4">
            <span className="text-sm tabular-nums text-accent">{String(n).padStart(2, '0')}</span>
            <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
        </div>
    );
}
