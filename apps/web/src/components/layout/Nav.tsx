import { Link, useLocation } from 'react-router-dom';
import { navSections, site } from '@/content/site';

export function Nav() {
  const onHome = useLocation().pathname === '/';

  return (
    <nav aria-label="Primary" className="px-5 pt-3 sm:px-8 sm:pt-5">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-8">
        <Link to="/" className="inline-flex min-h-11 items-center font-semibold text-ink">
          {site.brand}
        </Link>
        <ul className="flex flex-wrap gap-x-5 sm:gap-x-7">
          {navSections.map((s) => (
            <li key={s.id}>
              <a
                href={onHome ? `#${s.id}` : `/#${s.id}`}
                className="inline-flex min-h-11 items-center text-ink underline-offset-[0.22em] hover:underline"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
