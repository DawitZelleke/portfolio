import { useQuery } from '@tanstack/react-query';
import type { ProjectCard } from '@portfolio/shared';
import { Link } from 'react-router-dom';
import { bundledProjects, fetchProjects } from '@/lib/api';

const link = 'text-link inline-flex min-h-11 items-center';

function ProjectText({ project: p }: { project: ProjectCard }) {
  return (
    <>
      <h3 className="font-display text-title font-medium tracking-tight text-ink">{p.title}</h3>
      <p className="mt-3">{p.summary}</p>
      <p className="mt-3 text-ink-soft">{p.tech.join(', ')}</p>
      <ul className="mt-3 flex flex-wrap gap-x-6">
        <li>
          <Link to={`/projects/${p.slug}`} className={link}>
            Case study<span className="sr-only">: {p.title}</span>
          </Link>
        </li>
        {p.links.live && (
          <li>
            <a href={p.links.live} target="_blank" rel="noreferrer noopener" className={link}>
              Live site<span className="sr-only"> of {p.title}</span>
            </a>
          </li>
        )}
        {p.links.github && (
          <li>
            <a href={p.links.github} target="_blank" rel="noreferrer noopener" className={link}>
              Source code<span className="sr-only"> for {p.title}</span>
            </a>
          </li>
        )}
        {p.links.docs && (
          <li>
            <a href={p.links.docs} target="_blank" rel="noreferrer noopener" className={link}>
              Verification notes
            </a>
          </li>
        )}
      </ul>
    </>
  );
}

export function ProjectsSection() {
  const { data: projects } = useQuery({
    queryKey: ['projects'],
    queryFn: fetchProjects,
    staleTime: 5 * 60_000,
    placeholderData: bundledProjects, // on the page at once, so links to later sections land right
  });
  const featured = (projects ?? []).filter((p) => p.featured);

  return (
    <section id="projects" className="px-5 sm:px-8">
      <div className="mx-auto w-full max-w-6xl border-t border-line py-12 lg:py-16">
        <h2 className="font-display text-display font-medium tracking-tight text-ink">Projects</h2>
        <div className="mt-8 grid gap-x-12 gap-y-14 md:grid-cols-2">
          {featured.map((p) =>
            p.coverImage ? (
              <article key={p.id} className="grid items-center gap-x-12 gap-y-6 md:col-span-2 lg:grid-cols-[2.6fr_1.6fr]">
                <img
                  src={p.coverImage}
                  alt={`The ${p.title} website`}
                  width={1440}
                  height={900}
                  className="h-auto w-full rounded-card"
                />
                <div>
                  <ProjectText project={p} />
                </div>
              </article>
            ) : (
              <article key={p.id}>
                <ProjectText project={p} />
              </article>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
