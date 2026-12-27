import React from 'react';
import { ArrowRight, ArrowUpRight, BadgeCheck, ClipboardList, UsersRound } from 'lucide-react';

const dashboard = 'https://dashboard.therapistresources.com';

const options = [
  {
    path: '/documentation-training',
    icon: ClipboardList,
    concern: 'I’m worried about clawbacks',
    savings: <>Save <strong>$12 per person</strong> on SOAP Notes or <strong>$47 per person</strong> on the four-course Write it Right Bundle, which includes SOAP Notes.</>,
    action: 'View documentation training',
  },
  {
    path: '/hipaa-training',
    icon: BadgeCheck,
    concern: 'I need HIPAA training for my staff',
    savings: <>Save <strong>$5 per person</strong> on Annual HIPAA Training. Your therapists and office staff can take the course at their own pace.</>,
    action: 'View HIPAA training',
  },
];

export default function GroupPracticeTraining() {
  return (
    <section id="group-training" aria-labelledby="group-training-title" className="relative mx-auto max-w-6xl scroll-mt-20 px-4 py-12 md:px-8 md:py-16">
      <div className="text-center">
        <p className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-cyan-800 dark:text-cyan-200">
          <UsersRound size={20} aria-hidden="true" /> Group practice training
        </p>
        <h2 id="group-training-title" className="mt-3 text-balance font-sans text-3xl font-extrabold tracking-tight text-[#001C3F] md:text-4xl lg:text-[2.625rem] lg:leading-tight dark:text-white">
          How would you like to protect your practice?
        </h2>
        <p className="mt-4 text-pretty text-base leading-relaxed text-foreground/85 md:text-lg">
          Group discounts start at <strong>3 seats</strong> for the same course or bundle. You save even more at <span className="whitespace-nowrap">20 seats.</span>
        </p>
      </div>

      <div className="mt-7 grid gap-4 md:grid-cols-2 lg:gap-6">
        {options.map(({ path, icon: Icon, concern, savings, action }) => (
          <a key={path} href={dashboard + path}
            className="group grid grid-cols-[auto_1fr] grid-rows-[auto_1fr_auto] items-center gap-x-3 rounded-2xl border border-[#bfd6e2] bg-card p-5 shadow-[0_10px_28px_-16px_rgba(27,90,126,0.28)] transition-colors hover:border-cyan-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring lg:gap-x-4 lg:p-7 dark:border-white/20 dark:hover:border-cyan-300">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#e6f3f8] text-primary dark:bg-white/10 dark:text-cyan-200">
              <Icon aria-hidden="true" size={23} />
            </span>
            <h3 className="text-balance font-sans text-xl font-bold text-[#001C3F] lg:text-[1.375rem] dark:text-white">{concern}</h3>
            <p className="col-span-full mb-4 mt-3 self-start leading-relaxed text-foreground/85 lg:col-span-1 lg:col-start-2 lg:mt-1">{savings}</p>
            <span className="col-span-full flex items-center gap-2 lg:col-span-1 lg:col-start-2 font-semibold text-primary underline-offset-4 group-hover:underline dark:text-cyan-200">
              {action} <ArrowRight aria-hidden="true" size={18} className="shrink-0" />
            </span>
          </a>
        ))}
      </div>

      <div className="mt-7 text-center leading-relaxed">
        <p className="text-pretty">
          Your <a className="font-bold text-primary underline underline-offset-4 dark:text-cyan-200" href={dashboard + '/'}>Group Practice Training Dashboard</a> shows you who’s registered and who’s completed each course.
        </p>
        <a href={dashboard + '/sample?sample=1'} className="mt-2 inline-flex min-h-11 items-center gap-1 font-semibold text-primary underline-offset-4 hover:underline dark:text-cyan-200">
          See a sample dashboard <ArrowUpRight aria-hidden="true" size={18} />
        </a>
      </div>
    </section>
  );
}
