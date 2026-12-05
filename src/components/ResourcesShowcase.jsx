import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Users, Briefcase, GraduationCap, Zap } from 'lucide-react'; // Added GraduationCap and Zap
import { HIPAA_2027_COURSE_LINK } from '@/lib/nbcc';
import { Link } from 'react-router-dom'; // Import Link from react-router-dom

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
          Ready-to-use courses designed for therapists. Includes:
          <ul className="list-disc list-inside mt-2 text-foreground/70">
            <li><a className="underline underline-offset-2" href={HIPAA_2027_COURSE_LINK}>2027 Annual HIPAA Training</a></li>
            <li>Write it Right Clinical Documentation Training Series</li>
            <li>Motivation Course</li>
            <li>Sleep Hygiene 101 Course</li>
            <li>Befriending Your Nervous System Course</li>
          </ul>
          <p className="mt-2">Each course is crafted to integrate seamlessly into your therapeutic practice.</p>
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
          Interactive tools built for therapists. Features:
          <ul className="list-disc list-inside mt-2 text-foreground/70">
            <li>Behavioral Definition Builder (part of Golden Thread Therapist Resources)</li>
            <li>Caseload Calculator</li>
          </ul>
          <p className="mt-2">The Behavioral Definition Builder is complete and ready to use.</p>
        </>
      ),
      gradient: 'from-teal-500 to-primary',
      link: '/web-apps'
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

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {resources.map((resource, index) => {
            const Icon = resource.icon;
            // Determine if the item should be a Link or a div
            const Wrapper = resource.link && resource.link !== '#' ? Link : 'div';
            const wrapperProps = resource.link && resource.link !== '#' ? { to: resource.link } : {};

            return (
              <motion.div
                key={resource.title}
                initial={{ opacity: 0 }}
                animate={isVisible ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="glass shadow-2xl rounded-3xl p-8 hover:bg-accent hover:border-border hover:scale-[1.02] transition-all duration-200 group"
              >
                <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${resource.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-8 h-8 text-primary-foreground" />
                </div>

                <h3 className="text-2xl font-bold text-foreground mb-4">
                  {resource.title}
                </h3>

                <div className="text-foreground/80 leading-relaxed min-h-[120px]">
                  {resource.description}
                </div>

                <Wrapper
                  {...wrapperProps}
                  className="block mt-6" // Use block to contain the motion.div
                >
                  <motion.div
                    whileHover={{ x: 5 }}
                    className="inline-flex items-center text-primary font-semibold group-hover:text-primary/80 transition-colors duration-300"
                  >
                    Learn More →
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
