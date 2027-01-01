import React from 'react';
import { ChevronDown } from 'lucide-react';
import { NBCC_CREDIT_HOURS } from '@/lib/nbcc';

export default function CourseComparison({ courses }) {
  const options = courses.filter(course => NBCC_CREDIT_HOURS[course.enrollmentLink]);
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Continuing education for therapists',
    itemListElement: options.map(({ title, description, enrollmentLink, price, cover }, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Course', name: title, description, url: enrollmentLink,
        image: 'https://therapistresources.com' + cover,
        provider: { '@id': 'https://therapistresources.com/#organization' },
        isAccessibleForFree: price === 0,
        offers: { '@type': 'Offer', price, priceCurrency: 'USD', url: enrollmentLink },
        hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'online' },
      },
    })),
  };

  return (
    <div className="mx-auto max-w-6xl mb-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <details id="compare-courses" className="group scroll-mt-24 border-y border-border">
        <summary className="flex cursor-pointer list-none items-center gap-2 py-4 font-semibold hover:text-primary dark:hover:text-cyan-200 [&::-webkit-details-marker]:hidden">
          <span className="flex-1">Compare courses, prices and NBCC credit hours</span>
          <ChevronDown size={19} aria-hidden="true" className="shrink-0 group-open:rotate-180" />
        </summary>
        <table className="w-full text-left text-sm leading-relaxed">
          <caption className="pb-3 text-left">Prices are for one person. Select a course to see what’s included and how to earn credit.</caption>
          <thead>
            <tr><th scope="col" className="py-2">Course</th><th scope="col" className="px-2">Price</th><th scope="col" className="w-20 sm:w-44">NBCC credit hours</th></tr>
          </thead>
          <tbody>
            {options.map(({ title, enrollmentLink, price, focus }) => (
              <tr key={enrollmentLink} className="border-t border-border align-top">
                <th scope="row" className="py-3 font-normal">
                  <a href={enrollmentLink} className="font-semibold underline underline-offset-4">{title.replace('Write it Right: ', '')}</a>
                  <span className="block text-foreground/80">{focus}</span>
                </th>
                <td className="py-3 px-2">{price === 0 ? 'Free' : '$' + price}</td>
                <td className="py-3">{NBCC_CREDIT_HOURS[enrollmentLink]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </div>
  );
}
