import { Head } from '@inertiajs/react';
import Site from '../Layouts/Site';
import Hero from '../Components/Hero';
import Marquee from '../Components/Marquee';
import About from '../Components/About';
import Experience from '../Components/Experience';
import Skills from '../Components/Skills';
import Projects from '../Components/Projects';
import Research from '../Components/Research';
import Education from '../Components/Education';
import Contact from '../Components/Contact';

export default function Home({ content }) {
    return (
        <Site name={content.name} email={content.email}>
            <Head title={`${content.name} | ${content.role}`} />
            <Hero content={content} />
            <Marquee items={content.marquee} />
            <About about={content.about} stats={content.stats} />
            <Experience items={content.experience} />
            <Skills items={content.skills} />
            <Projects items={content.projects} />
            <Research items={content.research} certifications={content.certifications} />
            <Education items={content.education} awards={content.awards} leadership={content.leadership} />
            <Contact content={content} />
        </Site>
    );
}
