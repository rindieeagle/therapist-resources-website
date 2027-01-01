import { SHOP_URL } from '@/lib/shop';
import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { FolderOpen, GraduationCap, Users, Zap } from 'lucide-react';
import { HIPAA_2027_COURSE_LINK } from '@/lib/nbcc';
import { Link } from 'react-router-dom';

const dashboard = 'https://dashboard.therapistresources.com';

const ResourcesShowcase = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const currentRef = sectionRef.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  const resources = [
    // Hidden for now
    // {
    //   icon: FileText,
    //   title: 'Session-Ready Resources',
    //   description: 'Professionally designed worksheets, activities, and therapeutic materials ready to use in your next session. No preparation time needed.',
    //   gradient: 'from-primary to-blue-500',
    //   link: '/resources' // Add link property for navigation
    // },
    {
      icon: GraduationCap, // Changed icon to GraduationCap
      title: 'Courses', // Changed title to Courses
      description: ( // Updated description

        <>
          Choose a course for yourself or your staff.
          <ul className="list-disc list-inside mt-2 text-foreground/70">
            <li><a className="underline underline-offset-2" href={HIPAA_2027_COURSE_LINK}>2027 Annual HIPAA Training</a></li>
            <li>Write it Right Clinical Documentation Training Series</li>
            <li>Motivation Course</li>
            <li>Sleep Hygiene 101 Course</li>
            <li>Befriending Your Nervous System Course</li>
          </ul>
          <p className="mt-2">See <a className="underline underline-offset-2" href="/courses#compare-courses">prices and NBCC credit hours</a> for continuing education courses.</p>
        </>
      ),
      gradient: 'from-teal-500 to-emerald-500',
      link: '/courses' // Add link property for navigation
    },
    {
      icon: Zap, // Changed icon to Zap
      title: 'Web Apps', // Changed title to Web Apps
      description: ( // Updated description
        <>
          Plan your caseload or work on a treatment plan.
          <ul className="list-disc list-inside mt-2 text-foreground/70">
            <li>Behavioral Definition Builder</li>
            <li>Caseload Calculator</li>
          </ul>
          <p className="mt-2">See <a className="underline underline-offset-2" href="/blog/behavioral-definitions-goals-objectives/">examples of treatment goals and measurable objectives</a>.</p>
        </>
      ),
      gradient: 'from-teal-500 to-primary',
      link: '/web-apps'
    },
    {
      id: 'group-training',
      icon: Users,
      title: 'Group Practice Training Dashboard',
      description: (
        <>
          <p>Group discounts start at <strong>3 seats</strong> for the same course or bundle. You save even more at 20 seats.</p>
          <div className="my-4">
            <p className="mb-1 text-sm font-bold text-foreground">Savings per person for 3 to 19 seats</p>
            <ul className="space-y-1">
              <li className="flex justify-between gap-2">
                <a className="underline underline-offset-2" href={dashboard + '/documentation-training'}>SOAP Notes</a>
                <strong>$12</strong>
              </li>
              <li className="flex justify-between gap-2">
                <a className="underline underline-offset-2" href={dashboard + '/documentation-training'}>Write it Right Bundle</a>
                <strong>$47</strong>
              </li>
              <li className="flex justify-between gap-2">
                <a className="underline underline-offset-2" href={dashboard + '/hipaa-training'}>Annual HIPAA Training</a>
                <strong>$5</strong>
              </li>
            </ul>
          </div>
          <p>You can see who’s registered and who’s completed each course.{' '}
            <a className="underline underline-offset-2" href={dashboard + '/sample?sample=1'}>See a sample dashboard</a>.
          </p>
        </>
      ),
      gradient: 'from-cyan-500 to-primary',
      link: dashboard + '/',
      action: 'View group training'
    },
    {
      icon: FolderOpen,
      title: 'Toolkits',
      description: (
        <>
          <p>
            <a className="relative z-10 underline underline-offset-2" href="#etsy-products"
              onClick={() => document.getElementById('etsy-products')?.setAttribute('open', '')}>
              Browse my Etsy resources by topic
            </a>{' '}
            for client handouts, therapy workbooks and documentation templates.
          </p>
          <ul className="mt-3 list-outside list-disc space-y-2 pl-5">
            <li><strong>Prescription for Brain Health</strong> includes a therapist guide and 18 client pages on movement, eating habits, screen time and sleep.</li>
            <li>The <strong>documentation template bundle</strong> includes a SOAP note, treatment plan, diagnostic assessment, discharge summary and audit checklist.</li>
          </ul>
        </>
      ),
      gradient: 'from-[#1B5A7E] to-[#9F90C9]',
      link: SHOP_URL,
      action: 'Shop Toolkits on Etsy',
      wholeCardLink: true
    }
  ];

  return (
    <section id="resources" ref={sectionRef} className="py-20 px-4 relative">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Professional Resources
          </h2>
          <p className="text-xl text-primary max-w-3xl mx-auto">
            Everything designed to be used immediately, with no prep time required.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 xl:gap-8">
          {resources.map((resource, index) => {
            const Icon = resource.icon;
            const external = resource.link.startsWith('https://');
            const Wrapper = external ? 'a' : Link;
            const wrapperProps = external ? { href: resource.link } : { to: resource.link };

            return (
              <motion.div
                key={resource.title}
                id={resource.id}
                initial={{ opacity: 0 }}
                animate={isVisible ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="glass relative flex min-w-0 scroll-mt-24 flex-col rounded-3xl p-6 shadow-2xl transition-all duration-200 hover:scale-[1.02] hover:border-border hover:bg-accent group xl:p-8"
              >
                <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${resource.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-8 h-8 text-primary-foreground" />
                </div>

                <h3 className="text-2xl font-bold text-foreground mb-4">
                  {resource.title}
                </h3>

                <div className="text-foreground/80 leading-relaxed flex-1">
                  {resource.description}
                </div>

                <Wrapper
                  {...wrapperProps}
                  className={resource.wholeCardLink
                    ? 'mt-6 block after:absolute after:inset-0 after:rounded-3xl focus-visible:after:ring-2 focus-visible:after:ring-ring'
                    : 'mt-6 block'}
                >
                  <motion.div
                    whileHover={{ x: 5 }}
                    className="inline-flex items-center text-primary font-semibold group-hover:text-primary/80 transition-colors duration-300"
                  >
                    {resource.action || 'Learn More'} →
                  </motion.div>
                </Wrapper>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 text-center glass rounded-3xl p-8 shadow-cyan-500/10"
        >
          <p className="text-xl md:text-2xl text-foreground font-semibold mb-2">
            Ready to Use, Right Away
          </p>
          <p className="text-lg text-foreground/80">
            Download, print, and implement in your practice today
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ResourcesShowcase;
