import SectionHeading from './SectionHeading';

export default function Section({ id, n, title, children }) {
    return (
        <section id={id} className="mx-auto max-w-5xl px-5 py-16">
            <SectionHeading n={n} title={title} />
            {children}
        </section>
    );
}
