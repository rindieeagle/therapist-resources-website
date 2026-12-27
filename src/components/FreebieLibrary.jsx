import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, ChevronDown, Search } from 'lucide-react';
import { freebieTopics, joinPremiumUrl, libraryUrl, memberUrl, premiumTopics } from '@/lib/freebies';

const normalize = text => text.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

function ResourceLinks({ items, baseUrl }) {
  return (
    <ul className="divide-y divide-border">
      {items.map(([title, slug]) => (
        <li key={slug}>
          <a href={baseUrl + '/' + slug} className="flex min-h-11 items-center justify-between gap-3 py-2 text-primary underline-offset-4 hover:underline dark:text-cyan-200">
            {title} <ArrowUpRight size={16} className="shrink-0" aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}

function ResourceFinder({ id, label, topics, baseUrl, examples, expanded = false }) {
  const [query, setQuery] = useState('');
  const search = normalize(query);
  const words = search.split(' ');
  const filterTopics = includeTopic => topics.map(({ title, items }) => ({
    title,
    items: items.filter(([name]) => {
      const parts = normalize(includeTopic ? name + ' ' + title : name).split(' ');
      return words.every(word => parts.some(part => part.startsWith(word)));
    }),
  })).filter(group => group.items.length);
  const byTitle = search ? filterTopics(false) : topics;
  const groups = byTitle.length ? byTitle : filterTopics(true);
  const count = groups.reduce((total, group) => total + group.items.length, 0);

  return (
    <div className="min-w-0 rounded-2xl bg-card p-4 text-foreground shadow-lg sm:p-7">
      <label htmlFor={id} className="block text-xl font-bold">{label}</label>
      <div className="relative mb-4 mt-3">
        <Search aria-hidden="true" size={19} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <input id={id} type="search" value={query} onChange={e => setQuery(e.target.value)}
          placeholder="Search by title or topic" className="w-full rounded-xl border border-primary/30 bg-background py-3 pl-10 pr-3 text-base placeholder:text-muted-foreground focus-visible:outline-ring dark:border-white/30" />
      </div>
      <p role="status" className="text-sm text-muted-foreground">
        {search && (count ? `${count} ${count === 1 ? 'result' : 'results'}` : `No matches. Try ${examples}.`)}
      </p>
      <div className="divide-y divide-border">
        {groups.map(({ title, items }) => search ? (
          <div key={title} className="py-2">
            <h3 className="font-semibold">{title}</h3>
            <ResourceLinks items={items} baseUrl={baseUrl} />
          </div>
        ) : (
          <details key={title} open={expanded} className="group">
            <summary className="flex cursor-pointer list-none items-center gap-2 py-4 font-semibold hover:text-primary dark:hover:text-cyan-200 [&::-webkit-details-marker]:hidden">
              <span className="flex-1">{title}</span>
              <span className="text-sm tabular-nums text-muted-foreground">{items.length}</span>
              <ChevronDown size={19} aria-hidden="true" className="shrink-0 group-open:rotate-180" />
            </summary>
            <ResourceLinks items={items} baseUrl={baseUrl} />
          </details>
        ))}
      </div>
    </div>
  );
}

const row = 'grid items-start gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12';
const heading = 'text-balance font-sans text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl';

export default function FreebieLibrary() {
  return (
    <section id="freebies" aria-labelledby="freebies-heading" className="relative mx-auto max-w-7xl scroll-mt-24 px-4 sm:px-8 lg:px-12">
      <div className="rounded-[2rem] bg-gradient-to-br from-[#001C3F] via-[#124965] to-[#0E7490] p-5 text-white shadow-xl sm:p-9 lg:p-12">
        <div className={row}>
          <div className="lg:pt-2">
            <h2 id="freebies-heading" className={heading}>Therapist Resources Freebies</h2>
            <p className="mt-4 leading-relaxed text-white/90 sm:text-lg">
              You can browse my client handouts, worksheets and documentation quick sheets without joining the community.
            </p>
            <a href={libraryUrl} className="mt-4 inline-flex min-h-11 items-center gap-2 font-bold text-cyan-100 underline underline-offset-4 hover:text-white">
              Browse all freebies on Heartbeat <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <div>
              <a href="#premium-resources" className="inline-flex min-h-11 items-center gap-2 font-bold text-white underline-offset-4 hover:underline">
                See what’s included in Premium <ChevronDown size={18} aria-hidden="true" />
              </a>
            </div>
          </div>
          <ResourceFinder id="freebie-search" label="Find a freebie" topics={freebieTopics} baseUrl={libraryUrl} examples="“SOAP” or “stress”" />
        </div>
        <section id="premium-resources" aria-labelledby="premium-heading" className={row + ' mt-9 scroll-mt-24 border-t border-white/25 pt-9'}>
          <div className="lg:pt-2">
            <h2 id="premium-heading" className={heading}>Therapist Resources Premium</h2>
            <p className="mt-4 leading-relaxed text-white/90 sm:text-lg">
              Premium is free when you join my Heartbeat community. I’ve included the full set of Clinical Documentation Quick Sheets, the Golden Thread checklist and two toolkits you can use with clients.
            </p>
            <p className="mt-3 leading-relaxed text-white/90">
              If you’re already a member, click the title to open the resource in Heartbeat.
            </p>
            <a href={joinPremiumUrl} className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-[#001C3F] shadow-md transition-colors hover:bg-cyan-50">
              Join for Free <ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>
          <ResourceFinder id="premium-search" label="Find a Premium resource" topics={premiumTopics} baseUrl={memberUrl} examples="“audit” or “toolkit”" expanded />
        </section>
      </div>
    </section>
  );
}
