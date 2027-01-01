import React from 'react';
import { ChevronDown } from 'lucide-react';
import { HIPAA_2027_COURSE_LINK } from '@/lib/nbcc';
import { WIR_COURSE_LINKS } from '@/lib/wirCourseLinks';

const questions = [
  {
    question: 'Which documentation course should I start with?',
    answer: 'Start with the free Golden Thread and Medical Necessity course to see how the assessment, treatment plan and progress notes fit together. It offers 1 NBCC credit hour. For practice writing progress notes, the SOAP Notes course includes a workbook and sample notes.',
    links: [['Take the free course', WIR_COURSE_LINKS.foundations], ['See the SOAP Notes course', WIR_COURSE_LINKS.soapNotes]],
  },
  {
    question: 'What’s included in the Write it Right bundle?',
    answer: 'You follow one client from the diagnostic assessment through treatment planning, SOAP notes and discharge. The four courses include workbooks and offer a total of 9.5 NBCC credit hours. The bundle costs $147. Each course costs $47 if you buy it separately.',
    links: [['Compare course prices and credit hours', '/courses#compare-courses'], ['View the bundle', WIR_COURSE_LINKS.bundle]],
  },
  {
    question: 'Where can I see examples of treatment plans and progress notes?',
    answer: 'You can see sample goals and objectives for anxiety, PTSD and ADHD in the treatment planning article. The SOAP note examples show how to document medical necessity in each section.',
    links: [['Treatment plan examples', '/blog/behavioral-definitions-goals-objectives/'], ['SOAP note examples', '/blog/medical-necessity-in-soap-notes-how-to-write-it-section-by-section/']],
  },
  {
    question: 'Can I track who completed training in my group practice?',
    answer: 'Yes. The group practice dashboard shows who registered and who finished each course. Group discounts start at three seats for the same course or bundle. You can enroll therapists and office staff in annual HIPAA training.',
    links: [['See a sample dashboard', 'https://dashboard.therapistresources.com/sample?sample=1'], ['Group HIPAA training', 'https://dashboard.therapistresources.com/hipaa-training'], ['Individual HIPAA training', HIPAA_2027_COURSE_LINK]],
  },
  {
    question: 'What can I use in session when a client has a hard time describing stress?',
    answer: 'Open the Nervous System Check-In with your client. Ask them to think of a recent stressful situation and describe what they noticed in their body. You can also use Stress at a Glance to start that conversation.',
    links: [['Find both handouts in the free library', '#freebies']],
  },
  {
    question: 'How can I use AI to draft a client handout?',
    answer: 'Start with a general topic and leave out client information. For example, try “Write a one-page handout for adults on how to notice early signs of stress. Include a blank space for the reader to list their own signs.” Check the information and edit the wording before you share it.',
    links: [['Read about ChatGPT for clinicians', '/blog/chatgpt-for-clinicians/']],
  },
  {
    question: 'Do I need to join the community to get free handouts?',
    answer: 'You can browse the free handouts without joining. For stress management worksheets, search for “stress” or open the stress, nervous system and DBT section. Community members also get the full set of Clinical Documentation Quick Sheets and the Golden Thread checklist for free.',
    links: [['Find a free handout', '#freebies'], ['Browse Premium resources', '#premium-resources']],
  },
];

const schema = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  '@id': 'https://therapistresources.com/#questions',
  mainEntity: questions.map(({ question, answer }) => ({
    '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
};

export default function HomeQuestions() {
  return (
    <section id="questions" aria-labelledby="questions-title" className="mx-auto max-w-6xl px-4 pb-16 scroll-mt-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <h2 id="questions-title" className="mb-6 text-3xl font-bold text-foreground">Questions about courses and free resources</h2>
      <div className="divide-y divide-border">
        {questions.map(({ question, answer, links }) => (
          <details key={question} className="group">
            <summary className="flex cursor-pointer list-none items-center gap-2 py-4 font-semibold hover:text-primary dark:hover:text-cyan-200 [&::-webkit-details-marker]:hidden">
              <span className="flex-1">{question}</span>
              <ChevronDown size={19} aria-hidden="true" className="shrink-0 group-open:rotate-180" />
            </summary>
            <p className="max-w-3xl leading-relaxed text-foreground/80">{answer}</p>
            <div className="flex flex-wrap gap-x-6 gap-y-3 py-4">
              {links.map(([label, href]) => <a key={href} href={href} className="font-semibold underline underline-offset-4">{label}</a>)}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
