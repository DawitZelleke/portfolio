import { Section } from '@/components/layout/Section';
import { education, experience, leadership, type Role } from '@/content/site';

function Roles({ roles }: { roles: readonly Role[] }) {
  return (
    <ul className="space-y-8">
      {roles.map((job) => (
        <li key={`${job.org}-${job.role}`} className="grid gap-x-10 gap-y-2 sm:grid-cols-[2fr_3fr]">
          <div>
            <h3 className="font-semibold text-ink">{job.role}</h3>
            <p className="text-ink-soft">{job.org}</p>
            <p className="text-ink-soft">{job.span}</p>
          </div>
          <div className="space-y-2">
            {job.points.map((pt) => (
              <p key={pt}>{pt}</p>
            ))}
          </div>
        </li>
      ))}
    </ul>
  );
}

export function ExperienceSection() {
  return (
    <>
      <Section id="experience" title="Experience">
        <Roles roles={experience} />
      </Section>

      <Section id="leadership" title="Leadership">
        <Roles roles={leadership} />
      </Section>

      <Section id="education" title="Education">
        <ul className="space-y-6">
          {education.map((ed) => (
            <li key={ed.school}>
              <h3 className="font-semibold text-ink">{ed.program}</h3>
              <p className="text-ink-soft">{ed.school}</p>
              <p className="text-ink-soft">{ed.span}</p>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
