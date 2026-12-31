import { Section } from '@/components/layout/Section';
import { skills } from '@/content/site';

export function SkillsSection() {
  return (
    <Section id="skills" title="Skills">
      <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
        {skills.map((group) => (
          <div key={group.group}>
            <dt className="font-semibold text-ink">{group.group}</dt>
            <dd className="mt-1 text-ink-soft">{group.items.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
