import { Download, Linkedin, Youtube } from 'lucide-react';
import Eyebrow from './Eyebrow.jsx';
import Reveal from './Reveal.jsx';

const facts = ['Based in the Bronx, NYC', '5+ years behind the camera', 'DaVinci Resolve Studio', 'Adobe Premiere Pro'];

const links = [
  { label: 'Download resume', href: '/jordan-williams-resume.pdf', icon: Download, download: true },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/jordan-williams-b07b6a226/', icon: Linkedin },
  { label: 'YouTube', href: 'https://www.youtube.com/@JordanWilliams-ms4uv', icon: Youtube },
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 px-5 py-28 sm:px-8">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <Reveal>
          <Eyebrow>About</Eyebrow>
          <h2 className="mt-5 text-4xl font-semibold text-white sm:text-5xl">
            The eye behind every Lumetric frame.
          </h2>
          <ul className="mt-8 flex flex-wrap gap-3">
            {facts.map((fact) => (
              <li
                key={fact}
                className="rounded-full border border-white/10 bg-white/[0.035] px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] text-zinc-300"
              >
                {fact}
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <p className="text-lg font-semibold text-white">Jordan Williams</p>
            <p className="mt-1 text-xs font-medium uppercase tracking-[0.2em] text-cyan-200">
              Video Editor and Videographer
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              {links.map(({ label, href, icon: Icon, download }) => (
                <a
                  key={label}
                  href={href}
                  {...(download
                    ? { download: true }
                    : { target: '_blank', rel: 'noopener noreferrer' })}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-cyan-200 hover:bg-cyan-300/10"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {label}
                </a>
              ))}
            </div>
          </div>
        </Reveal>
        <Reveal delay={120} className="space-y-6 text-lg leading-8 text-zinc-300">
          <p>
            Lumetric Films is run by Jordan Williams, a Bronx-based videographer and
            editor who has spent five years filming the moments people don't get back —
            school shows, music videos, and the seconds before a crowd erupts.
          </p>
          <p>
            Every project gets the same treatment: cinematic lighting, deliberate
            movement, and a finish graded frame by frame in DaVinci Resolve Studio, with editing in Resolve and Premiere Pro.
            The work is built to be watched twice.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
