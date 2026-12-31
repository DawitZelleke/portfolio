import type { ReactNode } from 'react';

type SectionProps = {
  id: string;
  title: string;
  children: ReactNode;
};

/** A titled row of the page: the heading on the left, what it covers on the right. */
export function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} className="px-5 sm:px-8">
      <div className="mx-auto grid w-full max-w-6xl gap-6 border-t border-line py-12 lg:grid-cols-[1fr_2.6fr] lg:gap-12 lg:py-16">
        <h2 className="font-display text-display font-medium tracking-tight text-ink">{title}</h2>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
