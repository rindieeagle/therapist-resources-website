import React from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { etsyTopics } from '@/lib/shop';

const count = etsyTopics.reduce((sum, topic) => sum + topic.items.length, 0);

export default function EtsyProducts() {
  return (
    <details id="etsy-products" className="group mt-4 scroll-mt-24 border-y border-border">
      <summary className="flex cursor-pointer list-none items-center gap-2 py-4 font-semibold hover:text-primary dark:hover:text-cyan-200 [&::-webkit-details-marker]:hidden">
        <span className="flex-1">Browse {count} more paid resources on Etsy</span>
        <ChevronDown size={19} aria-hidden="true" className="shrink-0 group-open:rotate-180" />
      </summary>
      <p className="mb-5 text-sm leading-relaxed text-foreground/80">
        Community members can get the Clinical Documentation Quick Sheets, THINK and Behavior Tree for free in{' '}
        <a href="#premium-resources" className="font-semibold underline underline-offset-4">Premium Resources</a>.
      </p>
      {etsyTopics.map(({ title, items }) => (
        <div key={title} className="mb-5">
          <h3 className="text-lg font-bold text-foreground">{title}</h3>
          <ul className="divide-y divide-border">
            {items.map(({ name, href, description }) => (
              <li key={href} className="pb-3">
                <a href={href} target="_blank" rel="noopener noreferrer"
                  className="flex min-h-11 items-center justify-between gap-3 py-2 font-semibold text-primary underline-offset-4 hover:underline dark:text-cyan-200">
                  {name} <ArrowUpRight size={16} className="shrink-0" aria-hidden="true" />
                </a>
                <p className="text-sm leading-relaxed text-foreground/80">{description}</p>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </details>
  );
}
