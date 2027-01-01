import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Clock, BookOpen, ClipboardList, FileSearch, FileText, Waypoints } from 'lucide-react';
import CreditBadge from '@/components/CreditBadge';
import { WIR_COURSE_LINKS } from '@/lib/wirCourseLinks';
import FreeBadge from '@/components/FreeBadge';

const milestones = [
  {
    title: 'The Golden Thread & Medical Necessity Course',
    reading: ['/blog/golden-thread-documentation/', 'Read about the golden thread'],
    description:
      'See how a concern from the assessment becomes a treatment goal and how to document work on that goal in a progress note.',
    icon: Waypoints,
    status: 'done',
    link: WIR_COURSE_LINKS.foundations,
    isFree: true,
    gradient: 'from-[#001C3F] to-[#1B5A7E]',
    glow: 'shadow-cyan-500/20',
  },
  {
    title: 'SOAP Notes Course',
    reading: ['/blog/soap-notes-for-therapists/', 'See what goes in each SOAP section'],
    description:
      'Use sample notes and a workbook to practice documenting what you did in session, how the client responded and what you plan to do next.',
    icon: BookOpen,
    status: 'done',
    link: WIR_COURSE_LINKS.soapNotes,
    gradient: 'from-[#1B5A7E] to-[#0E7490]',
    glow: 'shadow-cyan-500/20',
  },
  {
    title: 'Treatment Planning Course',
    description:
      'Use the assessment to write goals, measurable objectives and interventions specific to the client.',
    icon: ClipboardList,
    status: 'done',
    link: WIR_COURSE_LINKS.treatmentPlanning,
    gradient: 'from-[#0E7490] to-[#06B6D4]',
    glow: 'shadow-cyan-500/20',
  },
  {
    title: 'Diagnostic Assessment Course',
    description:
      'Work through a clinical interview, consider other possible diagnoses and explain the reasoning behind your diagnosis.',
    icon: FileSearch,
    status: 'done',
    link: WIR_COURSE_LINKS.diagnosticAssessment,
    gradient: 'from-[#0276B5] to-[#05B4DD]',
    glow: 'shadow-cyan-500/20',
  },
  {
    title: 'Discharge & Treatment Summary Course',
    description:
      'Summarize progress toward treatment goals, document the reason for discharge and describe any follow-up recommendations.',
    icon: FileText,
    status: 'done',
    link: WIR_COURSE_LINKS.discharge,
    gradient: 'from-[#64C5C9] to-[#9F90C9]',
    glow: 'shadow-cyan-500/20',
  },
];

const ProjectRoadmap = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const currentRef = sectionRef.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    if (currentRef) observer.observe(currentRef);
    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, []);

  return (
    <section id="courses" ref={sectionRef} className="py-20 px-4 relative overflow-hidden">
      {/* Decorative background accents */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto max-w-6xl relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Write it Right
          </h2>
          <p className="text-xl text-primary max-w-2xl mx-auto">
            Clinical Documentation Series
          </p>
          <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
            Start with the free introductory course or choose one of the four paid courses. The bundle includes all four paid courses.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical connecting line (desktop) */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2">
            <motion.div
              initial={{ scaleY: 0 }}
              animate={isVisible ? { scaleY: 1 } : { scaleY: 0 }}
              transition={{ duration: 1.2, delay: 0.3 }}
              className="h-full w-full bg-gradient-to-b from-[#001C3F]/50 via-primary/50 to-[#9F90C9]/50 origin-top"
            />
          </div>

          <div className="space-y-8 md:space-y-12">
            {milestones.map((milestone, index) => {
              const Icon = milestone.icon;
              const isLeft = index % 2 === 0;
              const isDone = milestone.status === 'done';

              const card = (
                <motion.div
                  initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
                  animate={
                    isVisible
                      ? { opacity: 1, x: 0 }
                      : { opacity: 0, x: isLeft ? -30 : 30 }
                  }
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.15 }}
                  className={`relative rounded-2xl p-6 md:p-8 border transition-all duration-300 group ${
                    isDone
                      ? 'glass-strong border-[#06B6D4]/30 shadow-lg shadow-cyan-500/10'
                      : 'glass hover:bg-accent hover:border-border'
                  }`}
                >
                  {/* Quarter badge */}
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${milestone.gradient} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Icon className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                      {isDone ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-700 dark:text-cyan-300">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Available Now
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground">
                          <Clock className="w-3.5 h-3.5" />
                          Coming Soon
                        </span>
                      )}
                    </div>
                  </div>

                  <h3 className="text-xl md:text-2xl font-bold text-foreground mb-2">
                    {milestone.title}
                  </h3>
                  <div className="mb-3">
                    <div className="inline-flex flex-wrap items-center gap-2">
                      <CreditBadge courseLink={milestone.link} />
                      {milestone.isFree && <FreeBadge />}
                    </div>
                  </div>
                  <p className="text-foreground/70 leading-relaxed text-sm md:text-base">
                    {milestone.description}
                    {milestone.reading && <> <a className="underline underline-offset-2" href={milestone.reading[0]}>{milestone.reading[1]}</a>.</>}
                  </p>

                  {isDone && milestone.link && (
                    <a
                      href={milestone.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 mt-4 px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-sm font-bold shadow-lg hover:shadow-cyan-500/30 hover:scale-[1.03] active:scale-[0.98] transition-all duration-200"
                    >
                      Start the Course
                      <span aria-hidden="true">&rarr;</span>
                    </a>
                  )}
                </motion.div>
              );

              return (
                <div key={milestone.title} className="relative">
                  {/* Desktop: alternating layout */}
                  <div className="hidden md:grid md:grid-cols-2 md:gap-12 items-center">
                    {isLeft ? (
                      <>
                        <div className="text-right">{card}</div>
                        <div />
                      </>
                    ) : (
                      <>
                        <div />
                        <div>{card}</div>
                      </>
                    )}
                  </div>

                  {/* Timeline node (desktop) */}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={isVisible ? { scale: 1 } : { scale: 0 }}
                    transition={{
                      type: 'spring',
                      stiffness: 300,
                      damping: 20,
                      delay: 0.3 + index * 0.15,
                    }}
                    className={`hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 rounded-full border-2 items-center justify-center ${
                      isDone
                        ? 'bg-[#06B6D4] border-[#7DD3FC] shadow-lg shadow-cyan-500/40'
                        : 'bg-muted border-border'
                    }`}
                  >
                    {isDone && (
                      <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
                    )}
                  </motion.div>

                  {/* Mobile: stacked */}
                  <div className="md:hidden">{card}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Series CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 1 }}
          className="mt-16 text-center bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 rounded-3xl p-8 border border-border"
        >
          <p className="text-xl md:text-2xl text-foreground font-semibold mb-2">
            The Complete Clinical Documentation Toolkit
          </p>
          <p className="text-foreground/70">
            From diagnostic assessments to discharge summaries. Complete the series to document with clarity and confidence.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectRoadmap;
