import { ButtonLink } from '@/components/ui/Button';
import { site } from '@/content/site';
import { YearDial } from './YearDial';

export function Hero() {
  return (
    <section id="top" className="px-5 pb-16 pt-8 sm:px-8 lg:pb-20 lg:pt-6">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <h1 className="font-display text-display-xl font-medium tracking-tight text-ink">
            {site.name}
          </h1>
          <p className="mt-5 text-title text-ink">
            {site.role} in Ottawa.
            <br />
            {site.availability}.
          </p>
          <p className="mt-5 max-w-md text-ink-soft">{site.tagline}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ButtonLink to="https://13thmonth.ca" external>
              Visit 13thmonth.ca
            </ButtonLink>
            {site.resumePath && (
              <ButtonLink to={site.resumePath} external variant="secondary">
                Resume (PDF)
              </ButtonLink>
            )}
          </div>
          <ul className="mt-3 flex flex-wrap gap-x-6">
            <li>
              <a href={site.github} target="_blank" rel="noreferrer noopener" className="text-link inline-flex min-h-11 items-center">
                GitHub
              </a>
            </li>
            <li>
              <a href={site.linkedin} target="_blank" rel="noreferrer noopener" className="text-link inline-flex min-h-11 items-center">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="text-link inline-flex min-h-11 items-center">
                Email
              </a>
            </li>
          </ul>
        </div>

        <figure className="mx-auto w-full max-w-[34rem]">
          <YearDial className="block h-auto w-full" />
          <figcaption className="mt-3 text-balance text-center text-[1.0625rem] text-ink-soft">
            The Ethiopian year has 13 months, and Easter moves every year. 13thmonth.ca works
            out the date.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
