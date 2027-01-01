import React from 'react';
import { ArrowRight, Brain, ShieldCheck } from 'lucide-react';
import EtsyProducts from '@/components/EtsyProducts';
import CreditBadge from '@/components/CreditBadge';
import { HIPAA_2027_COURSE_LINK } from '@/lib/nbcc';

const courses = [
  {
    title: '2027 Annual HIPAA Training',
    icon: ShieldCheck,
    link: HIPAA_2027_COURSE_LINK,
    action: 'View the Course',
    description: 'Work through a records request and an email sent to the wrong person. This $15 course for therapists and practice staff includes a HIPAA checklist and a course summary for licensing board review.',
  },
];

const toolkits = [
  {
    title: 'Prescription for Brain Health Toolkit',
    icon: Brain,
    link: 'https://www.etsy.com/listing/4649150555/brain-health-therapy-worksheets-for',
    action: 'View on Etsy',
    details: '18 client pages and a 10-page therapist guide',
    description: 'Choose one habit with your client and write a prescription for it together. For example, take a 10-minute walk after lunch four days a week. Your client can track it on the Refill page and bring it to the next session.',
  },
];

function Timeline({ id, title, items, gradient, marker, showCredit = false, children }) {
  return (
    <section id={id} aria-labelledby={id + '-heading'} className="flex min-w-0 scroll-mt-24 flex-col">
      <h2 id={id + '-heading'} className="mb-8 text-center text-3xl font-bold text-foreground lg:text-4xl">
        {title}
      </h2>
      <ol className="relative flex flex-1 flex-col gap-8 pl-5 sm:pl-8 before:absolute before:inset-y-0 before:left-0 before:w-px before:bg-gradient-to-b before:from-primary/20 before:via-cyan-500/60 before:to-transparent">
        {items.map(({ title, icon: Icon, link, action, description, details }) => (
          <li key={link} className="relative flex flex-1">
            <span aria-hidden="true" className={`absolute -left-5 top-11 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 shadow-md sm:-left-8 sm:top-14 ${marker}`} />
            <article className="glass-strong flex w-full flex-col items-start rounded-2xl border border-cyan-500/30 p-5 shadow-lg shadow-cyan-500/10 sm:p-8">
              <div className={`mb-4 grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br text-white ${gradient}`}>
                <Icon aria-hidden="true" className="h-6 w-6" />
              </div>
              <h3 className="mb-3 text-balance text-xl font-bold text-foreground lg:text-2xl">{title}</h3>
              {showCredit && <CreditBadge courseLink={link} />}
              {details && <p className="text-sm font-semibold text-primary dark:text-cyan-200">{details}</p>}
              <p className="mb-5 mt-3 leading-relaxed text-foreground/80">{description}</p>
              <a href={link} target="_blank" rel="noopener noreferrer"
                className="mt-auto inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground shadow-lg transition-shadow hover:shadow-cyan-500/30">
                {action} <ArrowRight aria-hidden="true" size={16} />
              </a>
            </article>
          </li>
        ))}
      </ol>
      {children}
    </section>
  );
}

export default function ResourceTimelines() {
  return (
    <div className={`relative mx-auto grid max-w-6xl gap-14 px-6 pb-20 md:grid-cols-2 md:gap-10 has-[details[open]]:items-start ${courses.length !== toolkits.length ? 'items-start' : ''}`}>
      <Timeline id="more-courses" title="More Courses" items={courses} showCredit
        gradient="from-[#1B5A7E] to-[#06B6D4]" marker="border-cyan-500 bg-white" />
      <Timeline id="toolkits" title="Toolkits" items={toolkits}
        gradient="from-[#0E7490] to-[#9F90C9]" marker="border-[#9F90C9] bg-white">
        <EtsyProducts />
      </Timeline>
    </div>
  );
}
