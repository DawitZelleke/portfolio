import { site } from '@/content/site';

const link =
  'inline-flex min-h-11 items-center underline-offset-[0.22em] hover:text-on-dark hover:underline';

export function Footer() {
  return (
    <footer className="mt-8 bg-footer px-5 py-8 text-on-dark-soft sm:px-8">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-2">
        <p>
          © {new Date().getFullYear()} {site.name}, {site.location}
        </p>
        <ul className="flex flex-wrap gap-x-6">
          <li>
            <a className={link} href={site.github} target="_blank" rel="noreferrer noopener">
              GitHub
            </a>
          </li>
          <li>
            <a className={link} href={site.linkedin} target="_blank" rel="noreferrer noopener">
              LinkedIn
            </a>
          </li>
          <li>
            <a className={link} href={`mailto:${site.email}`}>
              Email
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
