import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { Arrow, Mail, socialIcons } from './icons';

export default function Contact({ content }) {
    return (
        <section id="contact" className="mx-auto max-w-6xl px-6 py-24 md:py-32">
            <SectionHeading n={7} label="contact" title="Let's build something" em="together." />
            <Reveal>
                <a href={`mailto:${content.email}`} className="group inline-flex flex-wrap items-center gap-4 break-all font-display text-3xl underline decoration-line decoration-1 underline-offset-8 transition hover:text-accent hover:decoration-accent sm:text-5xl md:text-6xl">
                    {content.email}
                    <Arrow className="h-8 w-8 transition group-hover:translate-x-1 group-hover:-translate-y-1 md:h-12 md:w-12" />
                </a>
            </Reveal>
            <Reveal delay={0.15}>
                <ul className="mt-12 flex flex-wrap gap-3">
                    <li>
                        <a href={`mailto:${content.email}`} className="flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-paper transition hover:opacity-90"><Mail width={16} height={16} /> Email me</a>
                    </li>
                    {content.socials.map((s) => {
                        const Icon = socialIcons[s.label];
                        return (
                            <li key={s.label}>
                                <a href={s.url} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-medium transition hover:-translate-y-0.5 hover:border-accent hover:text-accent">
                                    {Icon && <Icon width={16} height={16} />}{s.label}
                                </a>
                            </li>
                        );
                    })}
                </ul>
            </Reveal>
        </section>
    );
}
