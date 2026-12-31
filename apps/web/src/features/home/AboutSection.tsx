import { Section } from '@/components/layout/Section';

export function AboutSection() {
  return (
    <Section id="about" title="About me">
      <div className="max-w-2xl space-y-4">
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
      </div>
    </Section>
  );
}
