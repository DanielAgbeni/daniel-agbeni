import { Award, GraduationCap } from 'lucide-react';
import { Section } from '@/components/ui/Section';
import { certifications, education, skillGroups } from '@/lib/resume';
import { enterDelay } from '@/lib/style';

export function SkillsSection() {
  return (
    <Section id="skills" title="Skills & education" lead="The tools I use day to day, and the training behind them.">
      <dl className="divide-y divide-line border-y border-line">
        {skillGroups.map((group, index) => (
          <div key={group.title} style={enterDelay(index * 45)} className="reveal grid gap-3 py-6 md:grid-cols-[12rem_1fr] md:gap-8">
            <dt className="text-sm font-semibold text-fg">{group.title}</dt>
            <dd>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-line bg-surface px-3 py-1.5 text-sm text-fg/90 transition-[border-color,background-color,transform] duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:bg-surface-2"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-14 grid gap-4 md:grid-cols-3">
        {education.map((item, index) => (
          <div
            key={item.title}
            style={enterDelay(index * 70)}
            className="reveal rounded-2xl border border-line bg-surface p-6 transition-[transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-0.5 hover:border-fg/25 hover:shadow-card"
          >
            <GraduationCap className="h-5 w-5 text-accent" aria-hidden="true" />
            <h3 className="mt-4 font-semibold leading-snug text-fg">{item.title}</h3>
            <p className="mt-2 text-sm text-muted">{item.institution}</p>
            <p className="mt-1 font-mono text-xs text-subtle">{item.period}</p>
          </div>
        ))}
        {certifications.map((item, index) => (
          <div
            key={item.title}
            style={enterDelay((education.length + index) * 70)}
            className="reveal rounded-2xl border border-line bg-surface p-6 transition-[transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-0.5 hover:border-fg/25 hover:shadow-card"
          >
            <Award className="h-5 w-5 text-accent" aria-hidden="true" />
            <h3 className="mt-4 font-semibold leading-snug text-fg">{item.title}</h3>
            <p className="mt-2 text-sm text-muted">{item.institution}</p>
            {item.detail ? <p className="mt-1 font-mono text-xs text-subtle">{item.detail}</p> : null}
          </div>
        ))}
      </div>
    </Section>
  );
}
