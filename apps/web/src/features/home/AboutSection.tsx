import { Reveal } from '@/components/motion';
import { Section } from '@/components/layout/Section';
import { ButtonLink } from '@/components/ui/Button';
import { site } from '@/content/site';

export function AboutSection() {
  return (
    <Section id="about" entry="02 · background" title="About me" tone="alt">
      <div className="grid gap-10 md:grid-cols-[3fr_2fr]">
        <Reveal className="space-y-5 text-[1.05rem] leading-relaxed text-ink-soft">
          <p>
            I independently engineered and launched 13thmonth.ca, a live Ethiopian calendar
            platform. I am rigorous about details, and I back the work I ship with automated
            tests.
          </p>
          <p>
            I trained in web development at Algonquin College, and I am looking for a full-time
            full-stack developer role from January 2027.
          </p>
          <p>
            Years of front-line customer service made me a composed, clear communicator, from
            training new hires to helping seniors one-on-one with their phones, tablets and apps.
          </p>
        </Reveal>
        <Reveal className="space-y-4">
          <div className="rounded-card border border-line bg-surface p-6 shadow-card">
            <p className="ledger mb-4">At a glance</p>
            <ul className="space-y-3 text-[0.95rem] text-ink">
              <li>Based in {site.location}</li>
              <li>Web development diploma, Algonquin College</li>
              <li>{site.availability}</li>
              <li>Looking for a full-time full-stack role</li>
            </ul>
          </div>
          {site.resumePath && (
            <ButtonLink to={site.resumePath} external variant="secondary" className="w-full">
              Download resume
            </ButtonLink>
          )}
        </Reveal>
      </div>
    </Section>
  );
}
