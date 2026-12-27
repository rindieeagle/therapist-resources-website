import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, ChevronDown, Search } from 'lucide-react';
import { freebieTopics, joinPremiumUrl, libraryUrl } from '@/lib/freebies';

const normalize = text => text.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

function findResources(search) {
  const words = search.split(' ');
  const matches = freebieTopics.flatMap(topic => topic.items).filter(([name]) => {
    const title = normalize(name).split(' ');
    return words.every(word => title.some(part => part.startsWith(word)));
  });
  if (matches.length) return matches;
  return freebieTopics.filter(topic => normalize(topic.title).includes(search)).flatMap(topic => topic.items);
}

function ResourceLinks({ items }) {
  return (
    <ul className="divide-y divide-border">
      {items.map(([title, slug]) => (
        <li key={slug}>
          <a href={libraryUrl + '/' + slug} className="flex min-h-11 items-center justify-between gap-3 py-2 text-primary underline-offset-4 hover:underline dark:text-cyan-200">
            {title} <ArrowUpRight size={16} className="shrink-0" aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function FreebieLibrary() {
  const [query, setQuery] = useState('');
  const search = normalize(query);
  const matches = search ? findResources(search) : [];

  return (
    <section id="freebies" aria-labelledby="freebies-heading" className="relative mx-auto max-w-7xl scroll-mt-24 px-4 sm:px-8 lg:px-12">
      <div className="grid items-start gap-8 rounded-[2rem] bg-gradient-to-br from-[#001C3F] via-[#124965] to-[#0E7490] p-5 text-white shadow-xl sm:p-9 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12 lg:p-12">
        <div className="lg:pt-2">
          <h2 id="freebies-heading" className="text-balance font-sans text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            Therapist Resources Freebies
          </h2>
          <p className="mt-4 leading-relaxed text-white/90 sm:text-lg">
            You can browse my client handouts, worksheets and documentation quick sheets without joining the community.
          </p>
          <a href={libraryUrl} className="mt-4 inline-flex min-h-11 items-center gap-2 font-bold text-cyan-100 underline underline-offset-4 hover:text-white">
            Browse all freebies on Heartbeat <ArrowUpRight size={18} aria-hidden="true" />
          </a>
          <div className="mt-5 border-t border-white/25 pt-6">
            <h3 className="text-xl font-bold text-white">Therapist Resources Premium</h3>
            <p className="mt-2 leading-relaxed text-white/90">
              Join my Heartbeat community for free access to additional resources for therapists.
            </p>
            <a href={joinPremiumUrl} className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-[#001C3F] shadow-md transition-colors hover:bg-cyan-50">
              Join for Free <ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="min-w-0 rounded-2xl bg-card p-4 text-foreground shadow-lg sm:p-7">
          <label htmlFor="freebie-search" className="block text-xl font-bold">Find a freebie</label>
          <div className="relative mb-4 mt-3">
            <Search aria-hidden="true" size={19} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input id="freebie-search" type="search" value={query} onChange={e => setQuery(e.target.value)}
              placeholder="Search by title or topic" className="w-full rounded-xl border border-primary/30 bg-background py-3 pl-10 pr-3 text-base placeholder:text-muted-foreground focus-visible:outline-ring dark:border-white/30" />
          </div>
          {search ? (
            <>
              <p role="status" className="mb-2 text-sm text-muted-foreground">
                {matches.length ? `${matches.length} ${matches.length === 1 ? 'resource' : 'resources'} found` : 'No matches. Try “SOAP” or “stress.”'}
              </p>
              <ResourceLinks items={matches} />
            </>
          ) : (
            <div className="divide-y divide-border">
              {freebieTopics.map(({ title, items }) => (
                <details key={title} className="group">
                  <summary className="flex cursor-pointer list-none items-center gap-2 py-4 font-semibold hover:text-primary dark:hover:text-cyan-200 [&::-webkit-details-marker]:hidden">
                    <span className="flex-1">{title}</span>
                    <span className="text-sm tabular-nums text-muted-foreground">{items.length}</span>
                    <ChevronDown size={19} aria-hidden="true" className="shrink-0 group-open:rotate-180" />
                  </summary>
                  <ResourceLinks items={items} />
                </details>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
