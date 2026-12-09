import Section from './Section';

export default function Contact({ content }) {
    return (
        <Section id="contact" n={6} title="Contact">
            <p className="max-w-xl text-lg leading-relaxed">
                Open to full-stack developer roles. The quickest way to reach me is email.
            </p>
            <a href={`mailto:${content.email}`} className="mt-4 inline-block break-all font-display text-xl sm:text-3xl font-semibold text-accent hover:underline">
                {content.email}
            </a>
            <ul className="mt-8 flex flex-wrap gap-3">
                {content.socials.map((s) => (
                    <li key={s.label}>
                        <a href={s.url} target="_blank" rel="noreferrer" className="rounded-full border border-line px-4 py-2 text-sm transition hover:border-accent">
                            {s.label}
                        </a>
                    </li>
                ))}
            </ul>
        </Section>
    );
}
