import { useState } from 'react';
import Monogram from './Monogram';

const btn = 'rounded-full px-5 py-2.5 text-sm font-medium transition';

export default function Hero({ content }) {
    const [photoFailed, setPhotoFailed] = useState(false);
    const github = content.socials.find((s) => s.label === 'GitHub');

    return (
        <section id="top" className="mx-auto grid max-w-5xl gap-10 px-5 pb-20 pt-16 md:grid-cols-[1fr_auto] md:items-center md:pt-24">
            <div>
                <p className="mb-4 text-sm uppercase tracking-[0.2em] text-accent">{content.role}</p>
                <h1 className="font-display text-5xl font-semibold leading-[1.05] tracking-tight sm:text-7xl">
                    {content.name}
                </h1>
                <p className="mt-4 text-lg text-muted">at {content.company}</p>
                <p className="mt-6 max-w-xl text-lg leading-relaxed">{content.tagline}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                    <a href={`mailto:${content.email}`} className={`${btn} bg-accent text-paper hover:opacity-90`}>Contact me</a>
                    {github && (
                        <a href={github.url} target="_blank" rel="noreferrer" className={`${btn} border border-line hover:border-accent`}>GitHub</a>
                    )}
                    {content.cvUrl && (
                        <a href={content.cvUrl} className={`${btn} border border-line hover:border-accent`}>Download CV</a>
                    )}
                </div>
            </div>
            {content.photo && !photoFailed ? (
                <img onError={() => setPhotoFailed(true)} src={content.photo} alt={`Portrait of ${content.name}`} className="h-52 w-52 rounded-full object-cover md:h-64 md:w-64" />
            ) : (
                <Monogram name={content.name} className="h-52 w-52 text-6xl md:h-64 md:w-64 md:text-7xl" />
            )}
        </section>
    );
}
